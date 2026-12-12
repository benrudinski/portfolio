/**
 * The swarm. The JS side (ParticleMorph.snapshot) mirrors the morph math below
 * exactly, so a morph can be re-targeted mid-flight without particles jumping.
 * The shockwave and cursor scatter are pure offsets on top and need no mirroring.
 */
export const swarmVertex = /* glsl */ `
attribute vec3 posB;
attribute vec3 colA;
attribute vec3 colB;
attribute vec4 aRand;

uniform float uT;
uniform float uTime;
uniform float uSize;
uniform float uPixelRatio;
uniform float uPxPerUnit;
uniform float uMotion;
uniform float uAmp;          // world-space size of the mid-flight scatter
uniform vec2 uMouse;
uniform float uRepelR;
uniform float uMouseStrength;
uniform vec2 uShockCenter;
uniform float uShockStart;
uniform float uShockR;
uniform vec2 uOrigin;        // figure box centre, world px

varying vec3 vCol;
varying float vAlpha;
varying float vHeat;

float easeInOutCubic(float x) {
  return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) / 2.0;
}

void main() {
  float delay = aRand.x * 0.4;
  float t = clamp((uT - delay) / 0.6, 0.0, 1.0);
  float e = easeInOutCubic(t);
  vec3 p = mix(position, posB, e);

  float flight = sin(3.14159265 * t);
  vec3 swirl = vec3(
    sin(aRand.y * 6.2831 + uTime * 0.6 + p.y * 0.45),
    cos(aRand.z * 6.2831 + uTime * 0.5 + p.x * 0.35),
    sin(aRand.w * 6.2831 + uTime * 0.7) * 1.6
  );
  p += swirl * flight * (0.6 + aRand.w * 1.6) * uMotion * uAmp;

  // ~1px resting shimmer
  p.xy += (1.0 / uPxPerUnit) * uMotion * vec2(sin(uTime * 1.3 + aRand.y * 40.0), cos(uTime * 1.1 + aRand.z * 40.0));

  // design units → screen px inside the figure box (everything below is in px)
  p.xy = p.xy * uPxPerUnit + uOrigin;

  // Shockwave: blast outward fast, then spring back into place.
  float st = uTime - uShockStart;
  float heat = 0.0;
  if (st > 0.0 && st < 4.0) {
    vec2 d = p.xy - uShockCenter;
    float wave = exp(-dot(d, d) / (uShockR * uShockR));
    float env = (1.0 - exp(-st * 16.0)) * exp(-st * 2.1);
    float ang = (aRand.y - 0.5) * 2.4 * env;
    vec2 dir = normalize(d + (aRand.zw - 0.5) * uShockR * 0.35 + 1e-4);
    dir = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * dir;
    p.xy += dir * env * wave * uShockR * (0.5 + aRand.x * 1.8) * uMotion;
    heat = env * wave;
  }

  // Cursor scatter: particles near a *moving* cursor fly off in their own random
  // directions (not a clean radial push, so no hole/ring), then drift back.
  vec2 d = p.xy - uMouse;
  float near = exp(-dot(d, d) / (uRepelR * uRepelR));
  float force = near * uMouseStrength;
  float ang = aRand.y * 6.2831 + uTime * (aRand.z - 0.5) * 3.0;
  vec2 rnd = vec2(cos(ang), sin(ang));
  vec2 dir = normalize(mix(normalize(d + 1e-5), rnd, 0.7) + 1e-5);
  p.xy += dir * force * uRepelR * (0.4 + aRand.x * 1.4);
  p.z += force * (aRand.w - 0.5) * 2.0;
  heat = max(heat, force * 0.15);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  float zoom = clamp(uPxPerUnit / 40.0, 0.45, 3.2);
  gl_PointSize = uSize * uPixelRatio * zoom * (0.55 + aRand.y * 0.9) * (1.0 + flight * 0.8 + heat * 0.6);

  vCol = mix(colA, colB, e);
  vHeat = heat;
  vAlpha = (0.35 + 0.65 * aRand.z) * (1.0 - flight * 0.35);
}
`;

export const swarmFragment = /* glsl */ `
uniform float uBrightness;

varying vec3 vCol;
varying float vAlpha;
varying float vHeat;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float a = smoothstep(0.5, 0.05, r);
  vec3 col = mix(vCol, vec3(1.0), vHeat * 0.12);
  gl_FragColor = vec4(col * a * vAlpha * uBrightness, 1.0);
}
`;
