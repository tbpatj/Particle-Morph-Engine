interface ColorConstructor {
    R?: number;
    G?: number;
    B?: number;
    A?: number;
}
declare class ColorRGB {
    R: number;
    G: number;
    B: number;
    A: number;
    constructor({ R, G, B, A }: ColorConstructor);
    toObject(): {
        R: number;
        G: number;
        B: number;
        A: number;
    };
    toObjectWNoise(mod: number): {
        R: number;
        G: number;
        B: number;
        A: number;
    };
    toString(): string;
    interpolate(c: ColorRGB, mul: number): void;
}
export default ColorRGB;
