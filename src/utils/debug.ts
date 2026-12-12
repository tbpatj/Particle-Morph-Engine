/** Logs only when `particles.options.debug` is true. */
export const debugLog = (...args: unknown[]) => {
  if (globalThis.particles?.options?.debug) console.log("[particles]", ...args);
};

/** Warnings for failures that make `init` return false. Always shown. */
export const warn = (...args: unknown[]) => {
  console.warn("[particles]", ...args);
};
