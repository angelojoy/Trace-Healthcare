import { loadEntries, type Entry } from "./entries";
import { allFiles, putFile, type FileRec } from "./files";
import { loadProfile, type Profile } from "./profile";

/** Everything Trace saves lives on this phone. This wipes all of it. The anonymous analytics id is kept so counts stay honest. */
export async function wipeLocalData(): Promise<void> {
  try {
    for (const k of Object.keys(localStorage)) if (k.startsWith("trace.") && k !== "trace.did") localStorage.removeItem(k);
  } catch { /* storage unavailable */ }
  await new Promise<void>((resolve) => {
    try {
      const req = indexedDB.deleteDatabase("trace-files");
      req.onsuccess = req.onerror = req.onblocked = () => resolve();
      setTimeout(resolve, 1500);
    } catch { resolve(); }
  });
}

type BackupFile = { id: string; entryId: string; name: string; type: string; addedAt: string; data: string };
type Backup = { app: "trace"; version: 1; exportedAt: string; profile: Profile | null; entries: Entry[]; files: BackupFile[] };

const toDataUrl = (b: Blob) => new Promise<string>((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(String(r.result));
  r.onerror = () => reject(r.error);
  r.readAsDataURL(b);
});

/** A JSON backup of the profile, logs and attached files. */
export async function exportBackup(): Promise<Blob> {
  const files = await allFiles();
  const out: Backup = {
    app: "trace", version: 1, exportedAt: new Date().toISOString(),
    profile: loadProfile(), entries: loadEntries(),
    files: await Promise.all(files.map(async (f) => ({ id: f.id, entryId: f.entryId, name: f.name, type: f.type, addedAt: f.addedAt, data: await toDataUrl(f.blob) }))),
  };
  return new Blob([JSON.stringify(out)], { type: "application/json" });
}

/** Add the logs and files from a backup to this phone. Logs that are already here are skipped. Returns how many logs were added. */
export async function importBackup(text: string): Promise<number> {
  const b = JSON.parse(text) as Partial<Backup>;
  if (b.app !== "trace" || !Array.isArray(b.entries)) throw new Error("not a Trace backup");
  const have = new Set(loadEntries().map((e) => e.id));
  const fresh = b.entries.filter((e) => e && typeof e.id === "string" && typeof e.area === "string" && !have.has(e.id));
  const KEY = "trace.entries";
  const merged = [...fresh, ...loadEntries()].sort((a, c) => c.createdAt.localeCompare(a.createdAt));
  localStorage.setItem(KEY, JSON.stringify(merged));
  const ids = new Set(fresh.map((e) => e.id));
  for (const f of b.files ?? []) {
    if (!ids.has(f.entryId)) continue;
    const blob = await (await fetch(f.data)).blob();
    const rec: FileRec = { id: f.id, entryId: f.entryId, name: f.name, type: f.type, addedAt: f.addedAt, blob };
    await putFile(rec);
  }
  return fresh.length;
}
