import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronLeft, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { SeverityBall } from "./SquareField";
import { severityWord } from "@/lib/entries";

type Props = { areas: string[]; initial?: number[]; initialStarted?: string; onBack: () => void; onClose: () => void; onNext: (levels: number[], startedAt?: string) => void };

export function SeverityScreen({ areas, initial, initialStarted, onBack, onClose, onNext }: Props) {
  const [levels, setLevels] = useState<number[]>(() => areas.map((_, i) => initial?.[i] ?? 5));
  const many = areas.length > 1;
  // "Today" means not said, since the log itself is dated today.
  const [when, setWhen] = useState<string>(initialStarted ? "pick" : "today");
  const [picked, setPicked] = useState(initialStarted ?? "");
  const todayStr = new Date().toLocaleDateString("en-CA");
  const daysAgo = (n: number) => new Date(Date.now() - n * 86400000).toLocaleDateString("en-CA");
  const startedAt = when === "today" ? undefined : when === "pick" ? (picked || undefined) : daysAgo(Number(when));
  const set = (i: number, v: number) => setLevels(levels.map((x, j) => (j === i ? v : x)));
  return (
    <div className="flex min-h-0 flex-1 flex-col">
    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 pt-4 pb-4">
      <header className="grid grid-cols-[44px_1fr_44px] items-center">
        <Button variant="outline" size="icon" aria-label="Back" className="size-11 rounded-sm" onClick={onBack}><ChevronLeft className="size-5" /></Button>
        <h1 className="text-center font-mono text-sm tracking-widest uppercase">Severity</h1>
        <Button variant="outline" size="icon" aria-label="Close" className="size-11 rounded-sm" onClick={onClose}><X className="size-5" /></Button>
      </header>

      <h2 className="glass px-5 py-4 text-center text-3xl leading-tight font-light">How bad is it<br />right now?</h2>

      <div className="relative h-28 shrink-0">
        <SeverityBall level={Math.max(...levels)} />
      </div>

      {areas.map((area, i) => (
        <div key={i} className="glass flex flex-col gap-3 px-5 py-4">
          {many && <p className="font-mono text-xs tracking-widest uppercase">{area}</p>}
          <p className="text-center font-mono text-5xl leading-none" aria-live="polite" aria-label={`${levels[i]} out of 10`}>
            {levels[i]}<span className="ml-2 text-xl text-muted-foreground">/ 10</span>
          </p>
          <p className="text-center text-lg capitalize" aria-hidden="true">{severityWord(levels[i])}</p>
          <Slider min={1} max={10} step={1} value={levels[i]} onValueChange={(x) => set(i, x as number)} aria-label={`Severity from 1 to 10${many ? `, ${area}` : ""}`} />
          <div className="flex justify-between font-mono text-xs tracking-widest text-muted-foreground uppercase">
            <span>1 · Barely there</span><span>10 · Worst</span>
          </div>
        </div>
      ))}

      {Math.max(...levels) >= 8 && (
        <p role="status" className="glass px-5 py-4 text-sm">
          If this feels like an emergency, call <a href="tel:112" className="font-medium underline underline-offset-4">112</a> or go to your nearest emergency department. Trace can't give medical advice.
        </p>
      )}

      <div className="glass flex flex-col gap-2 px-5 py-4">
        <Label htmlFor="started" className="font-mono text-xs tracking-widest text-muted-foreground uppercase">When did it start? (optional)</Label>
        <select id="started" value={when} onChange={(e) => setWhen(e.target.value)} className="h-12 w-full rounded-sm border border-input bg-white px-3 text-base">
          <option value="today">Today</option>
          <option value="1">Yesterday</option>
          <option value="3">A few days ago</option>
          <option value="7">About a week ago</option>
          <option value="30">About a month ago</option>
          <option value="pick">Pick a date</option>
        </select>
        {when === "pick" && <Input type="date" aria-label="Date it started" max={todayStr} value={picked} onChange={(e) => setPicked(e.target.value)} className="h-12 rounded-sm" />}
      </div>


    </div>
    <div className="shrink-0 px-5 pt-2 pb-5">
      <Button size="lg" className="h-12 w-full rounded-sm font-mono tracking-widest uppercase" onClick={() => onNext(levels, startedAt)}>Next</Button>
    </div>
    </div>
  );
}
