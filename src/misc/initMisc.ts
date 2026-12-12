import { resizeCanvases } from "../dpiAndFps/init";
import { cancelFrame, requestFrame } from "../particles/loop";
import { resetFpsSampling, runtime } from "../particles/state";

const handleResize = () => {
  resizeCanvases();
};

const handleWindowVisibility = () => {
  if (document.visibilityState === "visible") {
    if (particles.enabled && particles.glDeps) {
      //update the last render time, that way it isn't like 20 seconds since last render and it doesn't move the particles all around the screen trying to compensate
      particles.glDeps.lastRenderTime = performance.now();
      resetFpsSampling(false);
      requestFrame();
    }
  } else {
    cancelFrame();
    resetFpsSampling(false);
  }
};

// The page is being unloaded for real (not put in the back/forward cache), so
// free the GL context. pagehide is used instead of beforeunload because
// beforeunload can be cancelled and blocks the bfcache in some browsers.
const handlePageHide = (e: PageTransitionEvent) => {
  if (!e.persisted) particles.destroy();
};

export const initMisc = (container: HTMLElement) => {
  window.addEventListener("visibilitychange", handleWindowVisibility);
  window.addEventListener("pagehide", handlePageHide);
  if (typeof ResizeObserver !== "undefined") {
    runtime.resizeObserver = new ResizeObserver(handleResize);
    runtime.resizeObserver.observe(container);
    runtime.usingWindowResize = false;
  } else {
    window.addEventListener("resize", handleResize);
    runtime.usingWindowResize = true;
  }
};

export const cleanUpMisc = () => {
  if (typeof window === "undefined") return;
  runtime.resizeObserver?.disconnect();
  runtime.resizeObserver = null;
  window.removeEventListener("resize", handleResize);
  runtime.usingWindowResize = false;
  window.removeEventListener("visibilitychange", handleWindowVisibility);
  window.removeEventListener("pagehide", handlePageHide);
};
