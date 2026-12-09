import { useEffect, useRef, useState } from "react";
import { ChevronLeft, Download, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";
import { exportBackup, importBackup, wipeLocalData } from "@/lib/data";
import { loadEntries } from "@/lib/entries";
import { fileCounts } from "@/lib/files";

const cap = "font-mono text-xs tracking-widest text-muted-foreground uppercase";

type Props = { onBack: () => void; onRestored: () => void };

export function DataScreen({ onBack, onRestored }: Props) {
  const [logs, setLogs] = useState(() => loadEntries().length);
  const [files, setFiles] = useState<number | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { fileCounts().then((c) => setFiles(Object.values(c).reduce((a, b) => a + b, 0))); }, []);

  const save = async () => {
    setBusy(true); setMsg("");
    try {
      const blob = await exportBackup();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `trace-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      track("data_exported");
      setMsg("Backup saved. It holds your logs, photos and name. Keep it somewhere private.");
    } catch { setMsg("Couldn't make a backup. Try again."); }
    setBusy(false);
  };

  const restore = async (f: File | undefined) => {
    if (!f) return;
    setBusy(true); setMsg("");
    try {
      const n = await importBackup(await f.text());
      setLogs(loadEntries().length);
      fileCounts().then((c) => setFiles(Object.values(c).reduce((a, b) => a + b, 0)));
      track("data_restored", { added: n });
      onRestored();
      setMsg(n ? `Added ${n} ${n === 1 ? "log" : "logs"} from the backup.` : "Nothing new in that backup. Those logs are already here.");
    } catch { setMsg("That file isn't a Trace backup."); }
    setBusy(false);
    if (input.current) input.current.value = "";
  };

  const wipe = async () => {
    setBusy(true);
    track("data_deleted");
    await wipeLocalData();
    location.replace(location.pathname);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="glass mx-3 mt-3 flex items-center gap-3 px-4 py-3">
        <Button variant="outline" size="icon" aria-label="Back" className="size-11 rounded-sm" onClick={onBack}><ChevronLeft className="size-5" /></Button>
        <h1 className="text-xl font-light">Your data</h1>
      </header>

      <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-3 pt-3 pb-8">
        <section className="glass flex flex-col gap-2 p-5" aria-label="Where it is stored">
          <p className={cap}>Where it is stored</p>
          <p>Your logs, photos and name are saved only on this phone, in this browser. Trace has no account and keeps no copy on a server.</p>
          <p className="text-muted-foreground">Now saved: {logs} {logs === 1 ? "log" : "logs"}{files !== null ? `, ${files} ${files === 1 ? "file" : "files"}` : ""}.</p>
        </section>

        <section className="glass flex flex-col gap-2 p-5" aria-label="What is measured">
          <p className={cap}>What is measured</p>
          <p>This is a test version. It counts which screens are used and how long things take, to improve the app.</p>
          <p className="text-muted-foreground">It never sends what you write, where on the body you tap, or how severe it is.</p>
        </section>

        <section className="glass flex flex-col gap-3 p-5" aria-label="Keep a copy">
          <p className={cap}>Keep a copy</p>
          <p>If you clear this browser's data or change phone, your logs are lost. Save a backup file now and then.</p>
          <p className="text-sm text-muted-foreground">On iPhone, Safari can clear saved data for sites you don't open for a while. Adding Trace to your Home Screen (Share, then Add to Home Screen) avoids this.</p>
          <div className="flex flex-col gap-2">
            <Button variant="outline" disabled={busy} className="h-12 gap-2 rounded-sm font-mono text-xs tracking-widest uppercase" onClick={save}><Download className="size-4" aria-hidden="true" />Save a backup</Button>
            <Button variant="outline" disabled={busy} className="h-12 gap-2 rounded-sm font-mono text-xs tracking-widest uppercase" onClick={() => input.current?.click()}><Upload className="size-4" aria-hidden="true" />Restore from a backup</Button>
            <input ref={input} type="file" accept="application/json,.json" hidden aria-label="Choose a backup file" onChange={(e) => restore(e.target.files?.[0])} />
          </div>
          <p role="status" className="min-h-5 text-sm text-highlight">{msg}</p>
        </section>

        <section className="glass flex flex-col gap-3 p-5" aria-label="Delete everything">
          <p className={cap}>Delete everything</p>
          {!confirm ? (
            <>
              <p>Remove all logs, photos and your name from this phone.</p>
              <Button variant="outline" className="h-12 gap-2 rounded-sm border-destructive font-mono text-xs tracking-widest text-destructive uppercase" onClick={() => setConfirm(true)}><Trash2 className="size-4" aria-hidden="true" />Delete everything</Button>
            </>
          ) : (
            <>
              <p role="alert">This removes all {logs} {logs === 1 ? "log" : "logs"}, every photo and your name from this phone. It can't be undone. Save a backup first if you may want them back.</p>
              <Button disabled={busy} className="h-12 gap-2 rounded-sm bg-destructive font-mono text-xs tracking-widest text-white uppercase hover:bg-destructive/90" onClick={wipe}><Trash2 className="size-4" aria-hidden="true" />Yes, delete everything</Button>
              <Button variant="outline" className="h-12 rounded-sm font-mono text-xs tracking-widest uppercase" onClick={() => setConfirm(false)}>Cancel</Button>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
