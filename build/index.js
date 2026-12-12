(function () {
function $b961c05df1cad1aa$export$448332262467e042(array) {
    let currentIndex = array.length, randomIndex;
    // While there remain elements to shuffle.
    while(currentIndex !== 0){
        // Pick a remaining element.
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        // And swap it with the current element.
        [array[currentIndex], array[randomIndex]] = [
            array[randomIndex],
            array[currentIndex]
        ];
    }
    return array;
}


const $043a5fc12d88598c$var$shfflClr = (currentVal, range)=>{
    return Math.min(Math.max(~~(currentVal + Math.random() * (range / 2) - range / 2)), 255);
};
class $043a5fc12d88598c$var$ColorRGB {
    constructor({ R: R = 0, G: G = 0, B: B = 0, A: A = 255 }){
        this.R = R;
        this.G = G;
        this.B = B;
        this.A = A;
    }
    toObject() {
        return {
            R: this.R,
            G: this.G,
            B: this.B,
            A: this.A
        };
    }
    toObjectWNoise(mod) {
        return {
            R: $043a5fc12d88598c$var$shfflClr(this.R, mod),
            G: $043a5fc12d88598c$var$shfflClr(this.G, mod),
            B: $043a5fc12d88598c$var$shfflClr(this.B, mod),
            A: this.A
        };
    }
    toString() {
        return `rgba(${this.R},${this.G},${this.B},${this.A / 255})`;
    }
    interpolate(c, mul) {
        this.R = c.R + (this.R - c.R) * mul;
        this.G = c.G + (this.G - c.G) * mul;
        this.B = c.B + (this.B - c.B) * mul;
        if (c.A !== this.A) this.A = c.A + (this.A - c.A) * mul;
    }
}
var $043a5fc12d88598c$export$2e2bcd8739ae039 = $043a5fc12d88598c$var$ColorRGB;


class $d95bd4db9f51ea14$var$Vector2D {
    constructor(x, y){
        this.x = x;
        this.y = y;
    }
    subScalar(scalar) {
        return new $d95bd4db9f51ea14$var$Vector2D(this.x - scalar, this.y - scalar);
    }
    addScalar(scalar) {
        return new $d95bd4db9f51ea14$var$Vector2D(this.x + scalar, this.y + scalar);
    }
    divScalar(scalar) {
        return new $d95bd4db9f51ea14$var$Vector2D(this.x / scalar, this.y / scalar);
    }
    mulScalar(scalar) {
        return new $d95bd4db9f51ea14$var$Vector2D(this.x * scalar, this.y * scalar);
    }
    selfSubScalar(scalar) {
        this.x -= scalar;
        this.y -= scalar;
        return this;
    }
    selfAddScalar(scalar) {
        this.x += scalar;
        this.y += scalar;
        return this;
    }
    selfDivScalar(scalar) {
        this.x /= scalar;
        this.y /= scalar;
        return this;
    }
    selfMulScalar(scalar) {
        this.x *= scalar;
        this.y *= scalar;
        return this;
    }
    /** returns a new vector object */ sub(v) {
        return new $d95bd4db9f51ea14$var$Vector2D(this.x - v.x, this.y - v.y);
    }
    /** returns a new vector object */ add(v) {
        return new $d95bd4db9f51ea14$var$Vector2D(this.x + v.x, this.y + v.y);
    }
    /** returns a new vector object */ mul(v) {
        return new $d95bd4db9f51ea14$var$Vector2D(this.x * v.x, this.y * v.y);
    }
    /** returns a new vector object */ div(v) {
        return new $d95bd4db9f51ea14$var$Vector2D(this.x / v.x, this.y / v.y);
    }
    /** modifies the current vector */ selfSub(v) {
        this.x -= v.x;
        this.y -= v.y;
        return this;
    }
    /** modifies the current vector */ selfAdd(v) {
        this.x += v.x;
        this.y += v.y;
        return this;
    }
    /** modifies the current vector */ selfDiv(v) {
        this.x /= v.x;
        this.y /= v.y;
        return this;
    }
    /** modifies the current vector */ selfMul(v) {
        this.x *= v.x;
        this.y *= v.y;
        return this;
    }
}
var $d95bd4db9f51ea14$export$2e2bcd8739ae039 = $d95bd4db9f51ea14$var$Vector2D;


const $81fa5ab17173fd6e$export$4ba62d411387299b = (data, ww, wh, dpi, resolutionPercent = 50, removeWhite = false)=>{
    //TODO create a version of this but instead it's a quad tree that finds points and groups them into quadrents, with a bound, that way we can just update the pxls in the algorithm to a bound, upon finding a bound make sure to calculate the area so we can figure out the pxl per area calculation
    //iterate through the canvas and find what parts of the canvas need particles
    const foundPoints = [];
    let centerX = null;
    let centerY = null;
    let maxX = null;
    let maxY = null;
    let minX = null;
    let minY = null;
    let R = 0;
    let G = 0;
    let B = 0;
    let A = 0;
    let posX = 0;
    let posY = 0;
    //iterate through the x coordinates of the canvas
    for(var i = 0; i < ww; //iterate through the coordinates skipping some based on the resolution percent, if 100 percent then we will go through all the points
    i += Math.round(ww / (ww * (resolutionPercent / 100))))for(var j = 0; j < wh; j += Math.round(wh / (wh * (resolutionPercent / 100)))){
        //find the current index based off of the x y coordinates (i and j being x and y), mul by 4 to get around all the color channels
        const n = (i + j * ww) * 4;
        const isWhite = data[n] === 255 && data[n + 1] === 255 && data[n + 2] === 255 && data[n + 3] === 255 && removeWhite;
        if (data[n + 3] > 150 && !isWhite) {
            R = data[n];
            G = data[n + 1];
            B = data[n + 2];
            A = data[n + 3];
            posX = i / dpi;
            posY = j / dpi;
            //add the particles to the found points list
            foundPoints.push({
                pos: new (0, $d95bd4db9f51ea14$export$2e2bcd8739ae039)(posX, posY),
                color: new (0, $043a5fc12d88598c$export$2e2bcd8739ae039)({
                    R: R,
                    G: G,
                    B: B,
                    A: A
                }),
                assignedPxls: 0
            });
            maxX = Math.max(maxX ?? posX, posX);
            maxY = Math.max(maxY ?? posY, posY);
            minX = Math.min(minX ?? posX, posX);
            minY = Math.min(minY ?? posY, posY);
            if (!centerX && !centerY) {
                centerX = posX;
                centerY = posY;
            } else if (centerX && centerY) {
                centerX = centerX + posX;
                centerY = centerY + posY;
            }
        }
    }
    return {
        points: foundPoints,
        centerX: centerX / foundPoints.length,
        centerY: centerY / foundPoints.length,
        maxX: maxX,
        maxY: maxY,
        minX: minX,
        minY: minY
    };
};


const $583868f53bf248a1$export$247e7c31c0385b84 = (string, vertical, dpi)=>{
    if (!string) return 0;
    if (typeof string === "number") return string;
    string.trim();
    if (string.includes("px")) return parseFloat(string.split("px")[0]) * dpi;
    //return percentage
    if (string.includes("%")) return parseFloat(string.split("%")[0]) / 100 * (vertical ? particles.glSize.height * dpi : particles.glSize.width * dpi);
    return parseFloat(string);
};
const $583868f53bf248a1$export$9e98694894af2b6c = (string, vertical, dpi)=>{
    let operations = $583868f53bf248a1$export$ba2d6f449d78182f(string);
    const calcIncluded = operations.find((v)=>v === "calc");
    operations = $583868f53bf248a1$var$Parentheses(operations).layer;
    operations = $583868f53bf248a1$export$6b9d25511386687c(operations);
    if (calcIncluded) operations = $583868f53bf248a1$var$MulDivSeperation(operations);
    const result = $583868f53bf248a1$var$RunCalcOnLayer(operations, vertical, dpi ?? 1);
    return result;
// console.log(operations);
// //go through and set up the parts split up by parenthesis
// const depths = Parentheses(operations);
// //run a function to make sure we use the * and / operations first
// const depths2 = MulDivSeperation(depths.layer);
// //run the calculations on the new nested array we have
// const result = RunCalcOnLayer(depths2, vertical);
// return result;
};
const $583868f53bf248a1$export$6b9d25511386687c = (operations)=>{
    for(let i = 0; i < operations.length; i++){
        if (typeof operations[i] === "object") operations[i] = $583868f53bf248a1$export$6b9d25511386687c(operations[i]);
        if (operations[i] === "calc" || operations[i] === "min") {
            if (typeof operations[i + 1] === "object") operations[i + 1] = $583868f53bf248a1$export$6b9d25511386687c(operations[i + 1]);
            if (operations.length > 2) {
                operations[i] = [
                    operations[i],
                    operations[i + 1]
                ];
                operations = operations.slice(0, i).concat([
                    operations[i]
                ]).concat(operations.slice(i + 2, operations.length));
            }
        }
    }
    return operations;
};
const $583868f53bf248a1$export$ba2d6f449d78182f = (string)=>{
    if (!string) return [];
    const operations = string.trim().replace(/\s/g, "").split(/(-)|(\+)|(\/)|(\*)|(\()|(\))|(\,)/).filter((s)=>s !== undefined && s !== "");
    return operations;
};
const $583868f53bf248a1$var$RunCalcOnLayer = (layer, vertical, dpi, pFunc)=>{
    while(layer.length > 2){
        if (typeof layer[0] === "object") layer[0] = $583868f53bf248a1$var$RunCalcOnLayer(layer[0], vertical, dpi);
        if (typeof layer[2] === "object") layer[2] = $583868f53bf248a1$var$RunCalcOnLayer(layer[2], vertical, dpi);
        if (layer[1] === "+") {
            layer[0] = $583868f53bf248a1$export$247e7c31c0385b84(layer[0], vertical, dpi) + $583868f53bf248a1$export$247e7c31c0385b84(layer[2], vertical, dpi);
            layer = [
                layer[0]
            ].concat(layer.slice(3, layer.length));
        }
        if (layer[1] === "-") {
            layer[0] = $583868f53bf248a1$export$247e7c31c0385b84(layer[0], vertical, dpi) - $583868f53bf248a1$export$247e7c31c0385b84(layer[2], vertical, dpi);
            layer = [
                layer[0]
            ].concat(layer.slice(3, layer.length));
        }
        if (layer[1] === "/") {
            layer[0] = $583868f53bf248a1$export$247e7c31c0385b84(layer[0], vertical, dpi) / $583868f53bf248a1$export$247e7c31c0385b84(layer[2], vertical, dpi);
            layer = [
                layer[0]
            ].concat(layer.slice(3, layer.length));
        }
        if (layer[1] === "*") {
            layer[0] = $583868f53bf248a1$export$247e7c31c0385b84(layer[0], vertical, dpi) * $583868f53bf248a1$export$247e7c31c0385b84(layer[2], vertical, dpi);
            layer = [
                layer[0]
            ].concat(layer.slice(3, layer.length));
        }
        //odds are this is because we are currently in a function so lets figure out which function we are in and add this to the calculations
        if (layer[1] === ",") {
            if (pFunc === "min") layer[0] = Math.min($583868f53bf248a1$export$247e7c31c0385b84(layer[0], vertical, dpi), $583868f53bf248a1$export$247e7c31c0385b84(layer[2], vertical, dpi));
            if (pFunc === "max") layer[0] = Math.max($583868f53bf248a1$export$247e7c31c0385b84(layer[0], vertical, dpi), $583868f53bf248a1$export$247e7c31c0385b84(layer[2], vertical, dpi));
            layer = [
                layer[0]
            ].concat(layer.slice(3, layer.length));
        }
    }
    if (layer.length === 2) {
        if (layer[0] === "min") layer[0] = $583868f53bf248a1$var$RunCalcOnLayer(layer[1], vertical, dpi, "min");
        else if (layer[0] === "calc") layer[0] = $583868f53bf248a1$var$RunCalcOnLayer(layer[1], vertical, dpi);
        else if (layer[0] === "max") layer[0] = $583868f53bf248a1$var$RunCalcOnLayer(layer[1], vertical, dpi, "max");
    }
    if (layer.length === 1) {
        if (typeof layer[0] === "string") layer[0] = $583868f53bf248a1$export$247e7c31c0385b84(layer[0], vertical, dpi);
    }
    return layer[0];
};
const $583868f53bf248a1$var$MulDivSeperation = (layers)=>{
    for(let i = 0; i < layers.length; i++){
        while((layers[i] === "*" || layers[i] === "/") && layers.length > 3){
            const leftSide = layers[i - 1];
            const operation = layers[i];
            if (typeof layers[i + 1] === "object") //@ts-ignore
            layers[i + 1] = $583868f53bf248a1$var$MulDivSeperation(layers[i + 1]);
            const rightSide = layers[i + 1];
            layers = layers.slice(0, Math.max(i - 1, 0))// @ts-ignore
            .concat([
                [
                    leftSide,
                    operation,
                    rightSide
                ]
            ]).concat(layers.slice(i + 2, layers.length));
        }
        if (typeof layers[i] === "object") //@ts-ignore
        layers[i] = $583868f53bf248a1$var$MulDivSeperation(layers[i]);
    }
    return layers;
};
//create nested arrays for each grouped equation by parenthesis
const $583868f53bf248a1$var$Parentheses = (operations)=>{
    let removedIndex = 0;
    //go through all the operations we have found
    for(let i = 0; i < operations.length; i++){
        //if we find a new parenthesis go down into it
        if (operations[i] === ")") return {
            layer: operations.slice(0, i),
            index: i + removedIndex
        };
        if (operations[i] === "(") {
            const { layer: layer, index: index } = $583868f53bf248a1$var$Parentheses(operations.slice(i + 1, operations.length));
            //add the layer to the current operations, it will return a nested array
            operations = operations.slice(0, i)//@ts-ignore
            .concat([
                layer
            ]).concat(operations.slice(i + index + 2, operations.length));
            removedIndex += index + 1;
        }
    }
    return {
        layer: operations,
        index: operations.length
    };
};


const $02bb44086019e9e0$var$createLinearGradient = (ctx, grad)=>{
    const gradient = ctx.createLinearGradient(grad.x0, grad.y0, grad.x1, grad.y1);
    for(let i = 0; i < grad.stops.length; i++){
        const stop = grad.stops[i];
        gradient.addColorStop(stop.offset, stop.color);
    }
    return gradient;
};
const $02bb44086019e9e0$var$createConicGradient = (ctx, grad)=>{
    const gradient = ctx.createConicGradient(grad.startAngle, grad.x, grad.y);
    for(let i = 0; i < grad.stops.length; i++){
        const stop = grad.stops[i];
        gradient.addColorStop(stop.offset, stop.color);
    }
    return gradient;
};
const $02bb44086019e9e0$var$createPattern = (ctx, pattern)=>{
    if (pattern.image) {
        const canvasPattern = ctx.createPattern(pattern.image, pattern.repetition);
        if (canvasPattern) ctx.fillStyle = canvasPattern;
    }
};
const $02bb44086019e9e0$var$createRadialGradient = (ctx, grad)=>{
    const gradient = ctx.createRadialGradient(grad.x0, grad.y0, grad.r0, grad.x1, grad.y1, grad.r1);
    for(let i = 0; i < grad.stops.length; i++){
        const stop = grad.stops[i];
        gradient.addColorStop(stop.offset, stop.color);
    }
    return gradient;
};
const $02bb44086019e9e0$var$getFillStyle = (ctx, input)=>{
    if (input.color?.image) $02bb44086019e9e0$var$createPattern(ctx, input.color);
    else if (input?.color?.stops) {
        if (input?.color?.r0 !== undefined) ctx.fillStyle = $02bb44086019e9e0$var$createRadialGradient(ctx, input.color);
        else if (input?.color?.startAngle !== undefined) ctx.fillStyle = $02bb44086019e9e0$var$createConicGradient(ctx, input.color);
        else ctx.fillStyle = $02bb44086019e9e0$var$createLinearGradient(ctx, input.color);
    } else if (typeof input.color === "string") ctx.fillStyle = input.color;
    else ctx.fillStyle = `rgba(${Math.round(Math.random() * 255)},${Math.round(Math.random() * 255)},${Math.round(Math.random() * 255)},${Math.random() * 0.25 + 0.75})`;
};
const $02bb44086019e9e0$var$getRenderPos = (input, ww, wh, dpi, ihw, ihh)=>{
    const xOffset = (0, $583868f53bf248a1$export$9e98694894af2b6c)(input?.xPos ?? "50%", false, dpi) - (ihw ?? 0);
    const yOffset = (0, $583868f53bf248a1$export$9e98694894af2b6c)(input?.yPos ?? "50%", true, dpi) - (ihh ?? 0);
    // let xOffset = ww / 2 + (ihw ?? 0);
    // if (input?.xPos && input?.xPos?.includes("%")) {
    //   const percent = parseFloat(input?.xPos?.split("%")[0]);
    //   if (!isNaN(percent)) xOffset = (ww - (ihw ?? 0) * 2) * (percent / 100);
    // } else if (input?.xPos) {
    //   const pxl = parseFloat(input?.xPos) - (ihw ?? 0);
    //   if (!isNaN(pxl)) xOffset = pxl;
    // }
    // let yOffset = wh / 2 - (ihh ?? 0) * 2;
    // if (input?.yPos?.includes("%")) {
    //   const percent = parseFloat(input?.yPos?.split("%")[0]);
    //   if (!isNaN(percent)) yOffset = (wh - (ihh ?? 0) * 2) * (percent / 100);
    // } else if (input?.yPos) {
    //   const pxl = parseFloat(input?.yPos) - (ihh ?? 0);
    //   if (!isNaN(pxl)) yOffset = pxl;
    // }
    return {
        xOffset: xOffset,
        yOffset: yOffset
    };
};
const $02bb44086019e9e0$var$adjustRenderPosition = (ctx, input, ww, wh, dpi, ihw, ihh)=>{
    const { xOffset: xOffset, yOffset: yOffset } = $02bb44086019e9e0$var$getRenderPos(input, ww, wh, dpi, ihw, ihh);
    ctx.translate(xOffset, yOffset);
    if (input.rotDeg) ctx.rotate(input.rotDeg * Math.PI / 180);
};
const $02bb44086019e9e0$export$9568c1ca27873c43 = (input, ctx, ww, wh, dpi)=>{
    ctx.save();
    //apply the font and style of text we want
    ctx.font = `${input?.fontWeight ?? "bold"} ${input?.fontSize ? (0, $583868f53bf248a1$export$247e7c31c0385b84)(input?.fontSize, false, dpi) + "px" : `${70 * dpi}px`} ${input?.font ?? "sans-serif"}`;
    ctx.textAlign = input?.align ?? "center";
    if (input.filter) ctx.filter = input.filter;
    $02bb44086019e9e0$var$getFillStyle(ctx, input);
    $02bb44086019e9e0$var$adjustRenderPosition(ctx, input, ww, wh, dpi);
    //move the render position, so if you have a fill gradient or image it can move the position of the fillstyle
    ctx.translate(input.fillOffset?.x ?? 0, input.fillOffset?.y ?? 0);
    // stamp the text onto the canvas
    ctx.fillText(input.text, -(input.fillOffset?.x ?? 0), -(input.fillOffset?.y ?? 0));
    ctx.restore();
};
const $02bb44086019e9e0$export$cfd4ebe24ed1762d = (input, ctx, ww, wh, dpi)=>{
    ctx.save();
    //prep up the stamp with data we passed through, scaling, positioning, rotation.
    const { image: image, xPos: xPos, yPos: yPos, scaleX: scaleX, scaleY: scaleY } = input;
    const aspectRatio = image.height / image.width;
    let iw = (input?.width ?? 200) * dpi;
    let ih = (input?.height ?? 200) * dpi;
    if (aspectRatio < 1) {
        iw = iw * (scaleX ?? 1);
        ih = ih * aspectRatio * (scaleY ?? 1);
    } else {
        iw = iw / aspectRatio * (scaleX ?? 1);
        ih = ih * (scaleY ?? 1);
    }
    const ihw = iw / 2;
    const ihh = ih / 2;
    if (input.filter) ctx.filter = input.filter;
    $02bb44086019e9e0$var$adjustRenderPosition(ctx, input, ww, wh, dpi, ihw, ihh);
    //stamp the image onto the canvas
    ctx.drawImage(image, 0, 0, iw, ih);
    ctx.restore();
};


const $2d506a1eb9693f16$export$80c6a6d5389972de = (canvasEl)=>{
    //intialize the ctx context for rendering images and other things to the canvas
    const Ctx = canvasEl.getContext("2d", {
        willReadFrequently: true
    });
    particles.readerCE = canvasEl;
    particles.readerCE.width = Math.max(1, Math.round(particles.glSize.width * particles.dpi));
    particles.readerCE.height = Math.max(1, Math.round(particles.glSize.height * particles.dpi));
    particles.readerSize.width = canvasEl.width;
    particles.readerSize.height = canvasEl.height;
    //set up the actual ctx on our global object
    if (Ctx) particles.ctx = Ctx;
    //create the functions for the canvas reader
    const updateCTXForProcessing = (inputs)=>{
        let renderedToCanvas = false;
        if (particles.ctx) {
            particles.ctx.clearRect(0, 0, particles.readerSize.width, particles.readerSize.height);
            for(let l = 0; l < inputs.length; l++){
                const renderTask = inputs[l];
                //if the user wants text to be the thing that particles show then get the positions from text
                if (renderTask?.text) {
                    const input = renderTask;
                    (0, $02bb44086019e9e0$export$9568c1ca27873c43)(input, particles.ctx, particles.readerSize.width, particles.readerSize.height, particles.dpi);
                    renderedToCanvas = true;
                //if the user wants an image to be the thing we render
                } else if (renderTask?.image) {
                    const input = renderTask;
                    (0, $02bb44086019e9e0$export$cfd4ebe24ed1762d)(input, particles.ctx, particles.readerSize.width, particles.readerSize.height, particles.dpi);
                    renderedToCanvas = true;
                }
            }
        }
        return renderedToCanvas;
    };
    const addInputs = (gInput)=>{
        if (particles.ctx) {
            const { inputs: inputs } = gInput;
            if (inputs.length > 0) {
                //iterate through all of the inputs passed in and render them to the canvas
                const renderedToCanvas = updateCTXForProcessing(inputs);
                if (renderedToCanvas) {
                    // console.log(sizeRef.current.width);
                    const image = particles.ctx.getImageData(0, 0, particles.readerSize.width, particles.readerSize.height).data;
                    const pointData = (0, $81fa5ab17173fd6e$export$4ba62d411387299b)(image, particles.readerSize.width, particles.readerSize.height, particles.dpi, Math.min(Math.max(gInput?.resPerc ?? particles.options.resolutionPercent, 5), 100), gInput?.removeWhite ?? false);
                    particles.ctx.clearRect(0, 0, particles.readerSize.width, particles.readerSize.height);
                    if (gInput.shufflePoints) pointData.points = (0, $b961c05df1cad1aa$export$448332262467e042)(pointData.points);
                    particles.addFromPoints(pointData, gInput);
                }
            }
        }
    };
    particles.addInputGroup = addInputs;
    return true;
};


/** The default device pixel ratio used by init. Only call in the browser. */ const $ad628ca9a9afbe2a$export$202e8c78cd3591a5 = ()=>{
    if (typeof window === "undefined") return 1;
    return window.innerWidth < 1000 ? window.devicePixelRatio || 1 : 1;
};
const $ad628ca9a9afbe2a$export$3ff55ebb1fcf3dcd = ()=>{
    const canvas = particles.glCE;
    if (!canvas) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    // a detached or display:none container reports 0x0, keep the last size
    if (width > 0 && height > 0) {
        particles.glSize.width = width;
        particles.glSize.height = height;
    }
    const dpi = particles.dpi;
    const cW = Math.max(1, Math.round(particles.glSize.width * dpi));
    const cH = Math.max(1, Math.round(particles.glSize.height * dpi));
    if (canvas.width !== cW) canvas.width = cW;
    if (canvas.height !== cH) canvas.height = cH;
    if (particles.gl) particles.gl.viewport(0, 0, cW, cH);
    if (particles.readerCE) {
        particles.readerCE.width = cW;
        particles.readerCE.height = cH;
        particles.readerSize.width = cW;
        particles.readerSize.height = cH;
    }
};
const $ad628ca9a9afbe2a$export$e1a1c2e8c85a85a1 = (dpi)=>{
    if (!particles.glCE || !(dpi > 0)) return;
    if (dpi !== particles.dpi) {
        particles.dpi = dpi;
        particles.lastDPIUpdate = Date.now();
    }
    $ad628ca9a9afbe2a$export$3ff55ebb1fcf3dcd();
};
const $ad628ca9a9afbe2a$export$ae13f218d77f4aa5 = ()=>{
    particles.setDpi = $ad628ca9a9afbe2a$export$e1a1c2e8c85a85a1;
};


const $fc8d352d0f6fe693$export$7d59a95b08a31ddb = (groups, amountOfParticles, prtcleCnt, groupID, settings)=>{
    let ranges = [];
    let startRange = settings.backgroundParticleCount;
    //go through all the current groups and get all the unassigned particle ranges
    const keys = Object.keys(groups).sort((a, b)=>{
        return groups[Number(a)]?.startIndx > groups[Number(b)]?.startIndx ? 1 : -1;
    });
    for(const i in keys){
        const key = keys[i];
        const group = groups[Number(key)];
        if (Number(key) === groupID) {
            ranges = [
                {
                    startIndx: group.startIndx,
                    endIndx: group.endIndx
                }
            ];
            startRange = prtcleCnt - 1;
            break;
        }
        ranges.push({
            startIndx: startRange,
            endIndx: group.startIndx
        });
        startRange = group.endIndx;
    }
    //just add the open space from the last groups ending index to the end of the total particles that we have.
    ranges.push({
        startIndx: startRange,
        endIndx: prtcleCnt - 1
    });
    ranges = ranges.filter((v)=>v.endIndx - v.startIndx !== 0 && v.endIndx + 1 - v.startIndx >= amountOfParticles);
    //if we couldn't find an open spot then we can't add in the new group
    if (ranges.length === 0) return null;
    return {
        startIndx: ranges[0].startIndx,
        endIndx: ranges[0].startIndx + amountOfParticles - 1
    };
};
const $fc8d352d0f6fe693$export$5756766be247d04a = (groupIds, groups)=>{
    let ranges = [];
    let startIndx = -1;
    let endIndx = -1;
    for(const i in groupIds)if (groups[groupIds[i]]) {
        const group = groups[groupIds[i]];
        if (startIndx === -1) {
            startIndx = group.startIndx;
            endIndx = group.endIndx;
        } else if (endIndx === group.startIndx) endIndx = group.endIndx;
        else {
            ranges.push({
                startIndx: startIndx,
                endIndx: endIndx
            });
            startIndx = group.startIndx;
            endIndx = group.endIndx;
        }
    }
    ranges.push({
        startIndx: startIndx,
        endIndx: endIndx
    });
    return ranges;
};
const $fc8d352d0f6fe693$export$b43e6018b4251d8 = (data, name, updatedBuffer, numComponents)=>{
    const { gl: gl, deps: deps, startIndx: indx, amountOfParticles: amountOfParticles } = data;
    //bind a buffer
    const startIndx = Math.max(0, indx);
    gl.bindBuffer(gl.ARRAY_BUFFER, deps.buffers[`${name}0`].buffer);
    //update the buffer partially
    gl.bufferSubData(gl.ARRAY_BUFFER, numComponents * 4 * startIndx, updatedBuffer, 0, amountOfParticles * numComponents);
    //repeat for the other buffer, (since we are doing transform feedback buffers we need to of each buffer, mainly the transform feedback ones but yeah)
    gl.bindBuffer(gl.ARRAY_BUFFER, deps.buffers[`${name}1`].buffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, numComponents * 4 * startIndx, updatedBuffer, 0, amountOfParticles * numComponents);
};


const $a7283a29703e99ff$export$79681a703695403c = (val, range)=>{
    if (val.includes("%")) return $a7283a29703e99ff$export$3e0fb0d8b73ffa72(val, range ?? 1);
    else if (val.includes("px")) return $a7283a29703e99ff$var$convertPx(val);
    else return $a7283a29703e99ff$var$stringToNum(val);
};
const $a7283a29703e99ff$var$convertPx = (i)=>{
    const num = Number(i?.split("px")?.[0]);
    if (!isNaN(num)) return num;
    return 0;
};
const $a7283a29703e99ff$var$stringToNum = (i)=>{
    const num = Number(i);
    if (!isNaN(num)) return num;
    return 0;
};
const $a7283a29703e99ff$export$3e0fb0d8b73ffa72 = (i, range)=>{
    const num = Number(i.split("%")?.[0]);
    if (!isNaN(num)) return num / 100 * range;
    return 0;
};
const $a7283a29703e99ff$export$34e7c61dc139093c = (i, range)=>{
    const num = Number(i.split("%")?.[0]);
    if (!isNaN(num)) return {
        percent: num,
        number: num / 100 * range
    };
    return {
        percent: 0,
        number: 0
    };
};
const $a7283a29703e99ff$export$7f975da9ac28e521 = (i, j, range)=>{
    if (i.includes("%")) {
        const { percent: percent } = $a7283a29703e99ff$export$34e7c61dc139093c(i, range);
        if (j.includes("%")) {
            const { percent: pj } = $a7283a29703e99ff$export$34e7c61dc139093c(j, range);
            return `${percent + pj}%`;
        } else if (j.includes("px")) {
            const num = $a7283a29703e99ff$var$convertPx(j);
            return `${percent + num / range * 100}%`;
        } else return `${percent}%`;
    } else if (i.includes("px")) {
        const num = $a7283a29703e99ff$var$convertPx(i);
        if (j.includes("%")) {
            const jnum = $a7283a29703e99ff$export$3e0fb0d8b73ffa72(j, range);
            return `${num + jnum}px`;
        } else if (j.includes("px")) {
            const jnum = $a7283a29703e99ff$var$convertPx(j);
            return `${num + jnum}px`;
        } else return `${num}px`;
    } else return `0px`;
};
const $a7283a29703e99ff$export$68a8a9dfa699b192 = (inputs)=>{
    let xPos = inputs[0].xPos;
    let yPos = inputs[0].yPos;
    let scaleX = "100%";
    let scaleY = "100%";
    let rot = 0;
    for(const i in inputs){
        const input = inputs[i];
    }
};


const $66e1e1235678bf33$export$f3b5caa4a00c3279 = 50;
const $66e1e1235678bf33$export$51605c39c230c251 = 50000;
const $66e1e1235678bf33$export$503ac9bfa7c5b1a5 = 500;
const $66e1e1235678bf33$export$74c9c08f3b99908b = 0.5;
const $66e1e1235678bf33$export$7d7bb43632a67c08 = false;
const $66e1e1235678bf33$export$51efc29cf0e38b8e = true;
const $66e1e1235678bf33$export$487aef396aa81c49 = 10000;
const $66e1e1235678bf33$export$5cb3add2e48bc41c = 10;
const $66e1e1235678bf33$export$9d590174a2f0e0cc = "drag";
const $66e1e1235678bf33$export$e60d2b4fcd97fa8f = "orbit";
const $66e1e1235678bf33$export$7d2d298d1912af8d = 10000;
const $66e1e1235678bf33$export$e1b79dea9cd2cacf = 0.003;
const $66e1e1235678bf33$export$5f1debfa778f9e72 = "teleport";
const $66e1e1235678bf33$export$f5a0f96f49718453 = 0.8;
const $66e1e1235678bf33$export$ce10ae0621aa613f = true;
const $66e1e1235678bf33$export$22786881a418d7e5 = "scrollY";
const $66e1e1235678bf33$export$6ea01257f58c7a8a = 10;
const $66e1e1235678bf33$export$9b952a292e69455b = 10;
const $66e1e1235678bf33$export$9b8ce2844372256d = "#000000";
const $66e1e1235678bf33$export$6d3c7fa4b8f2e120 = 0;
const $66e1e1235678bf33$export$276804d5d441103e = 0.9;
const $66e1e1235678bf33$export$1eb07ba37244564f = 0;
const $66e1e1235678bf33$export$e5da889f5e2165e1 = false;
const $66e1e1235678bf33$export$c24acc32779098d3 = false;
const $66e1e1235678bf33$export$514c4e4cfd3a4547 = 35;
const $66e1e1235678bf33$export$52eb63233baffca7 = 30;
const $66e1e1235678bf33$export$93ca5d3f8675ae4c = {
    resolutionPercent: $66e1e1235678bf33$export$f3b5caa4a00c3279,
    particleCount: $66e1e1235678bf33$export$51605c39c230c251,
    backgroundParticleCount: $66e1e1235678bf33$export$503ac9bfa7c5b1a5,
    mapParticlesToClosestPoint: $66e1e1235678bf33$export$7d7bb43632a67c08,
    prtclDstRng: $66e1e1235678bf33$export$74c9c08f3b99908b,
    usePreciseMouseDetection: $66e1e1235678bf33$export$51efc29cf0e38b8e,
    mouseInteractionFieldDistance: $66e1e1235678bf33$export$487aef396aa81c49,
    mouseInteractionFieldIntensity: $66e1e1235678bf33$export$5cb3add2e48bc41c,
    edgeInteractionType: $66e1e1235678bf33$export$5f1debfa778f9e72,
    mouseInteractionType: $66e1e1235678bf33$export$9d590174a2f0e0cc,
    mouseClickInteractionFieldDistance: $66e1e1235678bf33$export$7d2d298d1912af8d,
    mouseClickInteractionFieldIntensity: $66e1e1235678bf33$export$e1b79dea9cd2cacf,
    mouseClickInteractionType: $66e1e1235678bf33$export$e60d2b4fcd97fa8f,
    edgeRestitution: $66e1e1235678bf33$export$f5a0f96f49718453,
    useParticleQueue: $66e1e1235678bf33$export$ce10ae0621aa613f,
    particleScrollType: $66e1e1235678bf33$export$22786881a418d7e5,
    lifetimeOffsetRng: $66e1e1235678bf33$export$6ea01257f58c7a8a,
    maxGroups: $66e1e1235678bf33$export$9b952a292e69455b,
    particleColor: $66e1e1235678bf33$export$9b8ce2844372256d,
    particleColorVariance: $66e1e1235678bf33$export$6d3c7fa4b8f2e120,
    particleOpacity: $66e1e1235678bf33$export$276804d5d441103e,
    particleSoftness: $66e1e1235678bf33$export$1eb07ba37244564f,
    debug: $66e1e1235678bf33$export$e5da889f5e2165e1,
    autoDegrade: $66e1e1235678bf33$export$c24acc32779098d3,
    degradeFps: $66e1e1235678bf33$export$514c4e4cfd3a4547,
    disableFps: $66e1e1235678bf33$export$52eb63233baffca7
};



/** Logs only when `particles.options.debug` is true. */ const $d7134a20e23d11a0$export$140d7860bc6d1e6e = (...args)=>{
    if (globalThis.particles?.options?.debug) console.log("[particles]", ...args);
};
const $d7134a20e23d11a0$export$c106dd0671a0fc2d = (...args)=>{
    console.warn("[particles]", ...args);
};


let $f4aa26b1343435f7$var$parseCtx = null;
const $f4aa26b1343435f7$export$6e865ea70d7724f = (color)=>{
    if (!$f4aa26b1343435f7$var$parseCtx && typeof document !== "undefined") $f4aa26b1343435f7$var$parseCtx = document.createElement("canvas").getContext("2d");
    const ctx = $f4aa26b1343435f7$var$parseCtx;
    if (!ctx) return [
        0,
        0,
        0,
        1
    ];
    // an invalid color leaves fillStyle unchanged, so reset it to a sentinel first
    ctx.fillStyle = "#000000";
    ctx.fillStyle = color;
    const style = String(ctx.fillStyle);
    if (typeof CSS !== "undefined" && CSS.supports && !CSS.supports("color", color)) (0, $d7134a20e23d11a0$export$c106dd0671a0fc2d)(`Could not parse particle color "${color}", using black.`);
    if (style.startsWith("#")) {
        const n = parseInt(style.slice(1, 7), 16);
        return [
            (n >> 16 & 255) / 255,
            (n >> 8 & 255) / 255,
            (n & 255) / 255,
            1
        ];
    }
    const parts = style.match(/[\d.]+/g)?.map(Number) ?? [
        0,
        0,
        0,
        1
    ];
    return [
        parts[0] / 255,
        parts[1] / 255,
        parts[2] / 255,
        parts[3] ?? 1
    ];
};
const $f4aa26b1343435f7$var$clamp01 = (n)=>n < 0 ? 0 : n > 1 ? 1 : n;
const $f4aa26b1343435f7$export$a8ca3a1c9c961581 = (count, options)=>{
    const input = options.particleColor ?? (0, $66e1e1235678bf33$export$9b8ce2844372256d);
    const list = (Array.isArray(input) ? input : [
        input
    ]).filter(Boolean);
    const stops = (list.length ? list : [
        (0, $66e1e1235678bf33$export$9b8ce2844372256d)
    ]).map($f4aa26b1343435f7$export$6e865ea70d7724f);
    const variance = $f4aa26b1343435f7$var$clamp01(options.particleColorVariance ?? 0);
    const opacity = $f4aa26b1343435f7$var$clamp01(options.particleOpacity ?? 0.9);
    const out = new Float32Array(count * 4);
    for(let i = 0; i < count; i++){
        let c = stops[0];
        if (stops.length > 1) {
            const t = Math.random() * (stops.length - 1);
            const s = Math.min(Math.floor(t), stops.length - 2);
            const f = t - s;
            const a = stops[s];
            const b = stops[s + 1];
            c = [
                a[0] + (b[0] - a[0]) * f,
                a[1] + (b[1] - a[1]) * f,
                a[2] + (b[2] - a[2]) * f,
                a[3] + (b[3] - a[3]) * f
            ];
        }
        // shift toward white (positive) or black (negative) to keep the hue
        const shift = variance ? (Math.random() * 2 - 1) * variance : 0;
        const o = i * 4;
        for(let ch = 0; ch < 3; ch++)out[o + ch] = $f4aa26b1343435f7$var$clamp01(shift >= 0 ? c[ch] + (1 - c[ch]) * shift : c[ch] * (1 + shift));
        out[o + 3] = c[3] * opacity;
    }
    return out;
};
const $f4aa26b1343435f7$export$6455c5aaf1d731c3 = {
    base: null
};
const $f4aa26b1343435f7$export$d11f6074e68ef68e = ()=>{
    const gl = particles.gl;
    const deps = particles.glDeps;
    const base = $f4aa26b1343435f7$export$6455c5aaf1d731c3.base;
    if (!gl || !deps || !base) return;
    const count = base.length / 4;
    const used = new Uint8Array(count);
    const ranges = (0, $fc8d352d0f6fe693$export$5756766be247d04a)(Object.keys(particles.pGroups).map(Number), particles.pGroups);
    for (const r of ranges)for(let i = Math.max(0, r.startIndx); i < Math.min(count, r.endIndx); i++)used[i] = 1;
    const write = (start, end)=>{
        for (const name of [
            "dest_color0",
            "dest_color1"
        ]){
            gl.bindBuffer(gl.ARRAY_BUFFER, deps.buffers[name].buffer);
            gl.bufferSubData(gl.ARRAY_BUFFER, start * 16, base, start * 4, (end - start) * 4);
        }
    };
    let runStart = -1;
    for(let i = 0; i <= count; i++){
        const free = i < count && !used[i];
        if (free && runStart < 0) runStart = i;
        else if (!free && runStart >= 0) {
            write(runStart, i);
            runStart = -1;
        }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
};
const $f4aa26b1343435f7$export$a84195d18e286453 = (color)=>{
    particles.options.particleColor = color;
    if (!particles.glDeps || !$f4aa26b1343435f7$export$6455c5aaf1d731c3.base) return;
    $f4aa26b1343435f7$export$6455c5aaf1d731c3.base = $f4aa26b1343435f7$export$a8ca3a1c9c961581($f4aa26b1343435f7$export$6455c5aaf1d731c3.base.length / 4, particles.options);
    $f4aa26b1343435f7$export$d11f6074e68ef68e();
};


const $126fd708e5e23de5$export$98a5a3f45f7b7cf2 = ()=>{
    const disableGroups = (groupIds)=>{
        for(const indx in groupIds){
            const groupId = groupIds[indx];
            if (particles.pGroups[groupId]) particles.pGroups[groupId].enabled = false;
        }
    };
    const enableGroups = (groupIds)=>{
        for(const indx in groupIds){
            const groupId = groupIds[indx];
            if (particles.pGroups[groupId]) particles.pGroups[groupId].enabled = true;
        }
    };
    const setGroupLifetime = (groupIds, lifetime, offset)=>{
        if (particles.gl && particles.glDeps) {
            const ranges = (0, $fc8d352d0f6fe693$export$5756766be247d04a)(groupIds, particles.pGroups).filter((range)=>range.startIndx >= 0 && range.endIndx > range.startIndx);
            const rOffset = offset ?? particles.options.lifetimeOffsetRng;
            for(const i in ranges){
                const range = ranges[i];
                const lifetimeBuffer = new Float32Array(range.endIndx - range.startIndx).map(()=>{
                    return lifetime + (Math.random() * (rOffset * 2) - rOffset);
                });
                const gsbdp = {
                    gl: particles.gl,
                    deps: particles.glDeps,
                    startIndx: range.startIndx,
                    amountOfParticles: range.endIndx - range.startIndx
                };
                (0, $fc8d352d0f6fe693$export$b43e6018b4251d8)(gsbdp, "lifetime", lifetimeBuffer, 1);
            }
            particles.gl.bindBuffer(particles.gl.ARRAY_BUFFER, null);
            for(const i in groupIds){
                const id = groupIds[i];
                if (particles.pGroups[id]) particles.pGroups[id].lifetime = lifetime + rOffset * 2;
            }
        }
    };
    /**
   * Remove every group.
   * - useLifetime true: set each group's lifetime to 0 so its particles fade
   *   out; the render loop removes the groups once their lifetime runs out.
   * - otherwise: remove the groups right away and release their particles
   *   (their destination group is reset so they are no longer drawn).
   */ const deleteAllGroups = (useLifetime)=>{
        const groupIds = Object.keys(particles.pGroups).map(Number);
        if (groupIds.length === 0) return;
        if (useLifetime && particles.gl && particles.glDeps) {
            setGroupLifetime(groupIds, 0);
            return;
        }
        if (particles.gl && particles.glDeps) {
            const gl = particles.gl;
            for (const id of groupIds){
                const group = particles.pGroups[id];
                const amountOfParticles = group.endIndx - group.startIndx;
                if (amountOfParticles <= 0) continue;
                //dest z of -1 means "no group"
                const dest = new Float32Array(amountOfParticles * 3);
                for(let i = 2; i < dest.length; i += 3)dest[i] = -1;
                const gsbdp = {
                    gl: gl,
                    deps: particles.glDeps,
                    startIndx: group.startIndx,
                    amountOfParticles: amountOfParticles
                };
                (0, $fc8d352d0f6fe693$export$b43e6018b4251d8)(gsbdp, "dest", dest, 3);
                (0, $fc8d352d0f6fe693$export$b43e6018b4251d8)(gsbdp, "lifetime", new Float32Array(amountOfParticles).fill(-1), 1);
            }
            gl.bindBuffer(gl.ARRAY_BUFFER, null);
        }
        for (const id of groupIds)delete particles.pGroups[id];
        //released particles fade back to their base color
        (0, $f4aa26b1343435f7$export$d11f6074e68ef68e)();
    };
    const addFromPoints = (pointData, gInput)=>{
        if (particles.gl && particles.glDeps && particles.pGroups) {
            const { points: points } = pointData;
            const centerX = (0, $a7283a29703e99ff$export$79681a703695403c)("50%", (particles.glCE?.width ?? particles.glSize.width * particles.dpi) / particles.dpi);
            const centerY = (0, $a7283a29703e99ff$export$79681a703695403c)("50%", (particles.glCE?.height ?? particles.glSize.height * particles.dpi) / particles.dpi);
            const amountOfParticles = gInput?.allocatedParticles ?? 1000;
            const group = gInput.group;
            //find an unassigned group
            group;
            const gl = particles.gl;
            const deps = particles.glDeps;
            const groups = particles.pGroups;
            const range = (0, $fc8d352d0f6fe693$export$7d59a95b08a31ddb)(groups, amountOfParticles, particles.options.particleCount, group, particles.options);
            if (range) {
                const { startIndx: startIndx } = range;
                //iteration amount
                const ia = points.length / amountOfParticles;
                const getRandIa = (indx)=>{
                    const newIdx = Math.floor(Math.random() * ia + indx);
                    return Math.floor(newIdx >= points.length ? indx : newIdx);
                };
                const updatedBuffer = new Float32Array(amountOfParticles * 3);
                //updated color buffer - ubc
                const ucb = new Float32Array(amountOfParticles * 4);
                //update lifetime (in case the previous group owner deleted them and they now have a lifetime of 0)
                const lifetimeBuffer = new Float32Array(amountOfParticles).fill(-1);
                //assign the new buffer data based off of the point data we get from the canvas render.
                const pdr = gInput.prtclDstRng ?? particles.options.prtclDstRng;
                for(let i = 0; i < amountOfParticles; i++){
                    const point = points[getRandIa(Math.floor(i * ia))];
                    const bfi1 = i * 3;
                    const bfi2 = i * 4;
                    const offsetX = Math.random() * pdr * 2 - pdr;
                    const offsetY = Math.random() * pdr * 2 - pdr;
                    updatedBuffer[bfi1] = (point?.pos?.x ?? 0) - centerX + offsetX;
                    updatedBuffer[bfi1 + 1] = (point?.pos?.y ?? 0) - centerY + offsetY;
                    updatedBuffer[bfi1 + 2] = group;
                    ucb[bfi2] = (point?.color?.R ?? 0) / 255;
                    ucb[bfi2 + 1] = (point?.color?.G ?? 0) / 255;
                    ucb[bfi2 + 2] = (point?.color?.B ?? 0) / 255;
                    ucb[bfi2 + 3] = 1;
                }
                const gsbdp = {
                    gl: gl,
                    deps: deps,
                    startIndx: startIndx,
                    amountOfParticles: amountOfParticles
                };
                const hitbox = {
                    offsetX: (pointData.maxX + pointData.minX) / 2 - centerX,
                    offsetY: (pointData.maxY + pointData.minY) / 2 - centerY,
                    width: pointData.maxX - pointData.minX,
                    height: pointData.maxY - pointData.minY
                };
                //update the dest position buffer
                (0, $fc8d352d0f6fe693$export$b43e6018b4251d8)(gsbdp, "dest", updatedBuffer, 3);
                //update the dest color buffer
                (0, $fc8d352d0f6fe693$export$b43e6018b4251d8)(gsbdp, "dest_color", ucb, 4);
                //reset the lifetime on the particles
                (0, $fc8d352d0f6fe693$export$b43e6018b4251d8)(gsbdp, "lifetime", lifetimeBuffer, 1);
                //unbind the buffers
                gl.bindBuffer(gl.ARRAY_BUFFER, null);
                particles.pGroups[group] = {
                    startIndx: startIndx,
                    endIndx: amountOfParticles + startIndx,
                    xPos: gInput.xPos ?? "50%",
                    yPos: gInput.yPos ?? "50%",
                    scaleX: gInput?.scaleX ?? "100%",
                    scaleY: gInput?.scaleY ?? "100%",
                    rot: (gInput?.rot ?? 0) / 180 * 3.14,
                    action: gInput?.action,
                    enabled: gInput?.enabled ?? true,
                    radius: gInput?.radius ?? 6,
                    softness: gInput?.softness,
                    hitbox: hitbox,
                    held: false,
                    dragging: false,
                    clickCallback: gInput?.clickCallback,
                    clickUpCallback: gInput?.clickUpCallback,
                    onDragStart: gInput?.onDragStart,
                    onDragEnd: gInput?.onDragEnd,
                    onDrag: gInput?.onDrag
                };
            }
        }
    };
    particles.addFromPoints = addFromPoints;
    particles.deleteAllGroups = deleteAllGroups;
    particles.setGroupLifetime = setGroupLifetime;
    particles.enableGroups = enableGroups;
    particles.disableGroups = disableGroups;
    particles.groupAction = (action, group)=>{
        if (particles.pGroups[group]) particles.pGroups[group].action = action;
    };
    return true;
};






const $1eaae447be454f5d$export$bcc055cbeafc94cf = (mouse)=>{
    if (new Date().getTime() - mouse.lastRecordedTime.getTime() > 100) mouse = {
        ...mouse,
        dx: 0,
        dy: 0,
        mag: 0,
        magSqr: 0
    };
};
const $1eaae447be454f5d$export$31401a4d76061686 = (mouse)=>{
    if (mouse.leftClick) mouse.leftClick = false;
    if (mouse.leftMouseUp) mouse.leftMouseUp = false;
    if (mouse.rightClick) mouse.rightClick = false;
    if (mouse.rightMouseUp) mouse.rightMouseUp = false;
};


let $bb3bc8d77a84510f$var$m3 = {
    projection: function(width, height) {
        // Note: This matrix flips the Y axis so that 0 is at the top.
        return [
            2 / width,
            0,
            0,
            0,
            -2 / height,
            0,
            -1,
            1,
            1
        ];
    },
    identity: function() {
        return [
            1,
            0,
            0,
            0,
            1,
            0,
            0,
            0,
            1
        ];
    },
    translation: function(tx, ty) {
        return [
            1,
            0,
            0,
            0,
            1,
            0,
            tx,
            ty,
            1
        ];
    },
    rotation: function(angleInRadians) {
        var c = Math.cos(angleInRadians);
        var s = Math.sin(angleInRadians);
        return [
            c,
            -s,
            0,
            s,
            c,
            0,
            0,
            0,
            1
        ];
    },
    scaling: function(sx, sy) {
        return [
            sx,
            0,
            0,
            0,
            sy,
            0,
            0,
            0,
            1
        ];
    },
    multiplyVec3: function(a, b) {
        const a00 = a[0];
        const a01 = a[1];
        const a02 = a[2];
        const a10 = a[3];
        const a11 = a[4];
        const a12 = a[5];
        const a20 = a[6];
        const a21 = a[7];
        const a22 = a[8];
        let u = {
            x: 0,
            y: 0,
            z: 0
        };
        u.x = a00 * b.x + a10 * b.y + a20 * b.z;
        u.y = a01 * b.x + a11 * b.y + a21 * b.z;
        u.z = a02 * b.x + a12 * b.y + a22 * b.z;
        return u;
    },
    multiply: function(a, b) {
        const a00 = a[0];
        const a01 = a[1];
        const a02 = a[2];
        const a10 = a[3];
        const a11 = a[4];
        const a12 = a[5];
        const a20 = a[6];
        const a21 = a[7];
        const a22 = a[8];
        const b00 = b[0];
        const b01 = b[1];
        const b02 = b[2];
        const b10 = b[3];
        const b11 = b[4];
        const b12 = b[5];
        const b20 = b[6];
        const b21 = b[7];
        const b22 = b[8];
        return [
            b00 * a00 + b01 * a10 + b02 * a20,
            b00 * a01 + b01 * a11 + b02 * a21,
            b00 * a02 + b01 * a12 + b02 * a22,
            b10 * a00 + b11 * a10 + b12 * a20,
            b10 * a01 + b11 * a11 + b12 * a21,
            b10 * a02 + b11 * a12 + b12 * a22,
            b20 * a00 + b21 * a10 + b22 * a20,
            b20 * a01 + b21 * a11 + b22 * a21,
            b20 * a02 + b21 * a12 + b22 * a22
        ];
    },
    translate: function(m, tx, ty) {
        return $bb3bc8d77a84510f$var$m3.multiply(m, $bb3bc8d77a84510f$var$m3.translation(tx, ty));
    },
    rotate: function(m, angleInRadians) {
        return $bb3bc8d77a84510f$var$m3.multiply(m, $bb3bc8d77a84510f$var$m3.rotation(angleInRadians));
    },
    scale: function(m, sx, sy) {
        return $bb3bc8d77a84510f$var$m3.multiply(m, $bb3bc8d77a84510f$var$m3.scaling(sx, sy));
    }
};
var $bb3bc8d77a84510f$export$2e2bcd8739ae039 = $bb3bc8d77a84510f$var$m3;


const $ad050ad3226050a5$export$d8a83fc4206582ff = (matrix, key, group, mouse, xPos, yPos)=>{
    const u = (0, $bb3bc8d77a84510f$export$2e2bcd8739ae039).multiplyVec3(matrix, {
        x: mouse.x - xPos,
        y: mouse.y - yPos,
        z: 1
    });
    const boundX = u.x - (group.hitbox?.offsetX + xPos);
    const boundY = u.y - (group.hitbox?.offsetY + yPos);
    if (Math.abs(boundX) < (group.hitbox?.width ?? 0) / 2 && Math.abs(boundY) < (group.hitbox?.height ?? 0) / 2) {
        group.lastMouseEvent = undefined;
        const event = {
            coords: {
                x: boundX,
                y: boundY
            },
            group: {
                ...group
            },
            mouse: structuredClone(mouse),
            groupKey: key
        };
        if (mouse.leftClick) {
            group.held = true;
            group?.clickCallback?.(event);
        } else if (mouse.leftMouseUp) {
            group.held = false;
            group?.clickUpCallback?.(event);
        }
        group.lastMouseEvent = event;
        return true;
    }
    return false;
};


/**
 * Internal runtime state that is not part of the public controller. Everything
 * here is reset by `destroy()`, so `init()` always starts from a clean slate.
 */ const $dded3f9244f2489e$export$874fd8712028ad21 = {
    container: null,
    resizeObserver: null,
    usingWindowResize: false,
    rafId: 0,
    cursorOverClickable: false,
    fps: {
        frames: 0,
        sampleStart: 0,
        samples: 0
    }
};
const $dded3f9244f2489e$export$75792103f5539cc3 = (resetSamples)=>{
    $dded3f9244f2489e$export$874fd8712028ad21.fps.frames = 0;
    $dded3f9244f2489e$export$874fd8712028ad21.fps.sampleStart = 0;
    if (resetSamples) $dded3f9244f2489e$export$874fd8712028ad21.fps.samples = 0;
};




const $84744fd683c40cf5$var$getNewAttribute = (val, groupVal, actionVal, type, mode, range)=>{
    const newVal = (0, $a7283a29703e99ff$export$79681a703695403c)(actionVal, range);
    let newGroupVal = groupVal;
    let returnVal = val;
    if (!mode || mode === "shift") {
        returnVal += newVal;
        if (type === "both" || type === "dest" || type === "bothIndividual") newGroupVal = (0, $a7283a29703e99ff$export$7f975da9ac28e521)(groupVal, actionVal, range);
    } else {
        returnVal = newVal;
        if (type === "both" || type === "dest" || type === "bothIndividual") newGroupVal = actionVal;
    }
    return {
        returnVal: returnVal,
        newGroupVal: newGroupVal
    };
};
const $84744fd683c40cf5$export$405d30a0f40971da = (group, width, height)=>{
    let xPos = (0, $a7283a29703e99ff$export$79681a703695403c)(group.xPos, width);
    let yPos = (0, $a7283a29703e99ff$export$79681a703695403c)(group.yPos, height);
    let rot = group.rot;
    let scaleX = (0, $a7283a29703e99ff$export$79681a703695403c)(group.scaleX, 1);
    let scaleY = (0, $a7283a29703e99ff$export$79681a703695403c)(group.scaleY, 1);
    let radius = group.radius;
    //0 - nothing, 1 - moving pos
    let uniformAction = 0;
    if (group.action) {
        const action = group.action;
        if (action.type === "both" || action.type === "dest" || action.type === "point") {
            const { type: type, mode: mode } = action;
            if (type === "both" || type === "point") uniformAction = 1;
            //any sort of moving translating or that
            if (action?.xPos) {
                const { returnVal: returnVal, newGroupVal: newGroupVal } = $84744fd683c40cf5$var$getNewAttribute(xPos, group.xPos, action.xPos, action.type, action.mode, width);
                group.xPos = newGroupVal;
                xPos = returnVal;
            }
            if (action?.yPos) {
                const { returnVal: returnVal, newGroupVal: newGroupVal } = $84744fd683c40cf5$var$getNewAttribute(yPos, group.yPos, action.yPos, action.type, action.mode, height);
                group.yPos = newGroupVal;
                yPos = returnVal;
            }
            if (action?.rot !== undefined && action?.rot !== null) {
                if (!mode || mode === "shift") rot += action.rot / 180 * 3.14;
                else rot = action.rot / 180 * 3.14;
                if (type === "both" || type === "dest") group.rot = rot;
            }
            if (action?.scaleX) {
                const { returnVal: returnVal, newGroupVal: newGroupVal } = $84744fd683c40cf5$var$getNewAttribute(scaleX, group.scaleX, action.scaleX, action.type, action.mode, 1);
                group.scaleX = newGroupVal;
                scaleX = returnVal;
            }
            if (action?.scaleY) {
                const { returnVal: returnVal, newGroupVal: newGroupVal } = $84744fd683c40cf5$var$getNewAttribute(scaleY, group.scaleY, action.scaleY, action.type, action.mode, 1);
                group.scaleY = newGroupVal;
                scaleY = returnVal;
            }
            if (action?.radius) {
                if (action.mode === "shift" || !action.mode) {
                    radius += action.radius;
                    if (action.type === "both" || action.type === "dest") group.radius = radius;
                } else {
                    radius = action.radius;
                    if (action.type === "both" || action.type === "dest") group.radius = radius;
                }
                if ((action?.xPos || action?.yPos) && (action.type === "both" || action.type === "point")) uniformAction = 2;
                else uniformAction = 3;
            }
        } else if (action.type === "bothIndividual") {
            uniformAction = 1;
            let xPos2 = xPos + 0;
            if (action.pXPos) {
                const { returnVal: returnVal, newGroupVal: newGroupVal } = $84744fd683c40cf5$var$getNewAttribute(xPos, group.xPos, action.pXPos, action.type, action.pMode, width);
                xPos = returnVal;
            }
            if (action.dXPos) {
                const { returnVal: returnVal, newGroupVal: newGroupVal } = $84744fd683c40cf5$var$getNewAttribute(xPos2, group.xPos, action.dXPos, action.type, action.dMode, width);
                group.xPos = newGroupVal;
            }
            let yPos2 = yPos + 0;
            if (action.pYPos) {
                const { returnVal: returnVal, newGroupVal: newGroupVal } = $84744fd683c40cf5$var$getNewAttribute(yPos, group.yPos, action.pYPos, action.type, action.pMode, height);
                yPos = returnVal;
            }
            if (action.dYPos) {
                const { returnVal: returnVal, newGroupVal: newGroupVal } = $84744fd683c40cf5$var$getNewAttribute(yPos2, group.yPos, action.dYPos, action.type, action.dMode, height);
                group.yPos = newGroupVal;
            }
            if (action.dRot !== undefined && action.dRot !== null) {
                let rot2 = rot;
                if (!action.dMode || action.dMode === "shift") rot2 += action.dRot / 180 * 3.14;
                else rot2 = action.dRot / 180 * 3.14;
                group.rot = rot2;
            }
            if (action.pRot !== undefined && action.pRot !== null) {
                if (!action.pMode || action.pMode === "shift") rot += action.pRot / 180 * 3.14;
                else rot = action.pRot / 180 * 3.14;
            }
            let scaleX2 = scaleX + 0;
            if (action.pScaleX) {
                const { returnVal: returnVal, newGroupVal: newGroupVal } = $84744fd683c40cf5$var$getNewAttribute(scaleX, group.scaleX, action.pScaleX, action.type, action.pMode, 1);
                scaleX = returnVal;
            }
            if (action.dScaleX) {
                const { returnVal: returnVal, newGroupVal: newGroupVal } = $84744fd683c40cf5$var$getNewAttribute(scaleX2, group.scaleX, action.dScaleX, action.type, action.dMode, 1);
                group.scaleX = newGroupVal;
            }
            let scaleY2 = scaleY + 0;
            if (action.pScaleY) {
                const { returnVal: returnVal, newGroupVal: newGroupVal } = $84744fd683c40cf5$var$getNewAttribute(scaleY, group.scaleY, action.pScaleY, action.type, action.pMode, 1);
                scaleY = returnVal;
            }
            if (action.dScaleY) {
                const { returnVal: returnVal, newGroupVal: newGroupVal } = $84744fd683c40cf5$var$getNewAttribute(scaleY2, group.scaleY, action.dScaleY, action.type, action.dMode, 1);
                group.scaleY = newGroupVal;
            }
        }
    }
    group.action = undefined;
    return {
        xPos: xPos,
        yPos: yPos,
        rot: rot,
        scaleX: scaleX,
        scaleY: scaleY,
        uniformAction: uniformAction,
        radius: radius
    };
};


const $d7430f7965e36a83$export$bb02d42927c12121 = (gl, deps, groups, width, height, options, mouse)=>{
    const { uniforms: uniforms } = deps;
    const groupKeys = Object.keys(groups);
    let matrices = new Array(options.maxGroups * 9).fill(0);
    const uniformActions = new Array(options.maxGroups).fill(0);
    const groupRads = new Array(options.maxGroups).fill(0);
    //-1 means "use the global softness"
    const groupSoftness = new Array(options.maxGroups).fill(-1);
    let usedParticles = 0;
    let cursorOverClickable = false;
    for(const key in groupKeys){
        if (particles.glDeps !== deps) break;
        const groupIndx = groupKeys[key];
        const group = groups[groupIndx];
        const { xPos: xPos, yPos: yPos, rot: rot, scaleX: scaleX, scaleY: scaleY, uniformAction: uniformAction, radius: radius } = (0, $84744fd683c40cf5$export$405d30a0f40971da)(group, width, height);
        //basic setting of the group position and offset and rotation and scale
        let translationMatrix = (0, $bb3bc8d77a84510f$export$2e2bcd8739ae039).translation(xPos, yPos);
        const rotationMatrix = (0, $bb3bc8d77a84510f$export$2e2bcd8739ae039).rotation(rot);
        const scaleMatrix = (0, $bb3bc8d77a84510f$export$2e2bcd8739ae039).scaling(scaleX, scaleY);
        // Multiply the matrices.
        let matrix = (0, $bb3bc8d77a84510f$export$2e2bcd8739ae039).multiply(translationMatrix, rotationMatrix);
        matrix = (0, $bb3bc8d77a84510f$export$2e2bcd8739ae039).multiply(matrix, scaleMatrix);
        const indx = Number(groupIndx) * 9;
        for(let i = 0; i < 9; i++)matrices[indx + i] = matrix[i];
        uniformActions[Number(groupIndx)] = group.enabled ? uniformAction : -2;
        usedParticles = Math.max(usedParticles, group.endIndx);
        groupRads[Number(groupIndx)] = radius;
        if (typeof group.softness === "number") groupSoftness[Number(groupIndx)] = Math.min(1, Math.max(0, group.softness));
        if (group?.onDrag && group.dragging) group.onDrag({
            ...group.lastMouseEvent,
            mouse: structuredClone(mouse),
            groupKey: key,
            group: {
                ...group
            },
            coords: group?.lastMouseEvent?.coords ?? {
                x: 0,
                y: 0
            }
        });
        //check if the group was clicked on
        if (group?.clickCallback || group?.clickUpCallback || group?.onDragStart || group?.onDragEnd) {
            if (!mouse.leftMouseDown && group.held) {
                group.held = false;
                if (group.dragging && group?.onDragEnd) group.onDragEnd({
                    ...group.lastMouseEvent,
                    mouse: structuredClone(mouse),
                    groupKey: key,
                    group: {
                        ...group
                    },
                    coords: group?.lastMouseEvent?.coords ?? {
                        x: 0,
                        y: 0
                    }
                });
                group.dragging = false;
                group.lastMouseEvent = undefined;
            }
            //check to see if we are now dragging not just holding the group
            if (group.held && group?.lastMouseEvent && group.dragging === false) {
                const disSqrd = (mouse.x - group.lastMouseEvent.mouse.x) ** 2 + (mouse.y - group.lastMouseEvent.mouse.y) ** 2;
                //if the cursor was moved away from the initial click position then lets start dragging
                if (disSqrd > 10) {
                    group.dragging = true;
                    if (group?.onDragStart) group.onDragStart({
                        ...group.lastMouseEvent,
                        groupKey: key,
                        group: {
                            ...group
                        }
                    });
                }
            }
            //do a reverse translation for the mouse cursor
            let translationMatrix2 = (0, $bb3bc8d77a84510f$export$2e2bcd8739ae039).translation(xPos, yPos);
            const rotationMatrix2 = (0, $bb3bc8d77a84510f$export$2e2bcd8739ae039).rotation(-rot);
            const scaleMatrix2 = (0, $bb3bc8d77a84510f$export$2e2bcd8739ae039).scaling(1 / scaleX, 1 / scaleY);
            // Multiply the matrices.
            let matrix2 = (0, $bb3bc8d77a84510f$export$2e2bcd8739ae039).multiply(translationMatrix2, rotationMatrix2);
            matrix2 = (0, $bb3bc8d77a84510f$export$2e2bcd8739ae039).multiply(matrix2, scaleMatrix2);
            if ((0, $ad050ad3226050a5$export$d8a83fc4206582ff)(matrix2, key, group, mouse, xPos, yPos)) cursorOverClickable = true;
        }
        //group lifetime updates
        if (uniformAction >= 4 && uniformAction <= 7) {
            if (uniformAction >= 6) group.lifetime = radius + options.lifetimeOffsetRng * 1.25;
            else group.lifetime = (radius * 10.0 - Math.floor(radius * 10.0)) * 10000000.0 + options.lifetimeOffsetRng * 1.25;
        }
        if (group.lifetime && group?.lifetime > 0) group.lifetime -= 1;
        else if (group.lifetime !== undefined && group.lifetime <= 0) delete groups[groupIndx];
    }
    //a group callback may have called destroy() (or re-init), stop touching gl
    if (particles.glDeps !== deps) return 0;
    //only touch the page cursor when hovering changes, and hand it back to the
    //page's own css (instead of forcing "default") when leaving a group
    if (cursorOverClickable !== (0, $dded3f9244f2489e$export$874fd8712028ad21).cursorOverClickable) {
        (0, $dded3f9244f2489e$export$874fd8712028ad21).cursorOverClickable = cursorOverClickable;
        document.body.style.cursor = cursorOverClickable ? "pointer" : "";
    }
    // gl.uniform1fv(uniforms.u.loc, matrices);
    gl.uniform1fv(uniforms.u_matrices.loc, matrices);
    gl.uniform1iv(uniforms.group_actions.loc, uniformActions);
    gl.uniform1fv(uniforms.group_rads.loc, groupRads);
    gl.uniform1fv(uniforms.group_softness.loc, groupSoftness);
    return Math.max(usedParticles - options.backgroundParticleCount, 0);
};


const $bf6531cc100f87f6$export$2c7c73aa854b0614 = (gl, deps, options, mouse, width, height, groups, dpi)=>{
    const { vaos: vaos, tfbs: tfbs, currentVAO: currentVAO, programs: programs, buffers: buffers, uniforms: uniforms } = deps;
    const curTFB = currentVAO + 1 >= Object.keys(vaos).length ? 0 : currentVAO + 1;
    const vaoSource = deps.vaos[`vao${currentVAO}`].vao;
    const tfbSource = deps.tfbs["tfb" + curTFB].tfb;
    const now = performance.now();
    const deltaTime = now - deps.lastRenderTime;
    deps.lastRenderTime = now;
    // printResults(gl, buffers[curVao].offset_vels, "pos1");
    gl.bindVertexArray(vaoSource);
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, tfbSource);
    // console.log(uniforms.mpc.loc, mouse.x);
    gl.uniform4f(uniforms.mpc.loc, mouse.x, mouse.y, mouse.dx, mouse.dy);
    gl.uniform4f(uniforms.md.loc, mouse.lastX, mouse.lastY, mouse.nDx, mouse.nDy);
    gl.uniform4f(uniforms.md2.loc, mouse.mag, mouse.magSqr, mouse.leftMouseDown ? 1.0 : 0.0, 0.0);
    gl.uniform1f(uniforms.u_time.loc, performance.now());
    gl.uniform1f(uniforms.dpi.loc, dpi);
    const softness = options.particleSoftness ?? 0;
    gl.uniform1f(uniforms.u_softness.loc, softness < 0 ? 0 : softness > 1 ? 1 : softness);
    gl.uniform2f(uniforms.scroll.loc, mouse.scrollDX, mouse.scrollDY / 7);
    const interactionType = options.mouseClickInteractionType === "push" ? 0.0 : options.mouseClickInteractionType === "orbit" ? 1.0 : 2.0;
    const edgeInteractionType = options.edgeInteractionType === "bounce" ? 2.0 : options.edgeInteractionType === "teleport" ? 0.0 : 0.0;
    gl.uniform4f(uniforms.additional_opts.loc, interactionType, edgeInteractionType, 0.0, 0.0);
    // gl.uniform2f(uniforms.scroll.loc, mouse.scrollDX, mouse.scrollDY);
    gl.uniform4f(uniforms.interaction_props.loc, options.mouseInteractionFieldDistance, options.mouseInteractionFieldIntensity, options.mouseClickInteractionFieldDistance, options.mouseClickInteractionFieldIntensity);
    // console.log(width, height);
    gl.uniform2f(uniforms.u_resolution.loc, width, height);
    gl.uniform1f(uniforms.dt.loc, deltaTime / 10);
    const groupPrtcleCnt = (0, $d7430f7965e36a83$export$bb02d42927c12121)(gl, deps, groups, width, height, options, mouse);
    //a group callback may have called destroy() (or re-init) during updateGroups
    if (particles.glDeps !== deps) return;
    gl.beginTransformFeedback(gl.POINTS);
    gl.drawArraysInstanced(gl.POINTS, 0, 1, options.backgroundParticleCount + groupPrtcleCnt);
    gl.endTransformFeedback();
    gl.bindVertexArray(null);
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
    // printResults(gl, buffers[curTFB].offset_vels, "pos");
    deps.currentVAO = currentVAO + 1 >= Object.keys(vaos).length ? 0 : currentVAO + 1;
};



/** auto-degrade only looks at the 1s fps samples in this range after start */ const $22d6767a383fe0d9$var$AUTO_DEGRADE_FIRST_SAMPLE = 3;
const $22d6767a383fe0d9$var$AUTO_DEGRADE_LAST_SAMPLE = 12;
const $22d6767a383fe0d9$export$19cbaff31b61951e = ()=>{
    if ((0, $dded3f9244f2489e$export$874fd8712028ad21).rafId || typeof requestAnimationFrame === "undefined") return;
    (0, $dded3f9244f2489e$export$874fd8712028ad21).rafId = requestAnimationFrame($22d6767a383fe0d9$var$tick);
    particles.animFrameCBNum = (0, $dded3f9244f2489e$export$874fd8712028ad21).rafId;
};
const $22d6767a383fe0d9$export$ec99c0ef4978dccb = ()=>{
    if ((0, $dded3f9244f2489e$export$874fd8712028ad21).rafId && typeof cancelAnimationFrame !== "undefined") cancelAnimationFrame((0, $dded3f9244f2489e$export$874fd8712028ad21).rafId);
    (0, $dded3f9244f2489e$export$874fd8712028ad21).rafId = 0;
    particles.animFrameCBNum = 0;
};
const $22d6767a383fe0d9$var$tick = ()=>{
    (0, $dded3f9244f2489e$export$874fd8712028ad21).rafId = 0;
    $22d6767a383fe0d9$export$f9ef67375ddc185();
};
const $22d6767a383fe0d9$export$42369a38bcfedcf5 = ()=>{
    particles.enabled = true;
    // before init: remember that start was requested, init starts the loop
    if (!particles.ready) return;
    if ((0, $dded3f9244f2489e$export$874fd8712028ad21).rafId) return;
    if (particles.glDeps) particles.glDeps.lastRenderTime = performance.now();
    (0, $dded3f9244f2489e$export$75792103f5539cc3)(true);
    $22d6767a383fe0d9$export$f9ef67375ddc185();
};
const $22d6767a383fe0d9$export$b8807798937ecb34 = ()=>{
    particles.enabled = false;
    $22d6767a383fe0d9$export$ec99c0ef4978dccb();
    (0, $dded3f9244f2489e$export$75792103f5539cc3)(false);
};
const $22d6767a383fe0d9$var$updateFps = ()=>{
    const now = performance.now();
    const fpsState = (0, $dded3f9244f2489e$export$874fd8712028ad21).fps;
    if (!fpsState.sampleStart) {
        fpsState.sampleStart = now;
        fpsState.frames = 0;
        return;
    }
    fpsState.frames++;
    const elapsed = now - fpsState.sampleStart;
    if (elapsed < 1000) return;
    const fps = fpsState.frames * 1000 / elapsed;
    fpsState.frames = 0;
    fpsState.sampleStart = now;
    fpsState.samples++;
    particles.fps = fps;
    const options = particles.options;
    options.onFps?.(fps);
    if (!options.autoDegrade || fpsState.samples < $22d6767a383fe0d9$var$AUTO_DEGRADE_FIRST_SAMPLE || fpsState.samples > $22d6767a383fe0d9$var$AUTO_DEGRADE_LAST_SAMPLE) return;
    const disableFps = options.disableFps ?? (0, $66e1e1235678bf33$export$52eb63233baffca7);
    const degradeFps = options.degradeFps ?? (0, $66e1e1235678bf33$export$514c4e4cfd3a4547);
    if (fps < disableFps) {
        if (particles.dpi > 1) {
            // try the cheapest resolution once before giving up
            (0, $d7134a20e23d11a0$export$140d7860bc6d1e6e)(`fps ${fps.toFixed(1)} < ${disableFps}, dropping dpi to 1`);
            (0, $ad628ca9a9afbe2a$export$e1a1c2e8c85a85a1)(1);
        } else {
            (0, $d7134a20e23d11a0$export$140d7860bc6d1e6e)(`fps ${fps.toFixed(1)} < ${disableFps}, stopping`);
            $22d6767a383fe0d9$export$b8807798937ecb34();
            options.onAutoDisable?.();
        }
    } else if (fps < degradeFps && particles.dpi > 1 && Date.now() - particles.lastDPIUpdate > 1000) {
        const dpi = Math.max(1, particles.dpi - 0.25);
        (0, $d7134a20e23d11a0$export$140d7860bc6d1e6e)(`fps ${fps.toFixed(1)} < ${degradeFps}, lowering dpi to ${dpi}`);
        (0, $ad628ca9a9afbe2a$export$e1a1c2e8c85a85a1)(dpi);
    }
};
const $22d6767a383fe0d9$export$f9ef67375ddc185 = ()=>{
    (0, $1eaae447be454f5d$export$bcc055cbeafc94cf)(particles.mouse);
    //render and update here
    if (particles.gl && particles.glDeps) (0, $bf6531cc100f87f6$export$2c7c73aa854b0614)(particles.gl, particles.glDeps, particles.options, particles.mouse, particles.glCE?.offsetWidth ?? particles.glSize.width, particles.glCE?.offsetHeight ?? particles.glSize.height, particles.pGroups, particles.dpi);
    particles.mouse.scrollDY = 0;
    (0, $1eaae447be454f5d$export$31401a4d76061686)(particles.mouse);
    $22d6767a383fe0d9$var$updateFps();
    if (particles.enabled) $22d6767a383fe0d9$export$19cbaff31b61951e();
};



const $cc24cbbbc91d1555$var$handleResize = ()=>{
    (0, $ad628ca9a9afbe2a$export$3ff55ebb1fcf3dcd)();
};
const $cc24cbbbc91d1555$var$handleWindowVisibility = ()=>{
    if (document.visibilityState === "visible") {
        if (particles.enabled && particles.glDeps) {
            //update the last render time, that way it isn't like 20 seconds since last render and it doesn't move the particles all around the screen trying to compensate
            particles.glDeps.lastRenderTime = performance.now();
            (0, $dded3f9244f2489e$export$75792103f5539cc3)(false);
            (0, $22d6767a383fe0d9$export$19cbaff31b61951e)();
        }
    } else {
        (0, $22d6767a383fe0d9$export$ec99c0ef4978dccb)();
        (0, $dded3f9244f2489e$export$75792103f5539cc3)(false);
    }
};
// The page is being unloaded for real (not put in the back/forward cache), so
// free the GL context. pagehide is used instead of beforeunload because
// beforeunload can be cancelled and blocks the bfcache in some browsers.
const $cc24cbbbc91d1555$var$handlePageHide = (e)=>{
    if (!e.persisted) particles.destroy();
};
const $cc24cbbbc91d1555$export$67fe4b7c347780bf = (container)=>{
    window.addEventListener("visibilitychange", $cc24cbbbc91d1555$var$handleWindowVisibility);
    window.addEventListener("pagehide", $cc24cbbbc91d1555$var$handlePageHide);
    if (typeof ResizeObserver !== "undefined") {
        (0, $dded3f9244f2489e$export$874fd8712028ad21).resizeObserver = new ResizeObserver($cc24cbbbc91d1555$var$handleResize);
        (0, $dded3f9244f2489e$export$874fd8712028ad21).resizeObserver.observe(container);
        (0, $dded3f9244f2489e$export$874fd8712028ad21).usingWindowResize = false;
    } else {
        window.addEventListener("resize", $cc24cbbbc91d1555$var$handleResize);
        (0, $dded3f9244f2489e$export$874fd8712028ad21).usingWindowResize = true;
    }
};
const $cc24cbbbc91d1555$export$8b60ad1407aa78d4 = ()=>{
    if (typeof window === "undefined") return;
    (0, $dded3f9244f2489e$export$874fd8712028ad21).resizeObserver?.disconnect();
    (0, $dded3f9244f2489e$export$874fd8712028ad21).resizeObserver = null;
    window.removeEventListener("resize", $cc24cbbbc91d1555$var$handleResize);
    (0, $dded3f9244f2489e$export$874fd8712028ad21).usingWindowResize = false;
    window.removeEventListener("visibilitychange", $cc24cbbbc91d1555$var$handleWindowVisibility);
    window.removeEventListener("pagehide", $cc24cbbbc91d1555$var$handlePageHide);
};




const $88bff86d8d358884$export$4436b5a83ca0ea9a = (gl, deps)=>{
    if (!gl.isContextLost()) {
        gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);
        gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
        gl.bindVertexArray(null);
        gl.bindBuffer(gl.ARRAY_BUFFER, null);
        gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, null);
        gl.useProgram(null);
    }
    for(const name in deps.tfbs)gl.deleteTransformFeedback(deps.tfbs[name].tfb);
    for(const name in deps.vaos)gl.deleteVertexArray(deps.vaos[name].vao);
    for(const name in deps.buffers)gl.deleteBuffer(deps.buffers[name].buffer);
    for(const name in deps.programs){
        const program = deps.programs[name].program;
        // shaders are flagged for deletion after linking, detaching frees them
        for (const shader of gl.getAttachedShaders(program) ?? []){
            gl.detachShader(program, shader);
            gl.deleteShader(shader);
        }
        gl.deleteProgram(program);
    }
    for (const key of [
        "tfbs",
        "vaos",
        "buffers",
        "programs",
        "data",
        "uniforms"
    ]){
        const obj = deps[key];
        for(const name in obj)delete obj[name];
    }
};


