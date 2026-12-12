import { DefaultedWrapperOptions } from "../types";
import { ParticleGroups } from "../types/groups";
import { MouseCursor } from "../types/mouse";
import { GLDeps } from "../types/webgl";
export declare const webGLLoop: (gl: WebGL2RenderingContext, deps: GLDeps, options: DefaultedWrapperOptions, mouse: MouseCursor, width: number, height: number, groups: ParticleGroups, dpi: number) => void;
