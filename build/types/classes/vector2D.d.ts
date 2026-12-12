declare class Vector2D {
    x: number;
    y: number;
    constructor(x: number, y: number);
    subScalar(scalar: number): Vector2D;
    addScalar(scalar: number): Vector2D;
    divScalar(scalar: number): Vector2D;
    mulScalar(scalar: number): Vector2D;
    selfSubScalar(scalar: number): this;
    selfAddScalar(scalar: number): this;
    selfDivScalar(scalar: number): this;
    selfMulScalar(scalar: number): this;
    /** returns a new vector object */
    sub(v: Vector2D): Vector2D;
    /** returns a new vector object */
    add(v: Vector2D): Vector2D;
    /** returns a new vector object */
    mul(v: Vector2D): Vector2D;
    /** returns a new vector object */
    div(v: Vector2D): Vector2D;
    /** modifies the current vector */
    selfSub(v: Vector2D): this;
    /** modifies the current vector */
    selfAdd(v: Vector2D): this;
    /** modifies the current vector */
    selfDiv(v: Vector2D): this;
    /** modifies the current vector */
    selfMul(v: Vector2D): this;
}
export default Vector2D;
