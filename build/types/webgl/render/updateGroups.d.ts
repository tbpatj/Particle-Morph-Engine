import { DefaultedWrapperOptions } from "../../types";
import { ParticleGroups } from "../../types/groups";
import { MouseCursor } from "../../types/mouse";
import { GLDeps } from "../../types/webgl";
export declare const updateGroups: (gl: WebGL2RenderingContext, deps: GLDeps, groups: ParticleGroups, width: number, height: number, options: DefaultedWrapperOptions, mouse: MouseCursor) => number;