const $3a3990dbd643726f$export$d7038d569a79a421 = (canvas)=>{
    // WebGL2 only: the engine relies on transform feedback, so there is no
    // WebGL1 fallback.
    const gl = canvas.getContext("webgl2");
    if (gl) //this sets up the clip space
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    return gl;
};


const $15e8ca4a30af05be$export$6a8b948c2f92957b = (options)=>{
    return `#version 300 es
  precision mediump float;
  // in vec2 v_texcoord;
  in vec4 v_color;
  // in float v_rad;
  out vec4 outColor;
  
  // float circle(in vec2 st, in float radius) {
  //   vec2 dist = st - vec2(0.5);
  //   return 1.0 - smoothstep(
  //      radius - (radius * 0.01),
  //      radius + (radius * 0.01),
  //      dot(dist, dist) * 4.0);
  // }
  
  // void main() {
  //   if (circle(v_texcoord, v_rad) < 0.5) {
  //     discard;
  //   }
  //   outColor = v_color;
  // }


  // 0 = crisp edge, 1 = fades from the center all the way to the edge
  // (the group's softness, or the global one, picked in the vertex shader)
  in float v_softness;

  void main() {
    // 0 at the center of the point, 1 at its edge
    float d = length(gl_PointCoord - vec2(0.5)) * 2.0;
    float inner = clamp(1.0 - v_softness, 0.0, 0.98);
    float a = 1.0 - smoothstep(inner, 1.0, d);
    // the blend func expects premultiplied alpha
    outColor = vec4(v_color.rgb * v_color.a, v_color.a) * a;
  }
    `;
};


