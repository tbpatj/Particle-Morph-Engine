import { initCanvasReader } from "../canvasReader/init";
import { getDefaultDpi, initDPIAndFPS, resizeCanvases } from "../dpiAndFps/init";
import { initGroups } from "../groups/init";
import { cleanUpMisc, initMisc } from "../misc/initMisc";
import { DEFAULT_OPTIONS } from "../options";
import { OptionalWrapperOptions } from "../types";
import { debugLog, warn } from "../utils/debug";
import { cleanUpGL } from "../webgl/cleanup";
import { initalizeGLRenderingContext } from "../webgl/init";
import { inititalizeGLDependencies } from "../webgl/initialization/dependencies";
import { cancelFrame, loop, requestFrame } from "./loop";
import { cleanUpMouse, createMouse, initMouse } from "./mouse/mouse";
import { resetFpsSampling, runtime } from "./state";
import { colorState } from "./color";

const hasDOM = () =>
  typeof window !== "undefined" && typeof document !== "undefined";

let supportedCache: boolean | undefined;

/**
 * Whether the browser can run the engine: WebGL2 (which includes the transform
 * feedback the engine needs). The engine needs no WebGL extensions. Returns
 * false during SSR. A positive result is cached.
 */
export const isSupported = (): boolean => {
  if (!hasDOM()) return false;
  if (supportedCache !== undefined) return supportedCache;
  let supported = false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (gl) {
      supported =
        typeof gl.createTransformFeedback === "function" &&
        typeof gl.createVertexArray === "function";
      // release the throwaway context right away (browsers cap live contexts)
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
    canvas.width = 0;
    canvas.height = 0;
  } catch {
    supported = false;
  }
  // only cache success: a failure can be transient (e.g. too many live contexts)
  if (supported) supportedCache = true;
  return supported;
};

/**
 * Tear down everything init created so init can run again. Safe to call
 * multiple times, before init, or after a failed init.
 */
export const destroyParticles = () => {
  cancelFrame();
  particles.enabled = false;
  particles.ready = false;
  particles.glReady = false;

  cleanUpMouse();
  cleanUpMisc();

  const gl = particles.gl;
  if (gl) {
    if (particles.glDeps) cleanUpGL(gl, particles.glDeps);
    // free the context now instead of waiting for garbage collection
    if (!gl.isContextLost()) gl.getExtension("WEBGL_lose_context")?.loseContext();
  }

  particles.glCE?.remove();
  particles.readerCE?.remove();
  if (runtime.cursorOverClickable && typeof document !== "undefined")
    document.body.style.cursor = "";

  particles.gl = null;
  particles.glDeps = null;
  particles.glCE = null;
  particles.readerCE = null;
  particles.ctx = null;
  particles.readerSize = { width: 0, height: 0 };
  particles.pGroups = {};
  particles.mouse = createMouse();
  particles.options = { ...DEFAULT_OPTIONS };
  particles.fps = 0;
  colorState.base = null;

  runtime.container = null;
  runtime.cursorOverClickable = false;
  resetFpsSampling(true);
  debugLog("destroyed");
};

const fail = (message: string) => {
  warn(message);
  destroyParticles();
  return false;
};

/**
 * Initialize the engine inside the element with id `particleContainer`.
 *
 * Calling init while already initialized first calls destroy() (even for the
 * same container), so canvases and listeners are never duplicated.
 *
 * Returns false (with a console.warn) instead of throwing when called outside
 * the browser, the container is missing, WebGL2 is unsupported or GL setup
 * fails.
 */
export const initParticles = (
  particleContainer: string,
  iOptions?: OptionalWrapperOptions
) => {
  if (!hasDOM()) {
    warn("init called outside the browser, skipping.");
    return false;
  }
  // re-init: start from a clean slate (keeps a start() requested before init)
  const startRequested = particles.enabled && !particles.ready;
  if (particles.ready || particles.glCE || particles.readerCE)
    destroyParticles();

  const pCElem = document.getElementById(particleContainer);
  if (pCElem === null) {
    warn(`The particle container element with id: ${particleContainer} was not found.`);
    particles.enabled = false;
    return false;
  }
  if (!isSupported()) {
    warn("WebGL2 is not supported in this browser.");
    particles.enabled = false;
    return false;
  }

  particles.options = { ...particles.options, ...iOptions };
  particles.dpi = getDefaultDpi();
  particles.lastDPIUpdate = Date.now();
  runtime.container = pCElem;

  //particle renderer. contain:size stops the canvas's own pixel size from
  //feeding back into the container size, so it always fills the container.
  const pCanvas = document.createElement("canvas");
  pCanvas.style.display = "block";
  pCanvas.style.width = "100%";
  pCanvas.style.height = "100%";
  pCanvas.style.contain = "size";
  pCElem.appendChild(pCanvas);

  //hidden canvas used to read text and images into points
  const rCanvas = document.createElement("canvas");
  rCanvas.style.width = "0px";
  rCanvas.style.height = "0px";
  rCanvas.style.display = "block";
  pCElem.appendChild(rCanvas);
  particles.glCE = pCanvas;
  particles.readerCE = rCanvas;

  const gl = initalizeGLRenderingContext(pCanvas);
  if (!gl)
    return fail("A WebGL2 context could not be created for the particle canvas.");
  particles.gl = gl;

  //measure the container, falling back to the window size
  particles.glSize = {
    width: pCanvas.clientWidth || pCElem.clientWidth || window.innerWidth,
    height: pCanvas.clientHeight || pCElem.clientHeight || window.innerHeight,
  };
  if (!pCanvas.clientWidth || !pCanvas.clientHeight)
    warn(
      `The particle container #${particleContainer} has no width or height, the particles will not be visible until it has a size (e.g. height: 100vh).`
    );
  const cW = Math.max(1, Math.round(particles.glSize.width * particles.dpi));
  const cH = Math.max(1, Math.round(particles.glSize.height * particles.dpi));
  pCanvas.width = cW;
  pCanvas.height = cH;
  gl.viewport(0, 0, cW, cH);

  let deps;
  try {
    deps = inititalizeGLDependencies(gl, particles.options, cW, cH);
  } catch (e) {
    return fail(`WebGL setup failed: ${e}`);
  }
  if (!deps) return fail("The WebGL program/buffers could not be created.");
  particles.glDeps = deps;
  particles.glReady = true;

  //initialize the canvas reader
  initCanvasReader(rCanvas);
  initGroups();
  initDPIAndFPS();
  initMouse();
  initMisc(pCElem);
  particles.loop = loop;
  resizeCanvases();

  particles.ready = true;
  debugLog("initialized", particleContainer);
  if (startRequested) {
    particles.enabled = true;
    deps.lastRenderTime = performance.now();
    requestFrame();
  }
  return true;
};
