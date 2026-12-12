import { initParticles } from "./particles/init";
import { DEFAULT_OPTIONS } from "./options";
import { ParticleGlobalController } from "./types";
import { GroupAction, GroupIndividualAction } from "./types/groups";
import { GroupInput } from "./types/particleReader";
import { initialMouseCursorObject } from "./types/mouse";
import { startLoop } from "./particles/start";
import { CanvasPointData } from "./canvasReader/canvasReading";
import { loadImageURL } from "./utils/loadImage";

declare global {
  // eslint-disable-next-line no-var
  var particles: ParticleGlobalController;
}

const hasWindow = typeof window !== "undefined";

// Only create the controller once, even if the script tag build and the
// package are both loaded on the same page.
if (!globalThis.particles) globalThis.particles = {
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
  loadImageURL: loadImageURL,
  loop: () => console.error("Particles not initialized"),
  enabled: false,
  ready: false,
  gl: null,
  glCE: null,
  glReady: false,
  glSize: {
    width: hasWindow ? window.innerWidth : 0,
    height: hasWindow ? window.innerHeight : 0,
  },
  readerCE: null,
  ctx: null,
  readerSize: { width: 0, height: 0 },
  pGroups: {},
  options: DEFAULT_OPTIONS,
  mouse: initialMouseCursorObject,
  dpi:
    hasWindow && window.innerWidth < 1000 ? window.devicePixelRatio || 1 : 1,
  lastDPIUpdate: new Date().getTime(),
} as ParticleGlobalController;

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
export type { GroupAction, GroupIndividualAction } from "./types/groups";
export type {
  GroupInput,
  ParticleInput,
  ParticleTextInput,
  ParticleImageInput,
} from "./types/particleReader";
export type { CanvasPointData } from "./canvasReader/canvasReading";
