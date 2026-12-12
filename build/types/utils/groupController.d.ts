import { DefaultedWrapperOptions } from "../types";
import { ParticleGroups } from "../types/groups";
import { GLDeps } from "../types/webgl";
export declare const getAvailableParticleRange: (groups: ParticleGroups, amountOfParticles: number, prtcleCnt: number, groupID: number, settings: DefaultedWrapperOptions) => {
    startIndx: number;
    endIndx: number;
} | null;
export interface GroupSubBufferDataPackage {
    gl: WebGL2RenderingContext;
    deps: GLDeps;
    startIndx: number;
    amountOfParticles: number;
}
export declare const getGroupSubBufferRange: (groupIds: number[], groups: ParticleGroups) => {
    startIndx: number;
    endIndx: number;
}[];
export declare const updateGroupSubBuffer: (data: GroupSubBufferDataPackage, name: string, updatedBuffer: Float32Array, numComponents: number) => void;
