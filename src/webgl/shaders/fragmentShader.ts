import { DefaultedWrapperOptions } from "../../types";

export const getFragmentShader = (options: DefaultedWrapperOptions) => {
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
