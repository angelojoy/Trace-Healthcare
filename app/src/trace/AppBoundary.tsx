import { Component, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

/** Last line of defence: show a calm message and a way back instead of a blank screen. Saved logs are not touched. */
export class AppBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="mx-auto flex h-dvh max-w-md flex-col justify-center gap-4 px-5">
        <div className="glass flex flex-col gap-4 p-6">
          <h1 className="text-2xl font-light">Something went wrong.</h1>
          <p className="text-muted-foreground">Your logs are safe on this phone. Try again, and check your connection if it keeps happening.</p>
          <Button size="lg" className="h-12 rounded-sm font-mono tracking-widest uppercase" onClick={() => location.reload()}>Try again</Button>
        </div>
      </div>
    );
  }
}
