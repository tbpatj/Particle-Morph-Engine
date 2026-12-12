import { MouseCursor } from "./mouse";
export type ParticleGroups = {
    [index: number]: ParticleGroup;
};
export interface StoredRange {
    startIndx: number;
    endIndx: number;
}
export interface GroupAction {
    type: "dest" | "point" | "both";
    mode?: "shift" | "set";
    xPos?: string;
    yPos?: string;
    scaleX?: string;
    scaleY?: string;
    rot?: number;
    radius?: number;
}
export interface GroupIndividualAction {
    type: "bothIndividual";
    pMode?: "shift" | "set";
    pXPos?: string;
    pYPos?: string;
    pScaleX?: string;
    pScaleY?: string;
    pRot?: number;
    dMode?: "shift" | "set";
    dXPos?: string;
    dYPos?: string;
    dScaleX?: string;
    dScaleY?: string;
    dRot?: number;
    radius?: number;
}
export interface HitBox {
    offsetX: number;
    offsetY: number;
    width: number;
    height: number;
}
export interface GroupEvent {
    group: ParticleGroup;
    groupKey: string;
}
export interface PMouseEvent {
    coords: {
        x: number;
        y: number;
    };
    mouse: MouseCursor;
}
export type GroupMouseEvent = GroupEvent & PMouseEvent;
export interface ParticleGroup extends StoredRange {
    xPos: string;
    yPos: string;
    scaleX: string;
    scaleY: string;
    rot: number;
    enabled: boolean;
    radius: number;
    /** 0-1 edge softness for this group, undefined uses options.particleSoftness */
    softness?: number;
    lifetime?: number;
    action?: GroupAction | GroupIndividualAction;
    hitbox: HitBox;
    held: boolean;
    dragging: boolean;
    lastMouseEvent?: PMouseEvent;
    clickCallback?: (props?: GroupMouseEvent) => void;
    clickUpCallback?: (props?: GroupMouseEvent) => void;
    onDragStart?: (props?: GroupMouseEvent) => void;
    onDragEnd?: (props?: GroupMouseEvent) => void;
    onDrag?: (props?: GroupMouseEvent) => void;
}
