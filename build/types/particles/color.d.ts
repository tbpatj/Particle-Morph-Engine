import { WrapperOptions } from "../types";
type RGBA = [number, number, number, number];
/**
 * Turn any CSS color ("#f80", "tomato", "rgb(...)", "hsl(...)") into 0-1 rgba
 * by letting a 2d canvas normalize it. Falls back to black on invalid input.
 */
export declare const parseColor: (color: string) => RGBA;
/**
 * Build the resting (base) color of every particle from the color options.
 * - one color: every particle gets it
 * - a list: each particle gets a random color along the gradient they form
 * - particleColorVariance: each particle is lightened/darkened by up to that amount
 */
export declare const generateBaseColors: (count: number, options: Pick<WrapperOptions, "particleColor" | "particleColorVariance" | "particleOpacity">) => Float32Array<ArrayBuffer>;
/** the base colors of the current particles, kept so released particles can return to them */
export declare const colorState: {
    base: Float32Array | null;
};
/** write `base` into the dest_color buffers for every particle that is not in a group */
export declare const applyBaseColorsToFreeParticles: () => void;
/**
 * Change the base color of the particles while running. Particles that are not
 * part of a group ease to the new color; group particles take it on once
 * they are released. Uses the current particleColorVariance and particleOpacity.
 */
export declare const setParticleColor: (color: string | string[]) => void;
export {};
