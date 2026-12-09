import { lazy, Suspense, useState } from "react";
import { ChevronLeft, X, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { AREAS, hasWebGL, type Pick3D } from "./areas";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { BodyView } from "./HologramCanvas";
import { NoteSheet } from "./NoteSheet";
import { CanvasBoundary } from "./CanvasBoundary";

const HologramCanvas = lazy(() => import("./HologramCanvas"));

export type Sel = { area: string; via: "3d" | "list"; pick?: Pick3D; /** Kept when editing a saved log. */ severity?: number };
type Props = { initial?: { spots: Sel[]; note: string; startedAt?: string }; onClose?: () => void; view: BodyView; onViewChange: (v: BodyView) => void; onDone: (r: { spots: Sel[]; note: string }) => void };

export function BodyScreen({ view, onViewChange, onDone, onClose, initial }: Props) {
  const [gl, setGl] = useState(() => hasWebGL());
  const [list, setList] = useState(false);
  const [sel, setSel] = useState<Sel | null>(null);
  const [picking, setPicking] = useState(false);
  // Spots already added to this log (the current `sel` is added when the person adds another or goes on).
  const [spots, setSpots] = useState<Sel[]>(initial?.spots ?? []);
  const [note, setNote] = useState(initial?.note ?? "");
  const addAnother = () => { if (!sel) return; track("spot_added", { count: spots.length + 2 }); setSpots([...spots, sel]); setSel(null); };
  const finish = (n: string) => onDone({ spots: sel ? [...spots, sel] : spots, note: n });

  // A tap while zoomed in moves the spot. It never zooms out. Only the "Zoom out" button does that.
  const choose = (s: Sel) => { track(sel ? "spot_moved" : "area_selected", { via: s.via }); setSel(s); };
  const zoomOut = () => { track("zoom_out"); setSel(null); };
  const [failed, setFailed] = useState(false);
  const fail = () => { setGl(false); setList(true); setFailed(true); track("webgl_unavailable"); };
  const showList = list || !gl;

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <header className="glass mx-3 mt-3 flex flex-wrap items-start justify-between gap-x-3 gap-y-2 px-4 py-3">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          {sel ? (
            <Button variant="outline" className="h-11 gap-2 rounded-sm px-3 font-mono text-xs tracking-widest uppercase" onClick={zoomOut}>
              {sel.via === "3d" ? <ZoomOut className="size-5" aria-hidden="true" /> : <ChevronLeft className="size-5" aria-hidden="true" />}
              {sel.via === "3d" ? "Zoom out" : "Back"}
            </Button>
          ) : onClose ? (
            <Button variant="outline" size="icon" aria-label="Close" className="size-11 rounded-sm" onClick={onClose}>
              <X className="size-5" />
            </Button>
          ) : null}
          <div className="min-w-0">
            <p className="font-mono text-xs tracking-widest text-highlight">{sel ? "02" : "01"} / 03</p>
            <h1 className="font-mono text-sm tracking-widest uppercase">{sel ? sel.area : "Tap to log"}</h1>
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">{sel ? (sel.via === "3d" ? "Tap the body to move the spot" : "Add a note") : spots.length ? `${spots.length} spot${spots.length > 1 ? "s" : ""} added. Tap to add more` : showList ? "Choose an area" : "Drag to turn"}</p>
          </div>
        </div>
      </header>

      <div className="glass relative mx-3 my-3 min-h-0 flex-1 overflow-hidden">
        {showList ? (
          <div className="flex max-h-full flex-col gap-3 overflow-y-auto p-5">
          {failed && <p role="status" className="text-sm text-muted-foreground">The 3D body could not load. Choose an area from the list instead.</p>}
          <ul className="grid grid-cols-2 gap-3">
            {AREAS.map((a) => (
              <li key={a}>
                <Button variant="outline" className="h-12 w-full justify-start rounded-sm font-mono text-xs tracking-widest uppercase" onClick={() => choose({ area: a, via: "list" })}>
                  {a}
                </Button>
              </li>
            ))}
          </ul>
          </div>
        ) : (
          <CanvasBoundary onError={fail}>
          <Suspense fallback={<p className="p-5 font-mono text-xs tracking-widest text-muted-foreground uppercase">Loading body</p>}>
            <HologramCanvas
              view={view}
              markers={spots.flatMap((x) => (x.pick ? [{ point: x.pick.point, normal: x.pick.normal }] : []))}
              focus={sel?.pick ? { point: sel.pick.point, normal: sel.pick.normal } : null}
              onPick={(p) => choose({ area: p.area, via: "3d", pick: p })}
              onFail={fail}
            />
          </Suspense>
          </CanvasBoundary>
        )}
        {sel && (
          <NoteSheet
            area={sel.area}
            note={note}
            onNote={setNote}
            others={spots.map((x) => x.area)}
            onRemoveOther={(i) => setSpots(spots.filter((_, j) => j !== i))}
            onAddAnother={addAnother}
            onSubmit={finish}
            onSkip={() => finish("")}
          />
        )}
      </div>

      {!sel && spots.length > 0 && (
        <div className="flex flex-col gap-2 px-5 pb-4">
          <ul className="flex flex-wrap justify-center gap-2" aria-label="Spots in this log">
            {spots.map((x, i) => (
              <li key={i} className="flex items-center gap-1 border border-line bg-white pl-3 font-mono text-xs tracking-widest uppercase">
                <span aria-hidden="true" className="size-2 rounded-full bg-[#d32f2f]" />{x.area}
                <Button type="button" variant="ghost" size="icon" aria-label={`Remove ${x.area}`} className="size-11" onClick={() => setSpots(spots.filter((_, j) => j !== i))}><X className="size-4" /></Button>
              </li>
            ))}
          </ul>
          <Button size="lg" className="h-12 rounded-sm font-mono tracking-widest uppercase" onClick={() => finish(note.trim())}>Continue</Button>
        </div>
      )}

      {!sel && gl && (
        <footer className="flex flex-col items-center gap-1 px-5 pt-2 pb-4">
          {picking && !list && (
            <ToggleGroup
              variant="outline"
              aria-label="Body view"
              value={[view]}
              onValueChange={(v) => { if (v[0]) { onViewChange(v[0] as BodyView); setPicking(false); } }}
            >
              {(["female", "male", "neutral"] as const).map((b) => (
                <ToggleGroupItem key={b} value={b} className="h-11 rounded-sm font-mono text-xs tracking-widest uppercase data-pressed:border-highlight data-pressed:bg-highlight/10 data-pressed:text-highlight">{b}</ToggleGroupItem>
              ))}
            </ToggleGroup>
          )}
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="outline" className="h-11 rounded-sm font-mono text-xs tracking-widest uppercase" onClick={() => { setList(!list); setPicking(false); if (!list) track("list_view_opened"); }}>
              {list ? "Back to body" : "List view"}
            </Button>
            {!list && (
              <Button variant="outline" className="h-11 rounded-sm font-mono text-xs tracking-widest uppercase" onClick={() => setPicking(!picking)}>Change body</Button>
            )}
          </div>
        </footer>
      )}
    </div>
  );
}
