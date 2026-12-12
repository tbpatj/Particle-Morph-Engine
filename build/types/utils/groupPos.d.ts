import { ParticleInput } from "../types/particleReader";
export declare const convertStringValue: (val: string, range?: number) => number;
export declare const convertPercentToNumber: (i: string, range: number) => number;
export declare const convertPercentToNumberAndPercent: (i: string, range: number) => {
    percent: number;
    number: number;
};
export declare const addStringValues: (i: string, j: string, range: number) => string;
export declare const getGroupPropsFromInputs: (inputs: ParticleInput[]) => void;