const $99dde75c5cb671d5$var$drag = 0.985;
const $99dde75c5cb671d5$var$destDrag = 0.93;
const $99dde75c5cb671d5$var$destIntensity = 200.1;
const $99dde75c5cb671d5$export$e053446e67b15e98 = (options)=>{
    const lfOff = options.lifetimeOffsetRng + 0.1;
    const maxGroups = options.maxGroups;
    return `#version 300 es
  //setup the input variables
  layout(location=0) in vec2 vert_pos;
  layout(location=1) in vec4 offset_vel; //offset is x,y. Velocity is z,w
  layout(location=2) in vec3 dest; // x,y are position coords, z is a group definition, so -1 is no group. 0 can be a group defined later on... etc
  layout(location=3) in vec4 color;
  layout(location=4) in vec4 dest_color;
  layout(location=5) in float radius; //x is radius, y is lifetime
  layout(location=6) in float lifetime;
  
  //uniforms
  uniform vec2 u_resolution;
  uniform vec4 mpc; //  mousePosChange   - x=mousePos,y=mousePosY, z=mouseDX, w=mouseDY
  uniform vec4 md; //   mouseData        - x=lastMousePos, y=lastMousePosY,z = normalizedX,w = normalizedY
  uniform vec4 md2;//   mouseData2       - x=mouseMag, y = mouseMagSqrd, z=mouseDown
  uniform vec4 additional_opts;//   mouseData2       - x=click_interaction_type, y = edgeInteractionType
  uniform vec2 scroll;
  uniform vec4 interaction_props; // mouse interaction props  - x=interactionDis, y=interactionIntensity
  uniform float u_matrices[${maxGroups * 9}];
  uniform int group_actions[${maxGroups}];
  uniform float group_rads[${maxGroups}];
  uniform float group_softness[${maxGroups}]; // -1 = use u_softness
  uniform float u_softness;
  uniform float u_time;
  uniform float dpi;

  uniform float dt; 

  //transform feedbacks
  out vec4 v_offset_vel;
  out vec4 v_p_color;
  out float v_radius;
  out float v_lifetime;

  //fragment shader outputs
  out vec4 v_color;
  out float v_softness;

  highp float random(vec2 co) {
    highp float a = 12.9898;
    highp float b = 78.233;
    highp float c = 43758.5453;
    highp float dt = dot(co.xy,vec2(a,b));
    highp float sn = mod(dt,3.14);
    return fract(sin(sn) * c);
  }
  
  void main() {


// --------------- MOUSE COLLISION ----------------

    //initialize needed varaibles
    vec2 new_vel = vec2(offset_vel.z,offset_vel.w);
    vec2 new_pos = vec2(offset_vel.x,offset_vel.y);
    float new_rad = radius;
    vec4 new_color = vec4(color);
    float velMag = dot(new_vel,new_vel);
        //initialize closest point by default as the lastMousePos
    vec2 closestPoint = vec2(md.x,md.y);
    vec2 p2pos = vec2(0,0);
    float dis = -1.0;
    float new_lifetime = lifetime;
    //MAKE NOTE OF THIS WHICH CARRIES TO THE COLLISION RESPONSE
    //check if the mouse button is not being clicked
    if(md2.z <= 0.5){
      //check if the magnitude of the mouse velocity is equal to zero, if so lets use a different quicker method to figure out the distance.
      if(md2.x != 0.0){
            //get the vector from the last mouse pos to the current particle position
        vec2 mToP = vec2(offset_vel.x - md.x, offset_vel.y - md.y);

            //take the dot product of the mouse velocity vector and the vector from the last mouse pos to the current particle position
        float projMag = (mpc.z * mToP.x + mpc.w * mToP.y) / md2.x;
            //make sure that the projected point is within the bounds of the mouse vector
        projMag = clamp(projMag,0.0,md2.x);

            //get the new closest point by completing the projection then offseting the vector into the world space.
        closestPoint = vec2(md.z * projMag + md.x,md.w * projMag + md.y);
        p2pos = vec2(closestPoint.x - offset_vel.x, closestPoint.y - offset_vel.y);
        dis = dot(p2pos, p2pos);
      
      }

      // ---------------------- COLLISION RESPONSE ----------------------
      if (dis < interaction_props.x && dis != -1.0) {
        float vDotM = (new_vel.x * mpc.z + new_vel.y * mpc.w) / dis;
        if (dis < 1000.0) dis = 1000.0;
        if (velMag < md2.y || (vDotM < 0.01 && md2.y > 10.0)) {
          float dx = mpc.z - offset_vel.z;
          float dy = mpc.w - offset_vel.w;
          new_vel.x += dx / (dis / interaction_props.y);
          new_vel.y += dy / (dis / interaction_props.y);
        }
      }
    } else if(md2.z == 1.0){
      // vec2 mToP = vec2(offset_vel.x - md.x, offset_vel.y - md.y);
      // dis = dot(mToP, mToP);
      //get the vector from the last mouse pos to the current particle position
      vec2 mToP = vec2(offset_vel.x - md.x, offset_vel.y - md.y);

      //take the dot product of the mouse velocity vector and the vector from the last mouse pos to the current particle position
      float projMag = (mpc.z * mToP.x + mpc.w * mToP.y) / md2.x;
      //make sure that the projected point is within the bounds of the mouse vector
      projMag = clamp(projMag,0.0,md2.x);

      //get the new closest point by completing the projection then offseting the vector into the world space.
      closestPoint = vec2(md.z * projMag + md.x,md.w * projMag + md.y);
      p2pos = vec2(closestPoint.x - offset_vel.x, closestPoint.y - offset_vel.y);
      dis = dot(p2pos, p2pos);

      if (dis < interaction_props.z) {
        if(additional_opts.x == 0.0){
          new_vel.x += mToP.x * (1.0 - dis / interaction_props.z) * interaction_props.w;
          new_vel.y += mToP.y * (1.0 - dis / interaction_props.z) * interaction_props.w;
        } else {
          new_vel.x -= (mToP.x) / max(dis,1.0) * interaction_props.w;
          new_vel.y -= (mToP.y) / max(dis,1.0) * interaction_props.w;
        }
      }
    }
// ---------------------- EDGE DETECTION ----------------------
  if(additional_opts.y == 0.0){
   if(dest.z < 0.0){
      if(offset_vel.x < 0.0 - (radius * 2.0)) {
        new_pos.x = u_resolution.x + radius * 4.0 + new_pos.x;
        float rand = random(vec2(gl_InstanceID,u_time));
        new_pos.y = clamp(rand * u_resolution.y,0.0,u_resolution.y);
      }
      if(offset_vel.x > u_resolution.x + radius * 2.0 ) {
        new_pos.x = new_pos.x - (u_resolution.x + radius * 4.0);
        float rand = random(vec2(gl_InstanceID,u_time));
        new_pos.y = clamp(rand * u_resolution.y,0.0,u_resolution.y);
      }
      if(offset_vel.y > u_resolution.y + radius * 2.0 ) {
        new_pos.y = new_pos.y - (u_resolution.y + radius * 4.0);
        float rand = random(vec2(gl_InstanceID,u_time));
        new_pos.x = clamp(rand * u_resolution.x,0.0,u_resolution.x);
      }
      if(offset_vel.y < 0.0 - (radius * 2.0)) {
        new_pos.y = new_pos.y + (u_resolution.y + radius * 4.0);
        float rand = random(vec2(gl_InstanceID,u_time));
        new_pos.x = clamp(rand * u_resolution.x,0.0,u_resolution.x);
      }
    } 
  } else if(additional_opts.y == 1.0 || additional_opts.y == 2.0){
    if(offset_vel.x < 0.0 + (radius * 2.0)) {
      new_pos.x = 0.0 + radius * 2.0;
      new_vel.x = additional_opts.y == 2.0 ? new_vel.x * -1.0 : 0.0;
    }
    if(offset_vel.y < 0.0 + (radius * 2.0)) {
      new_pos.y = 0.0 + radius * 2.0;
      new_vel.y = additional_opts.y == 2.0 ? new_vel.y * -1.0 : 0.0;;
    }
    if(offset_vel.x > u_resolution.x - radius * 2.0) {
      new_pos.x = u_resolution.x - radius * 2.0;
      new_vel.x = additional_opts.y == 2.0 ? new_vel.x * -1.0 : 0.0;;
    }
    if(offset_vel.y > u_resolution.y - radius * 2.0) {
      new_pos.y = u_resolution.y - radius * 2.0;
      new_vel.y = additional_opts.y == 2.0 ? new_vel.y * -1.0 : 0.0;;
    }
  }

// ---------------------- DRAG ----------------------
    if (velMag > 0.02) {
      new_vel.x *= ${$99dde75c5cb671d5$var$drag};
      new_vel.y *= ${$99dde75c5cb671d5$var$drag};
    }

// ---------------------- PARTICLE DESTINATIONS ----------------------
    //if the particle is assigned a group get its current position to it's new one
    if(dest.z >= 0.0){
      int g_i = int(dest.z);
      int indx = g_i * 9;
      int action = group_actions[g_i];
      float group_rad = group_rads[g_i];
      if(action != -2){
        mat3 u_matrix = mat3(u_matrices[indx],u_matrices[indx + 1],u_matrices[indx + 2], u_matrices[indx + 3], u_matrices[indx + 4], u_matrices[indx + 5], u_matrices[indx + 6], u_matrices[indx + 7], u_matrices[indx + 8]);
        
        vec2 proj_dest = (u_matrix * vec3(dest.x,dest.y, 1)).xy;
        if(action == 0){
          vec2 toDest = vec2(proj_dest.x - offset_vel.x, proj_dest.y - offset_vel.y);
          toDest /= ${$99dde75c5cb671d5$var$destIntensity};
          new_vel.x = (new_vel.x + toDest.x * clamp(dt,0.0,2.0)) * ${$99dde75c5cb671d5$var$destDrag};
          new_vel.y = (new_vel.y + toDest.y * clamp(dt,0.0,2.0)) * ${$99dde75c5cb671d5$var$destDrag};

          vec4 to_color = vec4(dest_color - color) / 10.0;
          new_color = vec4(new_color + to_color);

          float to_rad = (group_rad - new_rad) / 10.0;
          new_rad = new_rad + to_rad;
          
          //moving destination
        }
        else if(action == 1) {
          new_pos.x = proj_dest.x;
          new_pos.y = proj_dest.y;
        }else if(action == 2){
          new_pos.x = proj_dest.x;
          new_pos.y = proj_dest.y;
          new_rad = group_rad;
        } else if(action == 3){
          new_rad = group_rad;
        }
      }
    } else {
      new_pos.y = new_pos.y + scroll.y * radius;
      //particles without a group ease back to their base color
      new_color = new_color + (dest_color - new_color) / 30.0;
    }
// ---------------------- LIFETIME ----------------------
    if(new_lifetime > 0.999){
      new_lifetime = new_lifetime - 1.0;
    } else if(new_lifetime > -0.999){
      new_lifetime = 0.0;
      if(new_rad > 0.0){
        new_rad -= 1.0;
      } else {
        new_rad = 0.0;
      }
    }
    // if(new_lifetime > -0.999 && new_lifetime < 0.99999 && new_rad > -0.999 && new_rad < 0.22222){}
//---------------- CLIP SPACE ----------------
    vec2 zeroToOne = vec2(new_pos.x / u_resolution.x, new_pos.y / u_resolution.y);
    vec2 zeroToTwo = zeroToOne * 2.0;
    vec2 clipSpace = vec2(zeroToTwo.x - 1.0, zeroToTwo.y - 1.0);

// --------------- OUTPUTS ---------------
    gl_Position = vec4(clipSpace*vec2(1,-1), 0, 1) + vec4(vert_pos.x,vert_pos.y,0,0);
    v_color = vec4(new_color.x,new_color.y,new_color.z,new_color.w);
    float softness = u_softness;
    if(dest.z >= 0.0){
      float g_soft = group_softness[int(dest.z)];
      if(g_soft >= 0.0) softness = g_soft;
    }
    v_softness = softness;
    //make sure to not return a negative here or else it breaks on some devices
    gl_PointSize = max(new_rad,0.0) * dpi;

    //Transform feedbacks
    v_offset_vel = vec4(new_pos.x + new_vel.x * dt,new_pos.y + new_vel.y * dt,new_vel.x,new_vel.y);
    v_p_color = vec4(new_color.x,new_color.y,new_color.z,new_color.w);
    v_radius = new_rad;
    v_lifetime = new_lifetime;

  }
    `;
};


