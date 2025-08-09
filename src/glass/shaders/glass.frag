#version 300 es
precision highp float;

uniform sampler2D uBackdrop;
uniform sampler2D uBlurred;
uniform vec2 uResolution;
uniform vec4 uRect;
uniform float uRadius;
uniform float uBevel;
uniform float uRefraction;
uniform float uAberration;
uniform float uFrost;
uniform vec2 uPointer;
uniform float uDpr;
uniform float uDim;
uniform float uAlpha;
uniform float uHover;
uniform int uDebug; // 1 = normals, 2 = distance bands
in vec2 vPx;
out vec4 outColor;

float sdRoundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 sdGrad(vec2 p, vec2 b, float r) {
  vec2 e = vec2(0.5, 0.0);
  return normalize(vec2(
    sdRoundRect(p + e.xy, b, r) - sdRoundRect(p - e.xy, b, r),
    sdRoundRect(p + e.yx, b, r) - sdRoundRect(p - e.yx, b, r)
  ) + 1e-6);
}

// red bends less than blue
vec3 sampleSplit(sampler2D tex, vec2 uv, vec2 off) {
  return vec3(
    texture(tex, uv + off * (1.0 - uAberration)).r,
    texture(tex, uv + off).g,
    texture(tex, uv + off * (1.0 + uAberration)).b
  );
}

void main() {
  vec2 halfSize = uRect.zw * 0.5;
  vec2 p = vPx - (uRect.xy + halfSize);
  float radius = min(uRadius, min(halfSize.x, halfSize.y));
  float d = sdRoundRect(p, halfSize, radius);
  float a = clamp(0.5 - d, 0.0, 1.0);

  // bevel wider than the radius puts a seam on the diagonals
  float bevel = min(uBevel, radius);
  float t = clamp(1.0 + d / bevel, 0.0, 1.0);
  // quarter circle profile, slope blows up at the rim so clamp it
  float slope = t / sqrt(max(1.0 - t * t, 0.02));
  vec3 n = normalize(vec3(sdGrad(p, halfSize, radius) * slope, 1.0));

  if (uDebug == 1) {
    outColor = vec4((n * 0.5 + 0.5) * a, a);
    return;
  }
  if (uDebug == 2) {
    float band = 0.5 + 0.5 * cos(d * 0.6 / uDpr);
    outColor = vec4(vec3(band, t, 0.3) * a, a);
    return;
  }

  vec2 uv = vPx / uResolution;
  vec2 off = -n.xy * uRefraction / uResolution;
  vec3 col = mix(sampleSplit(uBackdrop, uv, off), sampleSplit(uBlurred, uv, off), uFrost);
  col = col * 1.04 + 0.04;

  // light hovers a bit above the screen, at the pointer
  vec3 L = normalize(vec3(uPointer - vPx, 220.0 * uDpr));
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(n, H), 0.0), 80.0) * t;
  // hairline at the very edge + a fainter one just inside
  float edge = smoothstep(-1.2 * uDpr, 0.0, d) * 0.45 + smoothstep(-4.0 * uDpr, -2.0 * uDpr, d) * 0.08;
  col += (spec * 0.9 + edge) * (1.0 + 0.8 * uHover) + 0.025 * uHover;
  col *= 1.0 - uDim;

  outColor = vec4(col * a, a) * uAlpha;
}
