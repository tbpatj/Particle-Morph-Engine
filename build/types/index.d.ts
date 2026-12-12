import { ParticleGlobalController } from "./types";
declare global {
    var particles: ParticleGlobalController;
}
/** The particle engine controller (same object as the global `particles`). */
export declare const particles: ParticleGlobalController;
export default particles;
export type { ParticleGlobalController, WrapperOptions, OptionalWrapperOptions, MouseInteractionTypes, EdgeInteractionMethods, ScrollInteractionTypes, } from "./types";
export type { GroupAction, GroupIndividualAction, GroupMouseEvent, } from "./types/groups";
export type { GroupInput, ParticleInput, ParticleTextInput, ParticleImageInput, } from "./types/particleReader";
export type { CanvasPointData } from "./canvasReader/canvasReading";
