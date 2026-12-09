import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Profile } from "@/lib/profile";
import type { BodyView } from "./HologramCanvas";

const OPTIONS: { value: BodyView; label: string }[] = [
  { value: "neutral", label: "Neutral" },
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
];

const label = "font-mono text-xs tracking-widest text-muted-foreground uppercase";

/** Asks only what the app needs: which body to tap on, and an optional name. No gender question. */
export function ProfileScreen({ onDone }: { onDone: (p: Profile) => void }) {
  const [name, setName] = useState("");
  const [body, setBody] = useState<BodyView>("neutral");
  const finish = (b: BodyView, n: string) => onDone({ name: n.trim(), gender: null, body: b });

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pt-10 pb-5">
      <div className="glass flex flex-col gap-6 px-5 py-6">
        <h1 className="text-3xl leading-tight font-light">Choose a body to mark on</h1>
        <p className="text-muted-foreground">You tap this body to show where it hurts. It doesn't have to match anything about you, and you can change it any time.</p>

        <div className="flex flex-col gap-2">
          <p id="body-label" className={label}>Body</p>
          <ToggleGroup
            variant="outline"
            aria-labelledby="body-label"
            className="w-full flex-wrap"
            value={[body]}
            onValueChange={(v) => { if (v[0]) setBody(v[0] as BodyView); }}
          >
            {OPTIONS.map((o) => (
              <ToggleGroupItem
                key={o.value}
                value={o.value}
                className="h-11 rounded-sm font-mono text-xs tracking-widest uppercase data-pressed:border-highlight data-pressed:bg-highlight/10 data-pressed:text-highlight"
              >
                {o.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="name" className={label}>Name (optional)</Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="What should we call you?" autoComplete="given-name" className="h-12 rounded-sm" />
          <p className="text-sm text-muted-foreground">Only used to say hello and, if you choose, on a visit PDF. It stays on this phone.</p>
        </div>
      </div>

      <div className="flex-1" />
      <Button size="lg" className="h-12 rounded-sm font-mono tracking-widest uppercase" onClick={() => finish(body, name)}>Continue</Button>
      <Button variant="ghost" className="h-11 font-mono underline underline-offset-4" onClick={() => finish("neutral", "")}>Skip</Button>
    </div>
  );
}