const $dac313f5efd752a9$export$ec5db564352962b = (gl, buffers, data, VAO, nameExtension)=>{
    let vertexAttribArray = 0;
    //create buffer function
    const createBuffer = (name, numComponents, drawType, divisor)=>{
        //create and bind the buffer with it's data and attribs
        //TODO make sure we can create the buffer when a vbo is bound.
        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, data[name].data, drawType);
        gl.vertexAttribPointer(vertexAttribArray, numComponents, gl.FLOAT, false, 0, 0);
        gl.enableVertexAttribArray(vertexAttribArray);
        //enable a divisor for instanced geometry
        if (divisor) gl.vertexAttribDivisor(vertexAttribArray, divisor);
        if (buffer) {
            buffers[name + nameExtension] = {
                buffer: buffer,
                numComponents: numComponents,
                attribLoc: vertexAttribArray,
                divisor: divisor,
                drawType: drawType,
                type: "Float32Array",
                associatedProgram: "particles",
                associatedVAO: VAO.name
            };
            //add the buffer into the current vao
            VAO.buffers.push(name + nameExtension);
        }
        vertexAttribArray++;
    };
    //create the buffers
    createBuffer("verts", 2, gl.STATIC_DRAW);
    createBuffer("offset_vels", 4, gl.DYNAMIC_COPY, 1);
    createBuffer("dest", 3, gl.DYNAMIC_COPY, 1);
    createBuffer("color", 4, gl.DYNAMIC_COPY, 1);
    createBuffer("dest_color", 4, gl.DYNAMIC_COPY, 1);
    createBuffer("radius", 1, gl.DYNAMIC_COPY, 1);
    createBuffer("lifetime", 1, gl.DYNAMIC_COPY, 1);
    //unbind the buffers
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
};



