import { GLDeps } from "../types/webgl";
/** Free every GL object the engine created. Safe to call on a lost context. */
export declare const cleanUpGL: (gl: WebGL2RenderingContext, deps: GLDeps) => void;
