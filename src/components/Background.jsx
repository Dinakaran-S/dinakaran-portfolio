import { lazy, Suspense, useEffect, useState } from "react";

// lazy() downloads the 3D code only when it is needed, so phones
// and visitors who prefer less motion never pay for it.
const Scene = lazy(() => import("./Scene"));

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function canRun3D() {
  const isDesktop = window.matchMedia("(min-width: 801px)").matches;
  const wantsCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return isDesktop && !wantsCalm && hasWebGL();
}

function Background() {
  const [enabled, setEnabled] = useState(canRun3D);

  // Re-check if the window is resized or the motion setting changes
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 801px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(canRun3D());

    wide.addEventListener("change", update);
    calm.addEventListener("change", update);

    return () => {
      wide.removeEventListener("change", update);
      calm.removeEventListener("change", update);
    };
  }, []);

  // Fallback: render nothing, so the grid-paper background shows instead
  if (!enabled) return null;

  return (
    <div className="bg-canvas" aria-hidden="true">
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </div>
  );
}

export default Background;