const $3adc5cdc6f1b732b$export$719578037a5e3556 = (width, height, options)=>{
    const data = {};
    $3adc5cdc6f1b732b$var$createVertexData(data);
    $3adc5cdc6f1b732b$var$createOffsetVelocities(data, width, height, options.particleCount);
    $3adc5cdc6f1b732b$var$createDestData(data, options.particleCount);
    $3adc5cdc6f1b732b$var$createColorDataWDest(data, options);
    $3adc5cdc6f1b732b$var$createRadiusData(data, options.particleCount);
    $3adc5cdc6f1b732b$var$createLifetimeData(data, options.particleCount);
    return data;
};
const $3adc5cdc6f1b732b$var$createVertexData = (dataObj)=>{
    const verts = new Float32Array([
        0,
        -0.01
    ]);
    //dividing by 2 because that's the kind of vec it is a vec2
    dataObj["verts"] = {
        instances: verts.length / 2,
        data: verts
    };
};
const $3adc5cdc6f1b732b$var$createDestData = (dataObj, instances)=>{
    const dest = new Float32Array(3 * instances);
    for(let i = 0; i < instances * 3; i += 3){
        dest[i] = 0;
        dest[i + 1] = 0;
        dest[i + 2] = -1; //the third index defines what group the particle belongs to
    }
    dataObj.dest = {
        instances: instances,
        data: dest
    };
};
const $3adc5cdc6f1b732b$var$createColorDataWDest = (dataObj, options)=>{
    const instances = options.particleCount;
    //every particle starts at, and rests at, its base color
    const base = (0, $f4aa26b1343435f7$export$a8ca3a1c9c961581)(instances, options);
    (0, $f4aa26b1343435f7$export$6455c5aaf1d731c3).base = base;
    dataObj.color = {
        instances: instances,
        data: new Float32Array(base)
    };
    dataObj.dest_color = {
        instances: instances,
        data: new Float32Array(base)
    };
};
const $3adc5cdc6f1b732b$var$createRadiusData = (data, instances)=>{
    const radius = new Float32Array(instances);
    for(let i = 0; i < instances; i++)radius[i] = i / 4 < 1000 ? Math.random() * 2 + 1 : 0; //radius
    data.radius = {
        instances: instances,
        data: radius
    };
};
const $3adc5cdc6f1b732b$var$createLifetimeData = (data, instances)=>{
    const lifetime = new Float32Array(instances);
    for(let i = 0; i < instances; i++)lifetime[i] = -1; //lifetime
    data.lifetime = {
        instances: instances,
        data: lifetime
    };
};
const $3adc5cdc6f1b732b$var$createOffsetVelocities = (dataObj, width, height, instances)=>{
    //technically we don't need to initialize these arrays... but we will for now
    const offset_vels = new Float32Array(4 * instances);
    for(let i = 0; i < instances * 4; i += 4){
        const option = Math.round(Math.random() * 3);
        offset_vels[i] = Math.random() * width; //x-offset
        offset_vels[i + 1] = Math.random() * height; //y-offset
        offset_vels[i + 2] = Math.random() * 0.2 - 0.1;
        offset_vels[i + 3] = Math.random() * 0.2 - 0.1;
    // offset_vels[i] = 0; //x-offset
    // offset_vels[i + 1] = 0; //y-offset
    // offset_vels[i + 2] = 0;
    // offset_vels[i + 3] = 0;
    // if (option === 0) offset_vels[i] = Math.random() * width;
    // if (option === 1) {
    //   offset_vels[i] = width;
    //   offset_vels[i + 1] = Math.random() * height;
    // }
    // if (option === 2) offset_vels[i + 1] = Math.random() * height;
    // if (option === 3) {
    //   offset_vels[i] = Math.random() * width;
    //   offset_vels[i + 1] = height;
    // }
    }
    dataObj.offset_vels = {
        instances: instances,
        data: offset_vels
    };
};


