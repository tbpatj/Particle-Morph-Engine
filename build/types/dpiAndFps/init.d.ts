/** The default device pixel ratio used by init. Only call in the browser. */
export declare const getDefaultDpi: () => number;
/**
 * Measure the rendered canvas (it fills its container's content box) and
 * resize the GL canvas, the viewport and the reader canvas to match at the
 * current dpi.
 */
export declare const resizeCanvases: () => void;
/**
 * Change the device pixel ratio the particles render at. No-op before init
 * (init picks a default dpi from the device).
 */
export declare const setDpi: (dpi: number) => void;
/** kept for backwards compatibility with the old init flow */
export declare const initDPIAndFPS: () => void;
