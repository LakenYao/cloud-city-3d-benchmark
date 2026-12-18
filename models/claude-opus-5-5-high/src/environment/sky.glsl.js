// Sky radiance shared by the dome, the cloud pass, water reflections and aerial perspective.
export const SKY_UNIFORMS = ['uTime', 'uZenith', 'uMid', 'uHorizon', 'uGlow', 'uSunDir', 'uMoonDir', 'uLightDir', 'uLightColor', 'uOvercast', 'uStars', 'uSunDisc', 'uNoise', 'uDrift', 'uCloudLit', 'uCloudAmb', 'uCloudDeep', 'uCoverage', 'uAltitude', 'uEngineGlow', 'uNight', 'uFogDensity'];

export const SKY_GLSL = /* glsl */ `
uniform float uTime, uOvercast, uStars, uCoverage, uAltitude, uEngineGlow, uNight, uFogDensity;
uniform vec3 uZenith, uMid, uHorizon, uGlow, uSunDir, uMoonDir, uLightDir, uLightColor, uSunDisc, uCloudLit, uCloudAmb, uCloudDeep;
uniform vec2 uDrift;
uniform highp sampler3D uNoise;

/* Smooth gradient with Rayleigh-like vertical falloff and a forward-scattering lobe around the sun. */
vec3 skyGradient(vec3 d){
  float h = d.y;
  float hp = max(h, 0.);
  vec3 c = mix(uHorizon, uMid, 1. - exp(-hp * 7.5));
  c = mix(c, uZenith, 1. - exp(-hp * hp * 3.4));
  float mu = clamp(dot(d, uSunDir), -1., 1.), m = max(mu, 0.);
  float low = exp(-hp * 4.2);
  float sunUp = smoothstep(-.22, .02, uSunDir.y);
  c += uGlow * (pow(m, 5.) * .30 * low + pow(m, 28.) * .34 + pow(m, 220.) * .55) * sunUp * (1. - .9 * uOvercast);
  /* The anti-solar sky cools and gains a faint belt of Venus near the horizon. */
  c = mix(c, c * vec3(.90, .93, 1.06), (1. - m) * .5 * low);
  float mm = max(dot(d, uMoonDir), 0.);
  c += vec3(.35, .45, .75) * (pow(mm, 60.) * .16 + pow(mm, 8.) * .03) * uStars * (1. - .8 * uOvercast);
  return c;
}
vec3 skyFogColor(vec3 d){ return skyGradient(normalize(vec3(d.x, max(d.y, .0) * .35 + .012, d.z))); }
`;