const $de131427e7eab385$export$327d24a04cd0dc17 = (gl, vShader, fShader, transformVaryings)=>{
    const program = gl.createProgram();
    if (program) {
        gl.attachShader(program, vShader);
        gl.attachShader(program, fShader);
        if (transformVaryings) gl.transformFeedbackVaryings(program, transformVaryings, gl.SEPARATE_ATTRIBS);
        gl.linkProgram(program);
        const success = gl.getProgramParameter(program, gl.LINK_STATUS);
        if (success) return program;
    }
    if (program) console.warn("[particles] program link failed:", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
};


const $dcb3bf2d2892ee26$export$1750aa77609e1fb = (gl, type, source)=>{
    const shader = gl.createShader(type);
    if (shader) {
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        const success = gl.getShaderParameter(shader, gl.COMPILE_STATUS);
        if (success) return shader;
    }
    if (shader) console.warn("[particles] shader compile failed:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
};


const $88cbfcbbe0092e2b$export$6435946297662bf9 = (gl, tfbs, buffers, vao, nameExtension)=>{
    const tfb = gl.createTransformFeedback();
    let tfbPointer = 0;
    const addBufferToTFB = (name)=>{
        gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, tfbPointer, buffers[name].buffer);
        tfbPointer++;
    };
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, tfb);
    addBufferToTFB("offset_vels" + nameExtension);
    addBufferToTFB("color" + nameExtension);
    addBufferToTFB("radius" + nameExtension);
    addBufferToTFB("lifetime" + nameExtension);
    if (tfb) {
        tfbs["tfb" + nameExtension] = {
            tfb: tfb,
            associatedProgram: "particles",
            associatedVAO: vao.name
        };
        vao.tfbs.push("tfb" + nameExtension);
    }
};


