export const createShader = (
  gl: WebGLRenderingContext,
  type: number,
  source: string
) => {
  const shader = gl.createShader(type);
  if (shader) {
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    const success = gl.getShaderParameter(shader, gl.COMPILE_STATUS);
    if (success) {
      return shader;
    }
  }
  if (shader) console.warn("[particles] shader compile failed:", gl.getShaderInfoLog(shader));
  gl.deleteShader(shader);
  return null;
};
