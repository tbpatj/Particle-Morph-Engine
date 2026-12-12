/** The default device pixel ratio used by init. Only call in the browser. */
export const getDefaultDpi = () => {
  if (typeof window === "undefined") return 1;
  return window.innerWidth < 1000 ? window.devicePixelRatio || 1 : 1;
};

/**
 * Measure the rendered canvas (it fills its container's content box) and
 * resize the GL canvas, the viewport and the reader canvas to match at the
 * current dpi.
 */
export const resizeCanvases = () => {
  const canvas = particles.glCE;
  if (!canvas) return;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  // a detached or display:none container reports 0x0, keep the last size
  if (width > 0 && height > 0) {
    particles.glSize.width = width;
    particles.glSize.height = height;
  }
  const dpi = particles.dpi;
  const cW = Math.max(1, Math.round(particles.glSize.width * dpi));
  const cH = Math.max(1, Math.round(particles.glSize.height * dpi));
  if (canvas.width !== cW) canvas.width = cW;
  if (canvas.height !== cH) canvas.height = cH;
  if (particles.gl) particles.gl.viewport(0, 0, cW, cH);
  if (particles.readerCE) {
    particles.readerCE.width = cW;
    particles.readerCE.height = cH;
    particles.readerSize.width = cW;
    particles.readerSize.height = cH;
  }
};

/**
 * Change the device pixel ratio the particles render at. No-op before init
 * (init picks a default dpi from the device).
 */
export const setDpi = (dpi: number) => {
  if (!particles.glCE || !(dpi > 0)) return;
  if (dpi !== particles.dpi) {
    particles.dpi = dpi;
    particles.lastDPIUpdate = Date.now();
  }
  resizeCanvases();
};

/** kept for backwards compatibility with the old init flow */
export const initDPIAndFPS = () => {
  particles.setDpi = setDpi;
};
