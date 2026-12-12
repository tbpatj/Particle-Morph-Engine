declare let m3: {
    projection: (width: number, height: number) => number[];
    identity: () => number[];
    translation: (tx: number, ty: number) => number[];
    rotation: (angleInRadians: number) => number[];
    scaling: (sx: number, sy: number) => number[];
    multiplyVec3: (a: number[], b: {
        x: number;
        y: number;
        z: number;
    }) => {
        x: number;
        y: number;
        z: number;
    };
    multiply: (a: any, b: any) => number[];
    translate: (m: any, tx: number, ty: number) => number[];
    rotate: (m: any, angleInRadians: number) => number[];
    scale: (m: any, sx: number, sy: number) => number[];
};
export default m3;
