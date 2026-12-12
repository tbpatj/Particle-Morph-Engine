import { MouseCursor } from "../../types/mouse";
export declare const updateCursorPos: (x: number, y: number) => void;
/** a fresh mouse object (never share the initial object, it gets mutated) */
export declare const createMouse: () => MouseCursor;
export declare const initMouse: () => void;
export declare const cleanUpMouse: () => void;
