import { destroyParticles, initParticles, isSupported } from "./particles/init";
import { DEFAULT_OPTIONS } from "./options";
import { ParticleGlobalController } from "./types";
import { GroupAction, GroupIndividualAction } from "./types/groups";
import { GroupInput } from "./types/particleReader";
import { initialMouseCursorObject } from "./types/mouse";
import { startLoop, stopLoop } from "./particles/start";
import { CanvasPointData } from "./canvasReader/canvasReading";
import { loadImageURL } from "./utils/loadImage";
import { setDpi } from "./dpiAndFps/init";
import { setParticleColor } from "./particles/color";
import { MouseCursor } from "./types/mouse";

declare global {
  // eslint-disable-next-line no-var
  var particles: ParticleGlobalController;
}

// Nothing here touches window/document, so importing during SSR is safe. Sizes
// and the dpi are measured in init.
const controller = {
  deleteAllGroups: (useGroupLifetime?: boolean) =>
    console.error("Particles not initialized"),
  setGroupLifetime: (groupIds: number[], lifetime: number, offset?: number) =>
    console.error("Particles not initialized"),
  addFromPoints: (points: CanvasPointData, gInput: GroupInput) =>
    console.error("Particles not initialized"),
  enableGroups: (groupIds: number[]) =>
    console.error("Particles not initialized"),
  addInputGroup: (gInput: GroupInput) =>
    console.error("Particles not initialized"),
  disableGroups: (groupIds: number[]) =>
    console.error("Particles not initialized"),
  groupAction: (action: GroupAction | GroupIndividualAction, group: number) =>
    console.error("Particles not initialized"),
  init: initParticles,
  start: startLoop,
  stop: stopLoop,
  destroy: destroyParticles,
  isSupported: isSupported,
  setDpi: setDpi,
  setParticleColor: setParticleColor,
  loadImageURL: loadImageURL,
  loop: () => console.error("Particles not initialized"),
  animFrameCBNum: 0,
  enabled: false,
  ready: false,
  gl: null,
  glCE: null,
  glDeps: null,
  glReady: false,
  glSize: { width: 0, height: 0 },
  readerCE: null,
  ctx: null,
  readerSize: { width: 0, height: 0 },
  pGroups: {},
  options: { ...DEFAULT_OPTIONS },
  mouse: { ...initialMouseCursorObject } as MouseCursor,
  dpi: 1,
  fps: 0,
  lastDPIUpdate: Date.now(),
} as ParticleGlobalController;

// Only create the controller once, even if the script tag build and the
// package are both loaded on the same page. If an older build created it,
// add the methods it is missing.
if (!globalThis.particles) globalThis.particles = controller;
else {
  const existing = globalThis.particles as unknown as Record<string, unknown>;
  for (const [key, value] of Object.entries(controller))
    if (!(key in existing)) existing[key] = value;
}

/** The particle engine controller (same object as the global `particles`). */
export const particles: ParticleGlobalController = globalThis.particles;
export default particles;

export type {
  ParticleGlobalController,
  WrapperOptions,
  OptionalWrapperOptions,
  MouseInteractionTypes,
  EdgeInteractionMethods,
  ScrollInteractionTypes,
} from "./types";
export type {
  GroupAction,
  GroupIndividualAction,
  GroupMouseEvent,
} from "./types/groups";
export type {
  GroupInput,
  ParticleInput,
  ParticleTextInput,
  ParticleImageInput,
} from "./types/particleReader";
export type { CanvasPointData } from "./canvasReader/canvasReading";
