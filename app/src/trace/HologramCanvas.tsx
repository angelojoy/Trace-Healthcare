import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type ElementRef } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { Button } from "@/components/ui/button";
import * as THREE from "three";
import { Minus, Plus } from "lucide-react";
import type { Pick3D } from "./areas";

export type BodyView = "female" | "male" | "neutral";
export type Focus = { point: [number, number, number]; normal: [number, number, number] };

// Region ids baked into the GLB (COLOR_0.r) by tools/make_body_glb.py. Side is COLOR_0.g (1 = left, 2 = right).
const REGIONS = ["head", "neck", "chest", "abdomen", "pelvis", "arm", "forearm", "hand", "leg", "foot"] as const;

/** Where each limb starts and ends on this mesh, so a tap can be named by how far along the limb it is. */
type Bounds = { legY: [number, number]; armX: [number, number]; elbowX: number };
function limbBounds(geometry: THREE.BufferGeometry): Bounds {
  const col = (geometry.getAttribute("color").array as Uint8Array);
  const pos = geometry.getAttribute("position");
  const legY: [number, number] = [Infinity, -Infinity];
  const armX: [number, number] = [Infinity, -Infinity];
  let upperMax = 0;
  for (let i = 0; i < pos.count; i++) {
    const r = REGIONS[col[i * 4]];
    if (r === "leg") { legY[0] = Math.min(legY[0], pos.getY(i)); legY[1] = Math.max(legY[1], pos.getY(i)); }
    if (r === "arm" || r === "forearm") {
      const x = Math.abs(pos.getX(i));
      armX[0] = Math.min(armX[0], x); armX[1] = Math.max(armX[1], x);
      if (r === "arm") upperMax = Math.max(upperMax, x);
    }
  }
  return { legY, armX, elbowX: upperMax };
}

/** Name a tap on an arm or leg by where along the limb it landed: shoulder, upper arm, elbow, forearm; thigh, knee, lower leg. */
function limbPart(region: string, local: THREE.Vector3, b: Bounds): string | null {
  if (region === "arm" || region === "forearm") {
    const span = b.armX[1] - b.armX[0] || 1;
    const t = (Math.abs(local.x) - b.armX[0]) / span;
    const te = (b.elbowX - b.armX[0]) / span;
    if (t < te * 0.3) return "shoulder";
    if (Math.abs(t - te) < 0.08) return "elbow";
    return t < te ? "upper arm" : "forearm";
  }
  if (region === "leg") {
    const f = (local.y - b.legY[0]) / ((b.legY[1] - b.legY[0]) || 1);
    return f > 0.58 ? "thigh" : f > 0.42 ? "knee" : "lower leg";
  }
  return null;
}

function areaFor(region: string, side: string, nz: number, part: string | null = null): string {
  const back = nz < -0.25;
  if (part) return `${side} ${part}`.trim().replace(/^./, (c) => c.toUpperCase());
  switch (region) {
    case "head": return back ? "Back of head" : "Face";
    case "neck": return back ? "Back of neck" : "Throat";
    case "chest": return back ? "Upper back" : "Chest";
    case "abdomen": return back ? "Lower back" : "Stomach";
    case "pelvis": return "Hip";
    case "arm": case "forearm": return `${side} arm`;
    case "hand": return `${side} hand`;
    case "leg": return `${side} leg`;
    case "foot": return `${side} foot`;
    default: return "Body";
  }
}

const VERT = /* glsl */ `
varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vHead;
void main(){
  vHead = step(color.r, 0.002); // region id 0 = head, baked into the vertex colour by tools/make_body_glb.py
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vW = wp.xyz;
  vN = normalize(normalMatrix * normal);
  vec4 mv = viewMatrix * wp;
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

// Hologram look: fine contour lines, glowing rim, slow scan sweep, and glowing lines that wrap the surface around a tap.
const FRAG = /* glsl */ `
uniform float uTime; uniform vec3 uColor; uniform vec3 uTapColor;
uniform vec3 uTap; uniform vec3 uTapT; uniform float uTapR;
varying vec3 vW; varying vec3 vN; varying vec3 vV; varying float vHead;

float contour(float v, float freq, float width){
  float x = v * freq;
  float d = abs(fract(x) - 0.5) * 2.0;
  float aa = fwidth(x) * 1.2;
  float line = 1.0 - smoothstep(width - aa, width + aa, d);
  return line * (1.0 - smoothstep(0.35, 0.9, fwidth(x) * 2.0)); // fade out before lines alias
}