const $a311ba6c7cd7715b$export$15b5ce5fc6765dda = (gl, program, options)=>{
    const uniforms = {};
    const addUniform = (name, type, initialData)=>{
        const uniformLoc = gl.getUniformLocation(program, name);
        if (uniformLoc) uniforms[name] = {
            loc: uniformLoc,
            type: type,
            associatedProgram: "particles"
        };
        else console.error(`Could not find uniform location for ${name}`, uniformLoc);
    };
    //--------- find uniform locations ------------
    addUniform("mpc", "4f");
    addUniform("md", "4f");
    addUniform("md2", "4f");
    addUniform("additional_opts", "4f");
    addUniform("scroll", "2f");
    addUniform("interaction_props", "4f");
    addUniform("u_resolution", "2f");
    addUniform("dt", "f");
    addUniform("u_matrices", "1fv");
    addUniform("group_actions", "1iv");
    addUniform("group_rads", "1fv");
    addUniform("group_softness", "1fv");
    addUniform("u_time", "1f");
    addUniform("dpi", "1f");
    addUniform("u_softness", "1f");
    return uniforms;
};


const $a8968bfef4c2ee9c$export$4494167e2ac2e123 = (gl, vaos, name, bind = true)=>{
    const vao = gl.createVertexArray();
    if (vao) vaos[name] = {
        vao: vao,
        associatedProgram: "particles",
        tfbs: [],
        buffers: [],
        name: name
    };
    if (bind) gl.bindVertexArray(vao);
};


const $8c1f25d3c9c75a43$export$7be957360bb71a13 = (gl, options, width, height)=>{
    //initialize the shaders
    const vs = (0, $99dde75c5cb671d5$export$e053446e67b15e98)(options);
    const vShader = (0, $dcb3bf2d2892ee26$export$1750aa77609e1fb)(gl, gl.VERTEX_SHADER, vs);
    const fs = (0, $15e8ca4a30af05be$export$6a8b948c2f92957b)(options);
    const fShader = (0, $dcb3bf2d2892ee26$export$1750aa77609e1fb)(gl, gl.FRAGMENT_SHADER, fs);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    if (vShader && fShader) {
        //initialize the program with the shaders
        const program = (0, $de131427e7eab385$export$327d24a04cd0dc17)(gl, vShader, fShader, [
            "v_offset_vel",
            "v_p_color",
            "v_radius",
            "v_lifetime"
        ]);
        if (program) {
            const vaos = {};
            const buffers = {};
            const tfbs = {};
            const data = (0, $3adc5cdc6f1b732b$export$719578037a5e3556)(width, height, options);
            for(let i = 0; i < 2; i++){
                //create vao
                (0, $a8968bfef4c2ee9c$export$4494167e2ac2e123)(gl, vaos, `vao${i}`);
                (0, $dac313f5efd752a9$export$ec5db564352962b)(gl, buffers, data, vaos[`vao${i}`], `${i}`);
                (0, $88cbfcbbe0092e2b$export$6435946297662bf9)(gl, tfbs, buffers, vaos[`vao${i}`], `${i}`);
                //unbind the vertex array object
                gl.bindVertexArray(null);
            }
            const uniforms = (0, $a311ba6c7cd7715b$export$15b5ce5fc6765dda)(gl, program, options);
            const programs = {
                particles: {
                    program: program
                }
            };
            //test for updating some buffer data
            gl.useProgram(program);
            const deps = {
                programs: programs,
                buffers: buffers,
                vaos: vaos,
                tfbs: tfbs,
                data: data,
                uniforms: uniforms,
                currentVAO: 0,
                lastRenderTime: performance.now()
            };
            return deps;
        }
    }
    //setup failed, free what was created
    if (vShader) gl.deleteShader(vShader);
    if (fShader) gl.deleteShader(fShader);
    return null;
};



const $1a3f64eea7bb2c5b$export$b2ea4c4663464735 = {
    x: 0,
    y: 0,
    lastX: 0,
    lastY: 0,
    dx: 0,
    dy: 0,
    magSqr: 0,
    mag: 0,
    nDx: 0,
    nDy: 0,
    scrollDX: 0,
    scrollDY: 0,
    scrollPosY: 0,
    leftMouseDown: false,
    leftClick: false,
    rightMouseDown: false,
    rightClick: false,
    lastRecordedTime: new Date(),
    tx: 0,
    ty: 0
};


