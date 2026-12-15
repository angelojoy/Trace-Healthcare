import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { deleteEntry, loadEntries, restoreEntry, saveEntry, spotsOf, updateEntry, type Entry, type Spot } from "@/lib/entries";
import { purgeOrphans, removeFilesFor } from "@/lib/files";
import { Button } from "@/components/ui/button";
import { loadProfile, saveProfile, type Profile } from "@/lib/profile";
import { BodyScreen, type Sel } from "./BodyScreen";
import { BottomNav, type Tab } from "./BottomNav";
import { BrowseScreen } from "./BrowseScreen";
import type { BodyView } from "./HologramCanvas";
import { EntryScreen } from "./EntryScreen";
import { ProfileScreen } from "./ProfileScreen";
import { SharePack } from "./SharePack";
import { SeverityScreen } from "./SeverityScreen";
import { GpScreen } from "./GpScreen";
import { DataScreen } from "./DataScreen";
import { SummaryScreen } from "./SummaryScreen";
import { PixelBackground } from "./SquareField";
import { WelcomeScreen } from "./WelcomeScreen";

type Draft = { spots: Sel[]; note: string; startedAt?: string };
type Step = { name: "welcome" } | { name: "profile" } | { name: "body"; draft?: Draft } | { name: "severity"; draft: Draft } | { name: "editBody"; id: string; draft?: Draft } | { name: "editSeverity"; id: string; draft: Draft } | { name: "home" } | { name: "data" } | { name: "entry"; id: string } | { name: "share"; id: string };

/** How deep a step is. The phone's Back button moves up one level. Steps on the same level replace each other. */
const LEVEL: Record<Step["name"], number> = { welcome: 0, profile: 1, body: 1, severity: 1, home: 1, entry: 2, data: 2, share: 3, editBody: 3, editSeverity: 3 };

