import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

const root = createRoot(document.getElementById("root")!);
const params = new URLSearchParams(location.search);

/** Open the app with ?reset to wipe everything it saved on this phone and start at the welcome screen. */
async function resetLocalData(): Promise<void> {
  const { wipeLocalData } = await import("./lib/data");
  await wipeLocalData();
  params.delete("reset");
  const q = params.toString();
  history.replaceState(null, "", location.pathname + (q ? `?${q}` : "") + location.hash);
}

(async () => {
  if (params.has("reset")) await resetLocalData();
  if (params.has("old")) {
    // Earlier prototype, kept for reference.
    Promise.all([import("./App"), import("./styles.css")]).then(([{ App }]) => {
      root.render(<StrictMode><App /></StrictMode>);
    });
  } else if (params.has("kit")) {
    Promise.all([import("./globals.css"), import("./Kit")]).then(([, { Kit }]) => {
      root.render(<StrictMode><Kit /></StrictMode>);
    });
  } else {
    Promise.all([import("./globals.css"), import("./trace/TraceApp"), import("./trace/AppBoundary")]).then(([, { TraceApp }, { AppBoundary }]) => {
      root.render(<StrictMode><AppBoundary><TraceApp /></AppBoundary></StrictMode>);
    });
  }
})();
