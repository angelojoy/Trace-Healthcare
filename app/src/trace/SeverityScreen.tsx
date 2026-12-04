import { useState } from "react";
import { ChevronLeft, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { SeverityBall } from "./SquareField";

type Props = { areas: string[]; initial?: number[]; onBack: () => void; onClose: () => void; onNext: (levels: number[]) => void };

export function SeverityScreen({ areas, initial, onBack, onClose, onNext }: Props) {
  const [levels, setLevels] = useState<number[]>(() => areas.map((_, i) => initial?.[i] ?? 5));
  const many = areas.length > 1;
  const set = (i: number, v: number) => setLevels(levels.map((x, j) => (j === i ? v : x)));
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pt-4 pb-5">
      <header className="grid grid-cols-[44px_1fr_44px] items-center">
        <Button variant="outline" size="icon" aria-label="Back" className="size-11 rounded-sm" onClick={onBack}><ChevronLeft className="size-5" /></Button>
        <h1 className="text-center font-mono text-sm tracking-widest uppercase">Severity</h1>
        <Button variant="outline" size="icon" aria-label="Close" className="size-11 rounded-sm" onClick={onClose}><X className="size-5" /></Button>
      </header>

      <h2 className="glass px-5 py-4 text-center text-3xl leading-tight font-light">How bad is it<br />right now?</h2>

      <div className="relative min-h-[160px] flex-1">
        <SeverityBall level={Math.max(...levels)} />
      </div>

      {areas.map((area, i) => (
        <div key={i} className="glass flex flex-col gap-3 px-5 py-4">
          {many && <p className="font-mono text-xs tracking-widest uppercase">{area}</p>}
          <p className="text-center font-mono text-5xl leading-none" aria-live="polite" aria-label={`${levels[i]} out of 10`}>
            {levels[i]}<span className="ml-2 text-xl text-muted-foreground">/ 10</span>
          </p>
          <Slider min={1} max={10} step={1} value={levels[i]} onValueChange={(x) => set(i, x as number)} aria-label={`Severity from 1 to 10${many ? `, ${area}` : ""}`} />
          <div className="flex justify-between font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            <span>1</span><span>10</span>
          </div>
        </div>
      ))}

      <Button size="lg" className="h-12 shrink-0 rounded-sm font-mono tracking-widest uppercase" onClick={() => onNext(levels)}>Next</Button>
    </div>
  );
}
