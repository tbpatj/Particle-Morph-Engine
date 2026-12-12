import { DEFAULT_PARTICLE_COLOR } from "../options";
import { WrapperOptions } from "../types";
import { getGroupSubBufferRange } from "../utils/groupController";
import { warn } from "../utils/debug";


type RGBA = [number, number, number, number];

let parseCtx: CanvasRenderingContext2D | null = null;

/**
 * Turn any CSS color ("#f80", "tomato", "rgb(...)", "hsl(...)") into 0-1 rgba
 * by letting a 2d canvas normalize it. Falls back to black on invalid input.
 */
export const parseColor = (color: string): RGBA => {
  if (!parseCtx && typeof document !== "undefined")
    parseCtx = document.createElement("canvas").getContext("2d");
  const ctx = parseCtx;
  if (!ctx) return [0, 0, 0, 1];
  // an invalid color leaves fillStyle unchanged, so reset it to a sentinel first
  ctx.fillStyle = "#000000";
  ctx.fillStyle = color;
  const style = String(ctx.fillStyle);
  if (typeof CSS !== "undefined" && CSS.supports && !CSS.supports("color", color))
    warn(`Could not parse particle color "${color}", using black.`);
  if (style.startsWith("#")) {
    const n = parseInt(style.slice(1, 7), 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, 1];
  }
  const parts = style.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 1];
  return [parts[0] / 255, parts[1] / 255, parts[2] / 255, parts[3] ?? 1];
};

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

/**
 * Build the resting (base) color of every particle from the color options.
 * - one color: every particle gets it
 * - a list: each particle gets a random color along the gradient they form
 * - particleColorVariance: each particle is lightened/darkened by up to that amount
 */
export const generateBaseColors = (
  count: number,
  options: Pick<
    WrapperOptions,
    "particleColor" | "particleColorVariance" | "particleOpacity"
  >
) => {
  const input = options.particleColor ?? DEFAULT_PARTICLE_COLOR;
  const list = (Array.isArray(input) ? input : [input]).filter(Boolean);
  const stops = (list.length ? list : [DEFAULT_PARTICLE_COLOR]).map(parseColor);
  const variance = clamp01(options.particleColorVariance ?? 0);
  const opacity = clamp01(options.particleOpacity ?? 0.9);

  const out = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    let c: RGBA = stops[0];
    if (stops.length > 1) {
      const t = Math.random() * (stops.length - 1);
      const s = Math.min(Math.floor(t), stops.length - 2);
      const f = t - s;
      const a = stops[s];
      const b = stops[s + 1];
      c = [
        a[0] + (b[0] - a[0]) * f,
        a[1] + (b[1] - a[1]) * f,
        a[2] + (b[2] - a[2]) * f,
        a[3] + (b[3] - a[3]) * f,
      ];
    }
    // shift toward white (positive) or black (negative) to keep the hue
    const shift = variance ? (Math.random() * 2 - 1) * variance : 0;
    const o = i * 4;
    for (let ch = 0; ch < 3; ch++)
      out[o + ch] = clamp01(
        shift >= 0 ? c[ch] + (1 - c[ch]) * shift : c[ch] * (1 + shift)
      );
    out[o + 3] = c[3] * opacity;
  }
  return out;
};

/** the base colors of the current particles, kept so released particles can return to them */
export const colorState: { base: Float32Array | null } = { base: null };

/** write `base` into the dest_color buffers for every particle that is not in a group */
export const applyBaseColorsToFreeParticles = () => {
  const gl = particles.gl;
  const deps = particles.glDeps;
  const base = colorState.base;
  if (!gl || !deps || !base) return;
  const count = base.length / 4;
  const used = new Uint8Array(count);
  const ranges = getGroupSubBufferRange(
    Object.keys(particles.pGroups).map(Number),
    particles.pGroups
  );
  for (const r of ranges)
    for (let i = Math.max(0, r.startIndx); i < Math.min(count, r.endIndx); i++)
      used[i] = 1;

  const write = (start: number, end: number) => {
    for (const name of ["dest_color0", "dest_color1"]) {
      gl.bindBuffer(gl.ARRAY_BUFFER, deps.buffers[name].buffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, start * 16, base, start * 4, (end - start) * 4);
    }
  };
  let runStart = -1;
  for (let i = 0; i <= count; i++) {
    const free = i < count && !used[i];
    if (free && runStart < 0) runStart = i;
    else if (!free && runStart >= 0) {
      write(runStart, i);
      runStart = -1;
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, null);
};

/**
 * Change the base color of the particles while running. Particles that are not
 * part of a group ease to the new color; group particles take it on once
 * they are released. Uses the current particleColorVariance and particleOpacity.
 */
export const setParticleColor = (color: string | string[]) => {
  particles.options.particleColor = color;
  if (!particles.glDeps || !colorState.base) return;
  colorState.base = generateBaseColors(
    colorState.base.length / 4,
    particles.options
  );
  applyBaseColorsToFreeParticles();
};
