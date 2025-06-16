#version 300 es
precision highp float;

uniform sampler2D uBackdrop;
in vec2 vUv;
out vec4 outColor;

void main() {
  outColor = texture(uBackdrop, vUv);
}
