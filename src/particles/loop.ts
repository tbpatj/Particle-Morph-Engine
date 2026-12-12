import { setDpi } from "../dpiAndFps/init";
import { DEFAULT_DEGRADE_FPS, DEFAULT_DISABLE_FPS } from "../options";
import { debugLog } from "../utils/debug";
import {
  excludeOldMouseEntries,
  removeInitalAndLiftingClicks,
} from "../utils/mouse";
import { webGLLoop } from "../webgl/loop";
import { resetFpsSampling, runtime } from "./state";

/** auto-degrade only looks at the 1s fps samples in this range after start */
const AUTO_DEGRADE_FIRST_SAMPLE = 3;
const AUTO_DEGRADE_LAST_SAMPLE = 12;

/** schedule the next frame, never more than one at a time */
export const requestFrame = () => {
  if (runtime.rafId || typeof requestAnimationFrame === "undefined") return;
  runtime.rafId = requestAnimationFrame(tick);
  particles.animFrameCBNum = runtime.rafId;
};

/** cancel the pending frame, if any */
export const cancelFrame = () => {
  if (runtime.rafId && typeof cancelAnimationFrame !== "undefined")
    cancelAnimationFrame(runtime.rafId);
  runtime.rafId = 0;
  particles.animFrameCBNum = 0;
};

const tick = () => {
  runtime.rafId = 0;
  loop();
};

/** start (or resume) the render loop. Calling it while running does nothing. */
export const startLoop = () => {
  particles.enabled = true;
  // before init: remember that start was requested, init starts the loop
  if (!particles.ready) return;
  if (runtime.rafId) return;
  if (particles.glDeps) particles.glDeps.lastRenderTime = performance.now();
  resetFpsSampling(true);
  loop();
};

/** pause the render loop, keeping all GL state so start() can resume it */
export const stopLoop = () => {
  particles.enabled = false;
  cancelFrame();
  resetFpsSampling(false);
};

const updateFps = () => {
  const now = performance.now();
  const fpsState = runtime.fps;
  if (!fpsState.sampleStart) {
    fpsState.sampleStart = now;
    fpsState.frames = 0;
    return;
  }
  fpsState.frames++;
  const elapsed = now - fpsState.sampleStart;
  if (elapsed < 1000) return;
  const fps = (fpsState.frames * 1000) / elapsed;
  fpsState.frames = 0;
  fpsState.sampleStart = now;
  fpsState.samples++;
  particles.fps = fps;
  const options = particles.options;
  options.onFps?.(fps);

  if (
    !options.autoDegrade ||
    fpsState.samples < AUTO_DEGRADE_FIRST_SAMPLE ||
    fpsState.samples > AUTO_DEGRADE_LAST_SAMPLE
  )
    return;
  const disableFps = options.disableFps ?? DEFAULT_DISABLE_FPS;
  const degradeFps = options.degradeFps ?? DEFAULT_DEGRADE_FPS;
  if (fps < disableFps) {
    if (particles.dpi > 1) {
      // try the cheapest resolution once before giving up
      debugLog(`fps ${fps.toFixed(1)} < ${disableFps}, dropping dpi to 1`);
      setDpi(1);
    } else {
      debugLog(`fps ${fps.toFixed(1)} < ${disableFps}, stopping`);
      stopLoop();
      options.onAutoDisable?.();
    }
  } else if (
    fps < degradeFps &&
    particles.dpi > 1 &&
    Date.now() - particles.lastDPIUpdate > 1000
  ) {
    const dpi = Math.max(1, particles.dpi - 0.25);
    debugLog(`fps ${fps.toFixed(1)} < ${degradeFps}, lowering dpi to ${dpi}`);
    setDpi(dpi);
  }
};

export const loop = () => {
  excludeOldMouseEntries(particles.mouse);
  //render and update here
  if (particles.gl && particles.glDeps) {
    webGLLoop(
      particles.gl,
      particles.glDeps,
      particles.options,
      particles.mouse,
      particles.glCE?.offsetWidth ?? particles.glSize.width,
      particles.glCE?.offsetHeight ?? particles.glSize.height,
      particles.pGroups,
      particles.dpi
    );
  }

  particles.mouse.scrollDY = 0;
  removeInitalAndLiftingClicks(particles.mouse);
  updateFps();
  if (particles.enabled) requestFrame();
};
