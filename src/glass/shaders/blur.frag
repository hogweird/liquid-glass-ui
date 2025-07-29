#version 300 es
precision highp float;

// 9 tap gaussian squeezed into 5 fetches by sampling between texels
uniform sampler2D uTex;
uniform vec2 uDir; // direction * texel size
in vec2 vUv;
out vec4 outColor;

void main() {
  vec4 c = texture(uTex, vUv) * 0.2270270270;
  c += texture(uTex, vUv + uDir * 1.3846153846) * 0.3162162162;
  c += texture(uTex, vUv - uDir * 1.3846153846) * 0.3162162162;
  c += texture(uTex, vUv + uDir * 3.2307692308) * 0.0702702703;
  c += texture(uTex, vUv - uDir * 3.2307692308) * 0.0702702703;
  outColor = c;
}
