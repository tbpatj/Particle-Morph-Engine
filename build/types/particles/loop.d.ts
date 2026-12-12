/** schedule the next frame, never more than one at a time */
export declare const requestFrame: () => void;
/** cancel the pending frame, if any */
export declare const cancelFrame: () => void;
/** start (or resume) the render loop. Calling it while running does nothing. */
export declare const startLoop: () => void;
/** pause the render loop, keeping all GL state so start() can resume it */
export declare const stopLoop: () => void;
export declare const loop: () => void;
