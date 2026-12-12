import { GLDeps } from "../types/webgl";

/** Free every GL object the engine created. Safe to call on a lost context. */
export const cleanUpGL = (gl: WebGL2RenderingContext, deps: GLDeps) => {
  if (!gl.isContextLost()) {
    gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
    gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, null);
    gl.useProgram(null);
  }
  for (const name in deps.tfbs) gl.deleteTransformFeedback(deps.tfbs[name].tfb);
  for (const name in deps.vaos) gl.deleteVertexArray(deps.vaos[name].vao);
  for (const name in deps.buffers) gl.deleteBuffer(deps.buffers[name].buffer);
  for (const name in deps.programs) {
    const program = deps.programs[name].program;
    // shaders are flagged for deletion after linking, detaching frees them
    for (const shader of gl.getAttachedShaders(program) ?? []) {
      gl.detachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.deleteProgram(program);
  }
  for (const key of ["tfbs", "vaos", "buffers", "programs", "data", "uniforms"] as const) {
    const obj = deps[key] as Record<string, unknown>;
    for (const name in obj) delete obj[name];
  }
};
