export const initalizeGLRenderingContext = (canvas: HTMLCanvasElement) => {
  // WebGL2 only: the engine relies on transform feedback, so there is no
  // WebGL1 fallback.
  const gl = canvas.getContext("webgl2");
  if (gl) {
    //this sets up the clip space
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
  }
  return gl;
};
