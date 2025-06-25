#version 300 es
uniform vec4 uRect; // x, y, w, h in device px, origin bottom-left
uniform vec2 uResolution;
out vec2 vPx;

const vec2 corners[6] = vec2[6](
  vec2(0.0, 0.0), vec2(1.0, 0.0), vec2(0.0, 1.0),
  vec2(0.0, 1.0), vec2(1.0, 0.0), vec2(1.0, 1.0)
);

void main() {
  vec2 px = uRect.xy + corners[gl_VertexID] * uRect.zw;
  vPx = px;
  gl_Position = vec4(px / uResolution * 2.0 - 1.0, 0.0, 1.0);
}