const $e3f8043cccf22f71$export$200c484eadc8a1a7 = (x, y)=>{
    let dx = 0;
    let dy = 0;
    const now = new Date();
    //make sure we aren't recording the user moving the cursor out of the canvas and then to another position on the other side of the canvas making things flip out
    if (now.getTime() - particles.mouse.lastRecordedTime.getTime() < 100) {
        dx = x - particles.mouse.x;
        dy = y - particles.mouse.y;
    }
    const lastX = particles.mouse.x;
    const lastY = particles.mouse.y;
    //get the velocity vector properties
    const magSqr = dx * dx + dy * dy;
    const mag = Math.sqrt(magSqr);
    const nDx = mag === 0 ? mag : dx / mag;
    const nDy = mag === 0 ? mag : dy / mag;
    particles.mouse = {
        ...particles.mouse,
        x: x,
        y: y,
        lastX: lastX,
        lastY: lastY,
        dx: dx,
        dy: dy,
        magSqr: magSqr,
        mag: mag,
        nDx: nDx,
        nDy: nDy,
        lastRecordedTime: now
    };
};
const $e3f8043cccf22f71$var$handleMouseMove = (e)=>{
    if (particles.glCE) {
        let rect = particles.glCE.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        $e3f8043cccf22f71$export$200c484eadc8a1a7(x, y);
    }
};
const $e3f8043cccf22f71$var$handleScrolling = (e)=>{
    particles.mouse.scrollDY = particles.mouse.scrollPosY - window.scrollY;
    particles.mouse.scrollPosY = window.scrollY;
};
const $e3f8043cccf22f71$var$handleMouseUp = (e)=>{
    if (e.button === 0) particles.mouse = {
        ...particles.mouse,
        leftMouseDown: false,
        leftMouseUp: true
    };
    else if (e.button === 2) particles.mouse = {
        ...particles.mouse,
        rightMouseDown: false,
        rightMouseUp: true
    };
};
const $e3f8043cccf22f71$var$handleMouseDown = (e)=>{
    if (e.button === 0) particles.mouse = {
        ...particles.mouse,
        leftMouseDown: true,
        leftClick: true
    };
    else if (e.button === 2) particles.mouse = {
        ...particles.mouse,
        rightMouseDown: true,
        rightClick: true
    };
};
const $e3f8043cccf22f71$var$handleTouchMove = (e)=>{
    e;
    //could do something with multiple touches, like disable scroll if only one tap so the user can interact
    $e3f8043cccf22f71$export$200c484eadc8a1a7(e.touches[0].clientX, e.touches[0].clientY);
};
const $e3f8043cccf22f71$export$6d7c96dafaeef43c = ()=>({
        ...(0, $1a3f64eea7bb2c5b$export$b2ea4c4663464735),
        lastRecordedTime: new Date()
    });
const $e3f8043cccf22f71$export$3f231b944b3a8628 = ()=>{
    particles.mouse = $e3f8043cccf22f71$export$6d7c96dafaeef43c();
    particles.mouse.scrollPosY = window.scrollY;
    window.addEventListener("scroll", $e3f8043cccf22f71$var$handleScrolling);
    document.addEventListener("mousemove", $e3f8043cccf22f71$var$handleMouseMove);
    document.addEventListener("mousedown", $e3f8043cccf22f71$var$handleMouseDown);
    document.addEventListener("mouseup", $e3f8043cccf22f71$var$handleMouseUp);
    document.addEventListener("touchmove", $e3f8043cccf22f71$var$handleTouchMove);
};
const $e3f8043cccf22f71$export$f41068b587f3c406 = ()=>{
    if (typeof document === "undefined") return;
    document.removeEventListener("mousemove", $e3f8043cccf22f71$var$handleMouseMove);
    document.removeEventListener("mousedown", $e3f8043cccf22f71$var$handleMouseDown);
    document.removeEventListener("mouseup", $e3f8043cccf22f71$var$handleMouseUp);
    window.removeEventListener("scroll", $e3f8043cccf22f71$var$handleScrolling);
    document.removeEventListener("touchmove", $e3f8043cccf22f71$var$handleTouchMove);
};




const $6b4cd17f9dd203c8$var$hasDOM = ()=>typeof window !== "undefined" && typeof document !== "undefined";
let $6b4cd17f9dd203c8$var$supportedCache;
const $6b4cd17f9dd203c8$export$48c17662a6902497 = ()=>{
    if (!$6b4cd17f9dd203c8$var$hasDOM()) return false;
    if ($6b4cd17f9dd203c8$var$supportedCache !== undefined) return $6b4cd17f9dd203c8$var$supportedCache;
    let supported = false;
    try {
        const canvas = document.createElement("canvas");
        const gl = canvas.getContext("webgl2");
        if (gl) {
            supported = typeof gl.createTransformFeedback === "function" && typeof gl.createVertexArray === "function";
            // release the throwaway context right away (browsers cap live contexts)
            gl.getExtension("WEBGL_lose_context")?.loseContext();
        }
        canvas.width = 0;
        canvas.height = 0;
    } catch  {
        supported = false;
    }
    // only cache success: a failure can be transient (e.g. too many live contexts)
    if (supported) $6b4cd17f9dd203c8$var$supportedCache = true;
    return supported;
};
const $6b4cd17f9dd203c8$export$d850f7020e130111 = ()=>{
    (0, $22d6767a383fe0d9$export$ec99c0ef4978dccb)();
    particles.enabled = false;
    particles.ready = false;
    particles.glReady = false;
    (0, $e3f8043cccf22f71$export$f41068b587f3c406)();
    (0, $cc24cbbbc91d1555$export$8b60ad1407aa78d4)();
    const gl = particles.gl;
    if (gl) {
        if (particles.glDeps) (0, $88bff86d8d358884$export$4436b5a83ca0ea9a)(gl, particles.glDeps);
        // free the context now instead of waiting for garbage collection
        if (!gl.isContextLost()) gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
    particles.glCE?.remove();
    particles.readerCE?.remove();
    if ((0, $dded3f9244f2489e$export$874fd8712028ad21).cursorOverClickable && typeof document !== "undefined") document.body.style.cursor = "";
    particles.gl = null;
    particles.glDeps = null;
    particles.glCE = null;
    particles.readerCE = null;
    particles.ctx = null;
    particles.readerSize = {
        width: 0,
        height: 0
    };
    particles.pGroups = {};
    particles.mouse = (0, $e3f8043cccf22f71$export$6d7c96dafaeef43c)();
    particles.options = {
        ...(0, $66e1e1235678bf33$export$93ca5d3f8675ae4c)
    };
    particles.fps = 0;
    (0, $f4aa26b1343435f7$export$6455c5aaf1d731c3).base = null;
    (0, $dded3f9244f2489e$export$874fd8712028ad21).container = null;
    (0, $dded3f9244f2489e$export$874fd8712028ad21).cursorOverClickable = false;
    (0, $dded3f9244f2489e$export$75792103f5539cc3)(true);
    (0, $d7134a20e23d11a0$export$140d7860bc6d1e6e)("destroyed");
};
const $6b4cd17f9dd203c8$var$fail = (message)=>{
    (0, $d7134a20e23d11a0$export$c106dd0671a0fc2d)(message);
    $6b4cd17f9dd203c8$export$d850f7020e130111();
    return false;
};
const $6b4cd17f9dd203c8$export$dfb9fdde960d9663 = (particleContainer, iOptions)=>{
    if (!$6b4cd17f9dd203c8$var$hasDOM()) {
        (0, $d7134a20e23d11a0$export$c106dd0671a0fc2d)("init called outside the browser, skipping.");
        return false;
    }
    // re-init: start from a clean slate (keeps a start() requested before init)
    const startRequested = particles.enabled && !particles.ready;
    if (particles.ready || particles.glCE || particles.readerCE) $6b4cd17f9dd203c8$export$d850f7020e130111();
    const pCElem = document.getElementById(particleContainer);
    if (pCElem === null) {
        (0, $d7134a20e23d11a0$export$c106dd0671a0fc2d)(`The particle container element with id: ${particleContainer} was not found.`);
        particles.enabled = false;
        return false;
    }
    if (!$6b4cd17f9dd203c8$export$48c17662a6902497()) {
        (0, $d7134a20e23d11a0$export$c106dd0671a0fc2d)("WebGL2 is not supported in this browser.");
        particles.enabled = false;
        return false;
    }
    particles.options = {
        ...particles.options,
        ...iOptions
    };
    particles.dpi = (0, $ad628ca9a9afbe2a$export$202e8c78cd3591a5)();
    particles.lastDPIUpdate = Date.now();
    (0, $dded3f9244f2489e$export$874fd8712028ad21).container = pCElem;
    //particle renderer. contain:size stops the canvas's own pixel size from
    //feeding back into the container size, so it always fills the container.
    const pCanvas = document.createElement("canvas");
    pCanvas.style.display = "block";
    pCanvas.style.width = "100%";
    pCanvas.style.height = "100%";
    pCanvas.style.contain = "size";
    pCElem.appendChild(pCanvas);
    //hidden canvas used to read text and images into points
    const rCanvas = document.createElement("canvas");
    rCanvas.style.width = "0px";
    rCanvas.style.height = "0px";
    rCanvas.style.display = "block";
    pCElem.appendChild(rCanvas);
    particles.glCE = pCanvas;
    particles.readerCE = rCanvas;
    const gl = (0, $3a3990dbd643726f$export$d7038d569a79a421)(pCanvas);
    if (!gl) return $6b4cd17f9dd203c8$var$fail("A WebGL2 context could not be created for the particle canvas.");
    particles.gl = gl;
    //measure the container, falling back to the window size
    particles.glSize = {
        width: pCanvas.clientWidth || pCElem.clientWidth || window.innerWidth,
        height: pCanvas.clientHeight || pCElem.clientHeight || window.innerHeight
    };
    if (!pCanvas.clientWidth || !pCanvas.clientHeight) (0, $d7134a20e23d11a0$export$c106dd0671a0fc2d)(`The particle container #${particleContainer} has no width or height, the particles will not be visible until it has a size (e.g. height: 100vh).`);
    const cW = Math.max(1, Math.round(particles.glSize.width * particles.dpi));
    const cH = Math.max(1, Math.round(particles.glSize.height * particles.dpi));
    pCanvas.width = cW;
    pCanvas.height = cH;
    gl.viewport(0, 0, cW, cH);
    let deps;
    try {
        deps = (0, $8c1f25d3c9c75a43$export$7be957360bb71a13)(gl, particles.options, cW, cH);
    } catch (e) {
        return $6b4cd17f9dd203c8$var$fail(`WebGL setup failed: ${e}`);
    }
    if (!deps) return $6b4cd17f9dd203c8$var$fail("The WebGL program/buffers could not be created.");
    particles.glDeps = deps;
    particles.glReady = true;
    //initialize the canvas reader
    (0, $2d506a1eb9693f16$export$80c6a6d5389972de)(rCanvas);
    (0, $126fd708e5e23de5$export$98a5a3f45f7b7cf2)();
    (0, $ad628ca9a9afbe2a$export$ae13f218d77f4aa5)();
    (0, $e3f8043cccf22f71$export$3f231b944b3a8628)();
    (0, $cc24cbbbc91d1555$export$67fe4b7c347780bf)(pCElem);
    particles.loop = (0, $22d6767a383fe0d9$export$f9ef67375ddc185);
    (0, $ad628ca9a9afbe2a$export$3ff55ebb1fcf3dcd)();
    particles.ready = true;
    (0, $d7134a20e23d11a0$export$140d7860bc6d1e6e)("initialized", particleContainer);
    if (startRequested) {
        particles.enabled = true;
        deps.lastRenderTime = performance.now();
        (0, $22d6767a383fe0d9$export$19cbaff31b61951e)();
    }
    return true;
};







async function $82c3195d5bfb8829$export$7c2bbd6fc40874b4(url, unique) {
    const uniqueUrl = unique ? `${url}?cacheBuster=${Date.now()}` : url;
    return new Promise((resolve, reject)=>{
        const elem = new Image();
        elem.crossOrigin = "Anonymous";
        elem.onload = ()=>resolve(elem);
        elem.onerror = reject;
        elem.src = uniqueUrl;
        return elem;
    });
}




// Nothing here touches window/document, so importing during SSR is safe. Sizes
// and the dpi are measured in init.
const $8fa633690b3b130a$var$controller = {
    deleteAllGroups: (useGroupLifetime)=>console.error("Particles not initialized"),
    setGroupLifetime: (groupIds, lifetime, offset)=>console.error("Particles not initialized"),
    addFromPoints: (points, gInput)=>console.error("Particles not initialized"),
    enableGroups: (groupIds)=>console.error("Particles not initialized"),
    addInputGroup: (gInput)=>console.error("Particles not initialized"),
    disableGroups: (groupIds)=>console.error("Particles not initialized"),
    groupAction: (action, group)=>console.error("Particles not initialized"),
    init: (0, $6b4cd17f9dd203c8$export$dfb9fdde960d9663),
    start: (0, $22d6767a383fe0d9$export$42369a38bcfedcf5),
    stop: (0, $22d6767a383fe0d9$export$b8807798937ecb34),
    destroy: (0, $6b4cd17f9dd203c8$export$d850f7020e130111),
    isSupported: (0, $6b4cd17f9dd203c8$export$48c17662a6902497),
    setDpi: (0, $ad628ca9a9afbe2a$export$e1a1c2e8c85a85a1),
    setParticleColor: (0, $f4aa26b1343435f7$export$a84195d18e286453),
    loadImageURL: (0, $82c3195d5bfb8829$export$7c2bbd6fc40874b4),
    loop: ()=>console.error("Particles not initialized"),
    animFrameCBNum: 0,
    enabled: false,
    ready: false,
    gl: null,
    glCE: null,
    glDeps: null,
    glReady: false,
    glSize: {
        width: 0,
        height: 0
    },
    readerCE: null,
    ctx: null,
    readerSize: {
        width: 0,
        height: 0
    },
    pGroups: {},
    options: {
        ...(0, $66e1e1235678bf33$export$93ca5d3f8675ae4c)
    },
    mouse: {
        ...(0, $1a3f64eea7bb2c5b$export$b2ea4c4663464735)
    },
    dpi: 1,
    fps: 0,
    lastDPIUpdate: Date.now()
};
// Only create the controller once, even if the script tag build and the
// package are both loaded on the same page. If an older build created it,
// add the methods it is missing.
if (!globalThis.particles) globalThis.particles = $8fa633690b3b130a$var$controller;
else {
    const existing = globalThis.particles;
    for (const [key, value] of Object.entries($8fa633690b3b130a$var$controller))if (!(key in existing)) existing[key] = value;
}
const $8fa633690b3b130a$export$2096b54ada1e6fa4 = globalThis.particles;
var $8fa633690b3b130a$export$2e2bcd8739ae039 = $8fa633690b3b130a$export$2096b54ada1e6fa4;

})();
