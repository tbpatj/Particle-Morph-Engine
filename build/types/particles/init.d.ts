import { OptionalWrapperOptions } from "../types";
/**
 * Whether the browser can run the engine: WebGL2 (which includes the transform
 * feedback the engine needs). The engine needs no WebGL extensions. Returns
 * false during SSR. A positive result is cached.
 */
export declare const isSupported: () => boolean;
/**
 * Tear down everything init created so init can run again. Safe to call
 * multiple times, before init, or after a failed init.
 */
export declare const destroyParticles: () => void;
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
export declare const initParticles: (particleContainer: string, iOptions?: OptionalWrapperOptions) => boolean;
