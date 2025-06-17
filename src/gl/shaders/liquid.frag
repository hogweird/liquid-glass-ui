#version 300 es
precision highp float;

uniform vec4 uRect;
uniform float uRadius;
in vec2 vPx;
out vec4 outColor;

float sdRoundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 halfSize = uRect.zw * 0.5;
  vec2 p = vPx - (uRect.xy + halfSize);
  float d = sdRoundRect(p, halfSize, uRadius);
  float a = clamp(0.5 - d, 0.0, 1.0);
  vec3 col = vec3(1.0);
  outColor = vec4(col * a * 0.35, a * 0.35);
}
