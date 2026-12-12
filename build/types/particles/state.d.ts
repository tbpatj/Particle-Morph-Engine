/**
 * Internal runtime state that is not part of the public controller. Everything
 * here is reset by `destroy()`, so `init()` always starts from a clean slate.
 */
export interface RuntimeState {
    /** the element passed to init (the canvases are appended to it) */
    container: HTMLElement | null;
    /** observes the container so the canvas tracks its size */
    resizeObserver: ResizeObserver | null;
    /** true when we fell back to listening to window resize */
    usingWindowResize: boolean;
    /** id of the pending requestAnimationFrame, 0 when none is scheduled */
    rafId: number;
    /** true when the last frame had the cursor over a clickable group */
    cursorOverClickable: boolean;
    fps: {
        frames: number;
        sampleStart: number;
        /** number of 1s samples taken since the loop (re)started */
        samples: number;
    };
}
export declare const runtime: RuntimeState;
export declare const resetFpsSampling: (resetSamples: boolean) => void;
