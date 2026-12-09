import { Component, type ReactNode } from "react";

type Props = { onError: () => void; fallback?: ReactNode; children: ReactNode };

/** Catches a failed 3D load (for example the network drops) so one broken piece never blanks the whole app. */
export class CanvasBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? (this.props.fallback ?? null) : this.props.children; }
}