export function TraceApp() {
  const [profile, setProfile] = useState<Profile | null>(() => loadProfile());
  const [entries, setEntries] = useState<Entry[]>(() => loadEntries());
  // Every load starts at the welcome screen. Saved logs and the profile are kept.
  const [step, setStepState] = useState<Step>({ name: "welcome" });
  const stack = useRef<Step[]>([{ name: "welcome" }]);
  const idx = useRef(0);
  const pending = useRef<Step | null>(null);
  useEffect(() => {
    history.replaceState({ i: 0 }, "");
    const onPop = (e: PopStateEvent) => {
      const i = (e.state as { i?: number } | null)?.i;
      if (i === undefined) return;
      const target = pending.current ?? stack.current[i];
      pending.current = null;
      if (!target) { idx.current = 0; stack.current = [{ name: "welcome" }]; setStepState({ name: "welcome" }); return; }
      idx.current = i;
      stack.current[i] = target;
      setStepState(target);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const setStep = useCallback((next: Step) => {
    const from = idx.current, to = LEVEL[next.name];
    if (to > from) {
      stack.current = [...stack.current.slice(0, from + 1), next];
      idx.current = from + 1;
      history.pushState({ i: from + 1 }, "");
      setStepState(next);
    } else if (to === from) {
      stack.current[from] = next;
      history.replaceState({ i: from }, "");
      setStepState(next);
    } else {
      pending.current = next;
      history.go(to - from);
    }
  }, []);
  const [tab, setTab] = useState<Tab>("summary");
  const [saved, setSaved] = useState(false);
  const [query, setQuery] = useState("");
  const [undo, setUndo] = useState<Entry | null>(null);
  const undoTimer = useRef<number | undefined>(undefined);
  useEffect(() => { track("app_open"); purgeOrphans(loadEntries().map((e) => e.id)); }, []);

  // Delete is undoable for 10 seconds. The entry leaves the list at once; its photos are only removed when the time is up.
  const finishDelete = (e: Entry) => { window.clearTimeout(undoTimer.current); removeFilesFor(e.id); };
  const removeEntry = (entry: Entry) => {
    if (undo) finishDelete(undo);
    deleteEntry(entry.id);
    setEntries(loadEntries());
    setUndo(entry);
    track("entry_deleted");
    setStep({ name: "home" });
    undoTimer.current = window.setTimeout(() => { removeFilesFor(entry.id); setUndo(null); }, 10_000);
  };
  const undoDelete = () => {
    if (!undo) return;
    window.clearTimeout(undoTimer.current);
    restoreEntry(undo);
    setEntries(loadEntries());
    setUndo(null);
    track("entry_delete_undone");
  };

  const startLog = (from: string) => { setSaved(false); track("log_started", { from }); setStep({ name: "body" }); };
  const changeBody = (body: BodyView) => {
    const next: Profile = { name: profile?.name ?? "", gender: profile?.gender ?? null, body };
    setProfile(next);
    saveProfile(next);
    track("body_changed");
  };

  // Screens slide in from the right when you go deeper and from the left when you go up, matching the Back button. Same-level steps fade.
  const stepKey = step.name + ("id" in step ? step.id : "");
  const motion = useRef({ key: stepKey, level: LEVEL[step.name], cls: "" });
  if (motion.current.key !== stepKey) {
    const lvl = LEVEL[step.name];
    motion.current = { key: stepKey, level: lvl, cls: lvl > motion.current.level ? "t-slide-fwd" : lvl < motion.current.level ? "t-slide-back" : "t-fade" };
  }

  return (
    <div className="relative isolate mx-auto flex h-dvh max-w-md flex-col pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-foreground">
      <PixelBackground />
      <div key={stepKey} className={"flex min-h-0 flex-1 flex-col " + motion.current.cls}>
      {step.name === "welcome" && <WelcomeScreen hasLogs={entries.length > 0} onOpen={() => { track("welcome_open_logs"); setStep({ name: "home" }); }} onLog={() => { track("welcome_log_symptom"); if (profile) startLog("welcome"); else setStep({ name: "profile" }); }} />}

      {step.name === "profile" && (
        <ProfileScreen
          onDone={(p) => {
            setProfile(p);
            saveProfile(p);
            track("profile_saved", { has_name: !!p.name });
            startLog("onboarding");
          }}
        />
      )}

      {step.name === "body" && (
        <BodyScreen
          view={profile?.body ?? "neutral"}
          initial={step.draft}
          onViewChange={changeBody}
          onClose={() => setStep({ name: "home" })}
          onDone={(draft) => setStep({ name: "severity", draft })}
        />
      )}

      {step.name === "severity" && (
        <SeverityScreen
          onBack={() => setStep({ name: "body", draft: step.draft })}
          onClose={() => setStep({ name: "home" })}
          areas={step.draft.spots.map((x) => x.area)}
          onNext={(levels, startedAt) => {
            const d = step.draft;
            const spots: Spot[] = d.spots.map((x, i) => ({ area: x.area, severity: levels[i], point: x.pick?.point, normal: x.pick?.normal }));
            const entry: Entry = {
              startedAt,
              id: crypto.randomUUID(), area: spots.map((x) => x.area).join(" · "), note: d.note, severity: Math.max(...levels),
              createdAt: new Date().toISOString(), scale: 10, spots, body: profile?.body ?? "neutral",
            };
            saveEntry(entry);
            setEntries(loadEntries());
            track("severity_set");
            track("log_saved", { has_note: !!d.note, via: d.spots[0].via, spots: spots.length, has_started: !!startedAt });
            setTab("summary");
            setSaved(true);
            setStep({ name: "home" });
          }}
        />
      )}

      {step.name === "editBody" && (() => {
        const entry = entries.find((e) => e.id === step.id);
        if (!entry) return null;
        const spots: Sel[] = spotsOf(entry).map((x) => ({
          area: x.area, via: x.point && x.normal ? "3d" : "list", severity: x.severity,
          pick: x.point && x.normal ? { area: x.area, point: x.point, normal: x.normal, x: 0, y: 0 } : undefined,
        }));
        return (
          <BodyScreen
            view={entry.body ?? profile?.body ?? "neutral"}
            onViewChange={() => {}}
            initial={step.draft ?? { spots, note: entry.note }}
            onClose={() => setStep({ name: "entry", id: entry.id })}
            onDone={(draft) => setStep({ name: "editSeverity", id: entry.id, draft })}
          />
        );
      })()}

      {step.name === "editSeverity" && (
        <SeverityScreen
          areas={step.draft.spots.map((x) => x.area)}
          initial={step.draft.spots.map((x) => x.severity ?? 5)}
          initialStarted={entries.find((e) => e.id === step.id)?.startedAt}
          onBack={() => setStep({ name: "editBody", id: step.id, draft: step.draft })}
          onClose={() => setStep({ name: "entry", id: step.id })}
          onNext={(levels, startedAt) => {
            const d = step.draft;
            const spots: Spot[] = d.spots.map((x, i) => ({ area: x.area, severity: levels[i], point: x.pick?.point, normal: x.pick?.normal }));
            updateEntry(step.id, { startedAt, spots, area: spots.map((x) => x.area).join(" · "), severity: Math.max(...levels), note: d.note });
            track("spots_edited", { spots: spots.length });
            setEntries(loadEntries());
            setStep({ name: "entry", id: step.id });
          }}
        />
      )}

      {step.name === "data" && <DataScreen onBack={() => setStep({ name: "home" })} onRestored={() => setEntries(loadEntries())} />}

      {step.name === "entry" && (() => {
        const entry = entries.find((e) => e.id === step.id);
        return entry ? <EntryScreen key={entry.id} entry={entry} all={entries} onOpen={(id) => { setEntries(loadEntries()); setStep({ name: "entry", id }); }} onBack={() => { setEntries(loadEntries()); setStep({ name: "home" }); }} onShare={() => { setEntries(loadEntries()); setStep({ name: "share", id: entry.id }); }} onEditSpots={() => { setEntries(loadEntries()); setStep({ name: "editBody", id: entry.id }); }} onDelete={() => removeEntry(entry)} /> : null;
      })()}

      {step.name === "share" && (() => {
        const entry = entries.find((e) => e.id === step.id);
        return entry ? <SharePack entry={entry} others={entries.filter((e) => e.id !== entry.id)} name={profile?.name ?? ""} onBack={() => setStep({ name: "entry", id: entry.id })} /> : null;
      })()}

      {step.name === "home" && (
        <div className="relative flex min-h-0 flex-1 flex-col">
          {tab === "summary" && <SummaryScreen name={profile?.name ?? ""} entries={entries} saved={saved} onLog={() => startLog("summary")} onOpen={(id) => { setSaved(false); setStep({ name: "entry", id }); }} onData={() => setStep({ name: "data" })} />}
          {tab === "gp" && <GpScreen />}
          {tab === "browse" && <BrowseScreen entries={entries} query={query} onQuery={setQuery} onOpen={(id) => setStep({ name: "entry", id })} />}
          {undo && (
            <div role="status" className="absolute inset-x-4 bottom-24 z-30 flex items-center justify-between gap-3 rounded-sm border border-highlight bg-background px-4 py-1 shadow-lg">
              <span className="text-sm">Deleted {undo.area}</span>
              <Button variant="ghost" onClick={undoDelete} className="h-11 rounded-sm text-sm text-highlight underline underline-offset-4">Undo</Button>
            </div>
          )}
          <BottomNav tab={tab} onTab={(t) => { setSaved(false); setTab(t); track("tab_changed", { tab: t }); }} onLog={() => startLog(tab)} />
        </div>
      )}
      </div>
    </div>
  );
}
