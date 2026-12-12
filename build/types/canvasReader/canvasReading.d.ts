import { CanvasPoint } from "../types/particleReader";
export interface CanvasPointData {
    points: CanvasPoint[];
    centerX: number;
    centerY: number;
    maxX: number;
    maxY: number;
    minX: number;
    minY: number;
}
export declare const getCanvasPoints: (data: Uint8ClampedArray, ww: number, wh: number, dpi: number, resolutionPercent?: number, removeWhite?: boolean) => CanvasPointData;