void main(){
  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0) * (1.0 - 0.35 * vHead);
  float lines = contour(vW.y, 58.0, 0.40) * (1.0 - 0.55 * vHead); // calmer face: the eye and mouth openings read as noise
  float sweepY = mod(uTime * 0.7, 5.0) - 2.5;
  float sweep = exp(-pow((vW.y - sweepY) * 5.0, 2.0));

  float tap = 0.0;
  if (uTapR > 0.0) {
    float dist = distance(vW, uTap);
    float fall = 1.0 - smoothstep(uTapR * 0.65, uTapR, dist);
    float ring = 1.0 - smoothstep(0.0, 0.014, abs(vW.y - uTap.y));
    float mer  = 1.0 - smoothstep(0.0, 0.014, abs(dot(vW - uTap, uTapT)));
    float halo = (1.0 - smoothstep(0.0, 0.07, abs(vW.y - uTap.y))) * 0.18 + (1.0 - smoothstep(0.0, 0.07, abs(dot(vW - uTap, uTapT)))) * 0.18;
    float pulse = 0.85 + 0.15 * sin(uTime * 6.0);
    tap = (ring + mer + halo) * fall * pulse;
  }

  vec3 col = mix(uColor, uTapColor, clamp(tap, 0.0, 1.0));
  float a = clamp(0.07 + f * 0.6 + lines * 0.8 + sweep * 0.25 + tap, 0.0, 1.0);
  gl_FragColor = vec4(col, a);
}`;

const MIN_DIST = 1.2;
const MAX_DIST = 9;
const HOME_POS = new THREE.Vector3(0, 0.2, 7.8);
const HOME_TARGET = new THREE.Vector3(0, 0, 0);
const FOCUS_OFFSET = new THREE.Vector3(0, -0.4, 0);

type Controls = ElementRef<typeof OrbitControls>;

/** True when the phone is set to reduce motion. Then the body stays still and the camera jumps instead of gliding. */
/** A marker that pops in (0.4 to 1) over 200ms. Snaps to full size when reduced motion is on. */
function Pop({ position, children }: { position: [number, number, number]; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const t = useRef(0);
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g || t.current >= 1) return;
    t.current = reducedMotion() ? 1 : Math.min(1, t.current + dt / 0.2);
    g.scale.setScalar(0.4 + 0.6 * (1 - Math.pow(1 - t.current, 3)));
  });
  return <group ref={ref} position={position} scale={0.4}>{children}</group>;
}

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Rig({ focus, controls }: { focus: Focus | null; controls: React.RefObject<Controls> }) {
  const animating = useRef(false);
  useEffect(() => { animating.current = true; }, [focus]);
  useFrame(({ camera }, dt) => {
    const c = controls.current;
    if (!c || !animating.current) return;
    const k = reducedMotion() ? 1 : 1 - Math.exp(-6 * Math.min(dt, 0.05));
    // Aim a little below the tapped point so it sits in the upper half, clear of the note panel.
    const tp = focus ? new THREE.Vector3(...focus.point).add(FOCUS_OFFSET) : HOME_TARGET;
    const cp = focus ? new THREE.Vector3(...focus.point).add(new THREE.Vector3(...focus.normal).normalize().multiplyScalar(2.6)).add(FOCUS_OFFSET) : HOME_POS;
    camera.position.lerp(cp, k);
    c.target.lerp(tp, k);
    c.update();
    // Stop once there, so pinch and the +/- buttons are not pulled back.
    if (camera.position.distanceTo(cp) < 0.01 && c.target.distanceTo(tp) < 0.01) animating.current = false;
  });
  return null;
}

function Body({ view, focus, onPick }: { view: BodyView; focus: Focus | null; onPick: (p: Pick3D) => void }) {
  const { nodes } = useGLTF(`/models/body-${view}.glb`);
  const geometry = useMemo(() => (Object.values(nodes).find((o) => (o as THREE.Mesh).isMesh) as THREE.Mesh).geometry, [nodes]);
  const bounds = useMemo(() => limbBounds(geometry), [geometry]);
  const group = useRef<THREE.Group>(null);
  const mat = useMemo(
    () => new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color("#1565c0") },
        uTapColor: { value: new THREE.Color("#f57c00") },
        uTap: { value: new THREE.Vector3() },
        uTapT: { value: new THREE.Vector3(1, 0, 0) },
        uTapR: { value: 0 },
      },
      vertexShader: VERT,
      fragmentShader: FRAG,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
    }),
    [],
  );
  useEffect(() => () => mat.dispose(), [mat]);

  useEffect(() => {
    if (!focus) return;
    const [nx, , nz] = focus.normal;
    const h = Math.hypot(nx, nz);
    const hx = h > 0.2 ? nx / h : 0, hz = h > 0.2 ? nz / h : 1;
    mat.uniforms.uTap.value.set(...focus.point);
    mat.uniforms.uTapT.value.set(hz, 0, -hx); // horizontal tangent: the vertical line runs along the surface through the tap
  }, [focus, mat]);

  useFrame(({ clock }, dt) => {
    const u = mat.uniforms;
    u.uTime.value = clock.elapsedTime;
    const target = focus ? 1.9 : 0;
    u.uTapR.value += (target - u.uTapR.value) * (1 - Math.exp(-4 * Math.min(dt, 0.05)));
    if (u.uTapR.value < 0.01) u.uTapR.value = 0;
    if (group.current) group.current.position.y = focus || reducedMotion() ? 0 : Math.sin(clock.elapsedTime * 0.8) * 0.04;
  });

  const handle = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (e.delta > 6 || !e.face) return; // a drag, not a tap
    const col = geometry.getAttribute("color");
    const arr = col.array as Uint8Array;
    const region = REGIONS[arr[e.face.a * 4]] ?? "head";
    const side = arr[e.face.a * 4 + 1] === 1 ? "Left" : arr[e.face.a * 4 + 1] === 2 ? "Right" : "";
    const n = e.face.normal.clone().transformDirection(e.object.matrixWorld);
    const part = limbPart(region, e.object.worldToLocal(e.point.clone()), bounds);
    onPick({
      area: areaFor(region, side, n.z, part),
      point: [e.point.x, e.point.y, e.point.z],
      normal: [n.x, n.y, n.z],
      x: Math.round(e.nativeEvent.offsetX),
      y: Math.round(e.nativeEvent.offsetY),
    });
  };

  return (
    <group ref={group}>
      <mesh geometry={geometry} material={mat} onClick={handle} />
    </group>
  );
}

function Base() {
  return (
    <group position={[0, -1.85, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh><ringGeometry args={[0.8, 0.82, 96]} /><meshBasicMaterial color="#1565c0" transparent opacity={0.7} /></mesh>
      <mesh><ringGeometry args={[1.15, 1.16, 96]} /><meshBasicMaterial color="#1565c0" transparent opacity={0.3} /></mesh>
    </group>
  );
}

const RED = "#d32f2f";
type Props = {
  view?: BodyView; focus: Focus | null; onPick: (p: Pick3D) => void; onFail: () => void;
  /** Spots already marked, drawn as red dots. */
  markers?: Focus[];
  /** Show only: no tapping, no auto-turn. The person can still drag to turn it. */
  still?: boolean;
  /** Show the +/- zoom buttons (default yes). */
  buttons?: boolean;
};

export default function HologramCanvas({ view = "neutral", focus, onPick, onFail, markers = [], still = false, buttons = true }: Props) {
  const controls = useRef<Controls>(null);
  const cam = useRef<THREE.Camera | null>(null);
  // Same effect as a pinch, for people who can't or don't want to use two fingers.
  const zoomBy = (f: number) => {
    const c = controls.current, camera = cam.current;
    if (!c || !camera) return;
    const d = camera.position.clone().sub(c.target);
    d.setLength(THREE.MathUtils.clamp(d.length() * f, MIN_DIST, MAX_DIST));
    camera.position.copy(c.target).add(d);
    c.update();
  };
  const [auto, setAuto] = useState(true);
  // Leaving the screen disposes the GL context on purpose; only a loss while visible counts as a failure.
  const alive = useRef(true);
  useLayoutEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  return (
    <div className="relative size-full">
    <Canvas
      dpr={[1, 2]}
      camera={{ position: HOME_POS.toArray(), fov: 38 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl, camera }) => {
        cam.current = camera;
        gl.domElement.addEventListener("webglcontextlost", (ev) => { ev.preventDefault(); if (alive.current) onFail(); });
      }}
      aria-label="3D body. Drag to turn, pinch to zoom, tap a spot to log a symptom."
    >
      <Suspense fallback={null}>
        <Body view={view} focus={focus} onPick={still ? () => {} : onPick} />
      </Suspense>
      <Base />
      {focus && (
        <Pop key={focus.point.join(",")} position={focus.point}><mesh><sphereGeometry args={[0.018, 12, 12]} /><meshBasicMaterial color={RED} /></mesh></Pop>
      )}
      {markers.map((m, i) => (
        <Pop key={i} position={m.point}><mesh><sphereGeometry args={[buttons ? 0.026 : 0.05, 14, 14]} /><meshBasicMaterial color={RED} /></mesh></Pop>
      ))}
      <OrbitControls
        ref={controls}
        makeDefault
        enableRotate={!focus}
        enablePan={false}
        enableZoom
        minDistance={MIN_DIST}
        maxDistance={MAX_DIST}
        enableDamping
        minPolarAngle={1.0}
        maxPolarAngle={2.1}
        autoRotate={auto && !focus && !still && !reducedMotion()}
        autoRotateSpeed={1.2}
        onStart={() => setAuto(false)}
      />
      <Rig focus={focus} controls={controls} />
    </Canvas>
    {buttons && <div className="absolute top-2 right-2 flex flex-col gap-2">
      <Button type="button" variant="outline" size="icon" aria-label="Move closer" className="size-11 rounded-sm bg-white" onClick={() => zoomBy(0.75)}><Plus className="size-5" /></Button>
      <Button type="button" variant="outline" size="icon" aria-label="Move away" className="size-11 rounded-sm bg-white" onClick={() => zoomBy(1.33)}><Minus className="size-5" /></Button>
    </div>}
    </div>
  );
}

useGLTF.preload("/models/body-neutral.glb");