export const SKY_DETAIL = /* glsl */ `
float h31(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
vec3 stars(vec3 d){
  vec3 acc = vec3(0.);
  for (int l = 0; l < 2; l++) {
    float sc = l == 0 ? 130. : 260.;
    vec3 p = d * sc, id = floor(p);
    vec3 r = vec3(h31(id), h31(id + 17.), h31(id + 43.));
    if (r.x > (l == 0 ? .955 : .93)) {
      vec3 c = id + .25 + .5 * r.yzx;
      float q = length(p - c);
      float tw = .72 + .28 * sin(uTime * (1.5 + 4. * r.y) + r.z * 50.);
      acc += mix(vec3(.75, .85, 1.), vec3(1., .86, .68), r.z) * smoothstep(.34, .0, q) * pow(r.y, 4.) * (l == 0 ? 3.2 : 1.1) * tw;
    }
  }
  vec3 ax = normalize(vec3(.45, .55, .7));
  float band = exp(-pow(dot(d, ax) * 3.6, 2.));
  float n = texture(uNoise, d * .62 + .2).b, n2 = texture(uNoise, d * 1.9).b;
  acc += band * (vec3(.10, .12, .20) * smoothstep(.35, .75, n) + vec3(.13, .10, .12) * smoothstep(.55, .8, n2) * n) * .75;
  return acc * smoothstep(.0, .22, d.y);
}
vec3 fullSky(vec3 d){
  vec3 c = skyGradient(d);
  float clr = 1. - uOvercast;
  if (uStars > .01) c += stars(d) * uStars * clr * clr;
  /* Sun disc with limb darkening. */
  float s = dot(d, uSunDir), ds = smoothstep(.99988, .99994, s);
  c += uSunDisc * ds * clr * step(-.03, d.y) * 18.;
  /* Moon: shaded sphere with maria. */
  float mm = dot(d, uMoonDir);
  if (mm > .9993 && uStars > .01) {
    vec3 t = normalize(cross(uMoonDir, vec3(0., 1., 0.))), b = cross(t, uMoonDir);
    vec2 q = vec2(dot(d, t), dot(d, b)) / .0345;
    float r2 = dot(q, q);
    if (r2 < 1.) {
      vec3 nrm = vec3(q, sqrt(1. - r2));
      float lit = smoothstep(-.1, .5, dot(nrm, normalize(vec3(-.55, .25, .8))));
      float sea = texture(uNoise, vec3(q * .16 + .4, .3)).b;
      c = mix(c, vec3(1.15, 1.2, 1.3) * mix(.42, 1., smoothstep(.40, .60, sea)) * (lit * 1.5 + .04), smoothstep(1., .95, r2) * clr);
    }
  }
  /* Two decks of high cloud, sheared by wind. */
  if (d.y > .015) {
    vec2 p = d.xz / (d.y + .12);
    float a = texture(uNoise, vec3(p * .055 + uDrift * .00012, .15)).b, e = texture(uNoise, vec3(p.x * .42 + a * .6, p.y * .13 + uDrift.y * .0003, .55)).b;
    float f = smoothstep(.50, .82, a * .62 + e * .5) * smoothstep(.015, .22, d.y);
    float m = max(dot(d, uSunDir), 0.);
    vec3 cc = mix(uCloudAmb, uCloudLit, .72) * 1.05 + uGlow * pow(m, 12.) * .6 * (1. - uOvercast);
    c = mix(c, cc, f * mix(.42, .16, uNight) * (1. - uOvercast * .6));
    float oc = texture(uNoise, vec3(p * .10 + uDrift * .0002, .8)).r;
    c = mix(c, c * mix(.72, 1.18, oc), uOvercast * .75);
  }
  return c;
}
`;

/** Cloud ocean plus scattered towers, as a density field in world space. */
export const CLOUD_GLSL = /* glsl */ `
const float CLOUD_TOP = 34.;
const float CLOUD_BOT = -150.;
float cloudSurface(vec2 xz){
  vec2 w = xz + uDrift;
  float a = textureLod(uNoise, vec3(w * .00115, .13), 0.).b, b = textureLod(uNoise, vec3(w * .0031, .57), 0.).r;
  float r = length(xz);
  float top = -71. + uAltitude * -1. + (a - .5) * 60. + (b - .5) * 22.;
  /* Towers rise far from the island and stay low around it, keeping the silhouette clear. */
  float far = smoothstep(170., 620., r);
  top += far * (smoothstep(.50, .74, a) * 85. + 10.);
  top -= 9. * exp(-r * r / 14000.);
  top += (uCoverage - .42) * 16.;
  return top;
}
float gEmpty; /* safe distance to march when the sample is empty */
float cloudDensity(vec3 p, float lod, bool detail, float slope){
  float top = cloudSurface(p.xz);
  vec3 q = p + vec3(uDrift.x, uTime * .35, uDrift.y);
  float base = textureLod(uNoise, q * vec3(.0078, .0105, .0078), lod).r;
  float d = (top - p.y) / 17. + (base - .60) * 3.1;
  /* Small independent drifting banks between the sea and the island. */
  float bank = textureLod(uNoise, q * vec3(.0034, .009, .0034) + .37, lod).r;
  float ring = smoothstep(105., 210., length(p.xz));
  float lane = exp(-pow((p.y + 14. + uAltitude) / 13., 2.));
  float rl = ring * lane, bd = (bank - mix(.83, .72, uCoverage)) * 6.5 * rl - (1. - rl) * 2.;
  if (max(d, bd) <= 0.) {
    float sea = max(0., p.y - top - 17. * (1.02 - .60) * 3.1) / (slope + .38), dl = max(0., abs(p.y + 14. + uAltitude) - 26.) / max(slope, .04);
    gEmpty = min(sea + 1.5, dl > 0. ? dl + 4. : 5. + max(0., -bd) * 5.);
    return max(d, bd);
  }
  d = max(d, bd);
  if (detail) {
    float e = textureLod(uNoise, q * .041, lod).g * .65 + textureLod(uNoise, q * .11, lod).g * .35;
    d -= (1. - e) * .78 * (1. - smoothstep(.0, 2.2, d) * .75);
  }
  return d;
}
`;
