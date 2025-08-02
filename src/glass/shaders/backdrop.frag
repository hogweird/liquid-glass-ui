#version 300 es
precision highp float;

uniform sampler2D uBackdrop;
uniform float uDim;
in vec2 vUv;
out vec4 outColor;

void main() {
  outColor = vec4(texture(uBackdrop, vUv).rgb * (1.0 - uDim), 1.0);
}
