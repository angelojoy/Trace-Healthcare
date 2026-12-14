import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { CalendarPlus, Camera, ChevronDown, ChevronLeft, FileText, Pencil, Share2, Trash2, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { track } from "@/lib/analytics";
import { followUpIcs } from "@/lib/ics";
import { hasVisit, knownGps, severityWord, spotsOf, updateEntry, type Entry } from "@/lib/entries";
import { hasWebGL } from "./areas";
import { CanvasBoundary } from "./CanvasBoundary";
import { addFile, listFiles, removeFile, type FileRec } from "@/lib/files";
import { cn } from "@/lib/utils";
import { relativeDay, severityTone } from "./dates";

const HologramCanvas = lazy(() => import("./HologramCanvas"));
const cap = "font-mono text-xs tracking-widest text-muted-foreground uppercase";
const tone = { mild: "bg-severity-mild", moderate: "bg-severity-moderate", severe: "bg-severity-severe" } as const;

function WhereMarked({ entry, onEdit }: { entry: Entry; onEdit: () => void }) {
  const spots = spotsOf(entry);
  const markers = spots.flatMap((x) => (x.point && x.normal ? [{ point: x.point, normal: x.normal }] : []));
  const [gl, setGl] = useState(() => hasWebGL());
  const [big, setBig] = useState(false);
  const canShow = markers.length > 0 && gl;
  useEffect(() => {
    if (!big) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setBig(false); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [big]);
  const canvas = (buttons: boolean) => (
    <CanvasBoundary onError={() => setGl(false)}><Suspense fallback={null}>
      <HologramCanvas buttons={buttons} view={entry.body ?? "neutral"} focus={null} markers={markers} still onPick={() => {}} onFail={() => setGl(false)} />
    </Suspense></CanvasBoundary>
  );
  return (
    <section className="glass flex flex-col gap-4 p-5" aria-label="Where you marked">
      <p className={cap}>Where you marked</p>
      <div className="flex gap-4">
        {canShow && (
          <button type="button" onClick={() => { setBig(true); track("body_enlarged"); }} aria-label="Enlarge the body to see where you marked" className="relative h-40 w-28 shrink-0 overflow-hidden border border-line bg-white">
            <div className="pointer-events-none size-full">{canvas(false)}</div>
            <span className="absolute inset-x-0 bottom-0 bg-white/90 py-1 font-mono text-xs tracking-widest uppercase">Enlarge</span>
          </button>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <ul className="flex flex-col gap-2">
            {spots.map((x, i) => (
              <li key={i} className="flex items-center gap-3 border border-line bg-white px-3 py-2">
                <span aria-hidden="true" className={cn("size-3 shrink-0 rounded-full", x.point ? "bg-[#d32f2f]" : "border border-line")} />
                <span className="min-w-0 flex-1 truncate text-base font-light">{x.area}</span>
                <span className="font-mono text-xs tracking-widest uppercase">{x.severity}/10</span>
              </li>
            ))}
          </ul>
          <Button type="button" variant="outline" className="mt-auto h-12 gap-2 rounded-sm font-mono text-xs tracking-widest uppercase" onClick={onEdit}>
            <Pencil className="size-4" aria-hidden="true" />Edit spots
          </Button>
        </div>
      </div>
      {markers.length === 0 && <p className="text-sm text-muted-foreground">No position was saved on the body for this log.</p>}
      {big && (
        <div role="dialog" aria-modal="true" aria-label="Where you marked" className="fixed inset-0 z-50 flex flex-col gap-3 bg-black/40 p-3" onClick={() => setBig(false)}>
          <div className="glass flex min-h-0 flex-1 flex-col gap-3 p-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <p className={cap}>Where you marked</p>
              <Button type="button" variant="outline" size="icon" aria-label="Close" className="size-11 rounded-sm" onClick={() => setBig(false)}><X className="size-5" /></Button>
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden border border-line bg-white">{canvas(true)}</div>
            <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Drag to turn. Pinch to zoom.</p>
            <ul className="flex flex-wrap gap-2">
              {spots.map((x, i) => (
                <li key={i} className="flex items-center gap-2 border border-line px-3 py-2 font-mono text-xs tracking-widest uppercase">
                  <span aria-hidden="true" className={cn("size-3 rounded-full", x.point ? "bg-[#d32f2f]" : "border border-line")} />{x.area} {x.severity}/10
                </li>
              ))}
            </ul>
            <Button type="button" className="h-12 gap-2 rounded-sm font-mono text-xs tracking-widest uppercase" onClick={() => { setBig(false); onEdit(); }}>
              <Pencil className="size-4" aria-hidden="true" />Edit spots
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}

function History({ entry, all, onOpen }: { entry: Entry; all: Entry[]; onOpen: (id: string) => void }) {
  const mine = new Set(spotsOf(entry).map((x) => x.area));
  const same = all.filter((e) => e.id !== entry.id && spotsOf(e).some((x) => mine.has(x.area)));
  if (same.length === 0) return null;
  const sev = (e: Entry) => Math.max(...spotsOf(e).filter((x) => mine.has(x.area)).map((x) => x.severity));
  const list = [entry, ...same].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const shown = list.slice(-8);
  const day = (e: Entry) => new Date(e.createdAt).toLocaleDateString("en-IE", { day: "numeric", month: "short" });
  const time = (e: Entry) => new Date(e.createdAt).toLocaleTimeString("en-IE", { hour: "2-digit", minute: "2-digit" });
  return (
    <section className="glass flex flex-col gap-3 p-5" aria-label="History for this area">
      <p className={cap}>{list.length} logs for {[...mine].join(", ")}</p>
      <ol className="flex gap-1.5 overflow-x-auto pb-1" aria-hidden="true">
        {shown.map((e) => (
          <li key={e.id} className="flex min-w-10 flex-1 flex-col items-center gap-1">
            <span className={cn("grid h-10 w-full place-items-center border bg-white font-mono text-sm", e.id === entry.id ? "border-highlight border-2 text-highlight" : "border-line")}>{sev(e)}</span>
            <span aria-hidden="true" className={cn("h-1 w-full", tone[severityTone(sev(e))])} />
            <span className="text-xs text-muted-foreground">{day(e)}</span>
          </li>
        ))}
      </ol>
      <ul className="flex flex-col">
        {[...shown].reverse().map((e) => {
          const text = (
            <>
              <span>{day(e)}, {time(e)}{e.id === entry.id ? " · this log" : ""}</span>
              <span className="font-mono text-xs tracking-widest uppercase">{severityWord(sev(e))} {sev(e)}/10</span>
            </>
          );
          return (
            <li key={e.id}>
              {e.id === entry.id ? (
                <p className="flex min-h-11 items-center justify-between border-b border-line py-2">{text}</p>
              ) : (
                <button type="button" onClick={() => onOpen(e.id)} className="flex min-h-11 w-full items-center justify-between border-b border-line py-2 text-left">{text}</button>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Thumb({ rec, onRemove }: { rec: FileRec; onRemove: () => void }) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!rec.type.startsWith("image/")) return;
    const u = URL.createObjectURL(rec.blob);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [rec]);
  return (
    <li className="relative size-24 border border-line">
      {url ? <img src={url} alt={`Attached: ${rec.name}`} className="size-full object-cover" /> : (
        <div className="grid size-full place-items-center p-2 text-center text-muted-foreground"><FileText className="size-6" /><span className="line-clamp-2 text-xs break-all">{rec.name}</span></div>
      )}
      <Button type="button" variant="outline" size="icon" aria-label={`Remove ${rec.name}`} onClick={onRemove} className="absolute -top-3 -right-3 size-11 rounded-sm bg-background">
        <X className="size-4" />
      </Button>
    </li>
  );
}

type Props = { entry: Entry; all: Entry[]; onOpen: (id: string) => void; onBack: () => void; onShare: () => void; onDelete: () => void; onEditSpots: () => void };

export function EntryScreen({ entry, all, onOpen, onBack, onShare, onDelete, onEditSpots }: Props) {
  const [gp, setGp] = useState(entry.gp ?? "");
  const [visitDate, setVisitDate] = useState(entry.visitDate ?? "");
  const [said, setSaid] = useState(entry.gpSaid ?? "");
  const [startedAt, setStartedAt] = useState(entry.startedAt ?? "");
  const [followUp, setFollowUp] = useState(entry.followUp ?? "");
  const [files, setFiles] = useState<FileRec[]>([]);
  const [fileError, setFileError] = useState(false);
  const [visitOpen, setVisitOpen] = useState(() => hasVisit(entry) || !!entry.followUp);
  const suggestions = useRef(knownGps().filter((g) => g !== entry.gp)).current;
  const photoInput = useRef<HTMLInputElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => { track("entry_opened"); listFiles(entry.id).then(setFiles); }, [entry.id]);

  // Text fields save as you type, so there is nothing to forget to press.
  const save = (patch: Partial<Entry>) => updateEntry(entry.id, patch);

  const attach = async (list: FileList | null, kind: "photo" | "upload") => {
    if (!list?.length) return;
    setFileError(false);
    try {
      const added = await Promise.all([...list].map((f) => addFile(entry.id, f)));
      setFiles((cur) => [...cur, ...added]);
      track("file_added", { kind, count: added.length });
    } catch {
      setFileError(true);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="glass mx-3 mt-3 flex items-center gap-3 px-4 py-3">
        <Button variant="outline" size="icon" aria-label="Back" className="size-11 rounded-sm" onClick={onBack}><ChevronLeft className="size-5" /></Button>
        <div>
          <h1 className="text-xl leading-tight font-light">{entry.area}</h1>
          <p className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase">
            <span aria-hidden="true" className={cn("size-2", tone[severityTone(entry.severity)])} />
            {entry.severity}/10 <span className="text-muted-foreground">· {relativeDay(entry.createdAt)}</span>
          </p>
        </div>
        <Button variant="outline" size="icon" aria-label="Share visit" className="ml-auto size-11 rounded-sm" onClick={onShare}><Share2 className="size-5" /></Button>
      </header>

      <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-3 pt-3 pb-8">
        <WhereMarked entry={entry} onEdit={onEditSpots} />

        <History entry={entry} all={all} onOpen={onOpen} />

        {entry.note && (
          <section className="glass flex flex-col gap-1 p-5">
            <p className={cap}>Your note</p>
            <p className="text-lg font-light">{entry.note}</p>
          </section>
        )}

        <div className="glass flex flex-col gap-2 p-5">
          <Label htmlFor="started" className={cap}>When it started (optional)</Label>
          <Input id="started" type="date" max={new Date().toLocaleDateString("en-CA")} value={startedAt} onChange={(e) => { setStartedAt(e.target.value); save({ startedAt: e.target.value || undefined }); }} className="h-12 rounded-sm" />
        </div>

        <section className="glass flex flex-col gap-5 p-5" aria-label="GP visit">
          <button type="button" aria-expanded={visitOpen} aria-controls="gp-visit-body" onClick={() => setVisitOpen(!visitOpen)} className="flex min-h-11 w-full items-center justify-between gap-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="flex flex-col gap-1">
              <span className={cap}>GP visit</span>
              <span className="text-base">{[gp.trim(), visitDate && new Date(visitDate).toLocaleDateString("en-IE", { day: "numeric", month: "short" }), followUp && "follow-up set"].filter(Boolean).join(" · ") || "Add details (optional)"}</span>
            </span>
            <ChevronDown aria-hidden="true" className={cn("size-5 shrink-0 transition-transform duration-200 motion-reduce:transition-none", visitOpen && "rotate-180")} />
          </button>
          <div id="gp-visit-body" hidden={!visitOpen} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <Label htmlFor="visit-date" className={cap}>Visit date (optional)</Label>
              <Input id="visit-date" type="date" value={visitDate} onChange={(e) => { setVisitDate(e.target.value); save({ visitDate: e.target.value || undefined }); }} className="h-12 rounded-sm" />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="gp" className={cap}>GP (optional)</Label>
              <Input id="gp" list="gp-names" value={gp} onChange={(e) => { setGp(e.target.value); save({ gp: e.target.value || undefined }); }} onBlur={() => gp.trim() && track("gp_added")} placeholder="Dr. Byrne" autoComplete="off" className="h-12 rounded-sm" />
              <datalist id="gp-names">{suggestions.map((g) => <option key={g} value={g} />)}</datalist>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="said" className={cap}>What the GP said (optional)</Label>
              <Textarea id="said" value={said} onChange={(e) => { setSaid(e.target.value); save({ gpSaid: e.target.value || undefined }); }} onBlur={() => said.trim() && track("gp_said_added")} placeholder="Diagnosis, advice, what to do next" className="min-h-28 rounded-sm" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="follow" className={cap}>Follow-up date (optional)</Label>
              <Input id="follow" type="date" min={new Date().toLocaleDateString("en-CA")} value={followUp} onChange={(e) => { setFollowUp(e.target.value); save({ followUp: e.target.value || undefined }); }} onBlur={() => followUp && track("follow_up_set")} className="h-12 rounded-sm" />
              {followUp && (
                <Button type="button" variant="outline" className="h-12 gap-2 rounded-sm font-mono text-xs tracking-widest uppercase" onClick={() => {
                  const a = document.createElement("a");
                  a.href = URL.createObjectURL(followUpIcs(entry.id, followUp));
                  a.download = "trace-follow-up.ics";
                  document.body.appendChild(a); a.click(); a.remove();
                  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
                  track("follow_up_calendar");
                }}><CalendarPlus className="size-4" aria-hidden="true" />Add to calendar</Button>
              )}
            </div>
        <div className="flex flex-col gap-3" aria-label="Prescription or receipt" role="group">
          <p className={cap}>Prescription or receipt</p>
          {files.length > 0 && (
            <ul className="flex flex-wrap gap-4">
              {files.map((f) => (
                <Thumb key={f.id} rec={f} onRemove={() => { removeFile(f.id).then(() => setFiles((cur) => cur.filter((x) => x.id !== f.id))); track("file_removed"); }} />
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-3">
            <Button type="button" variant="outline" className="h-12 rounded-sm font-mono text-xs tracking-widest uppercase" onClick={() => photoInput.current?.click()}><Camera className="size-4" />Take photo</Button>
            <Button type="button" variant="outline" className="h-12 rounded-sm font-mono text-xs tracking-widest uppercase" onClick={() => fileInput.current?.click()}><Upload className="size-4" />Upload file</Button>
          </div>
          <input ref={photoInput} type="file" accept="image/*" capture="environment" hidden aria-label="Take a photo" onChange={(e) => { attach(e.target.files, "photo"); e.target.value = ""; }} />
          <input ref={fileInput} type="file" accept="image/*,application/pdf" multiple hidden aria-label="Choose files" onChange={(e) => { attach(e.target.files, "upload"); e.target.value = ""; }} />
          {fileError && <p role="alert" className="text-sm text-destructive">Couldn't save that file on this phone. Check that you have storage space and try again.</p>}
          <p className="text-xs text-muted-foreground">Everything here is saved on this phone as you type.</p>
        </div>
          </div>
        </section>

        <section aria-label="Delete" className="flex flex-col items-start gap-1 px-1">
          <Button type="button" variant="ghost" onClick={onDelete} className="h-11 gap-2 font-mono text-xs tracking-widest text-destructive uppercase underline underline-offset-4 hover:text-destructive">
            <Trash2 className="size-4" />Delete this log
          </Button>
          <p className="glass px-3 py-2 text-xs text-muted-foreground">You can undo for a few seconds. After that, the log and its photos are gone from this phone.</p>
        </section>
      </div>
    </div>
  );
}
