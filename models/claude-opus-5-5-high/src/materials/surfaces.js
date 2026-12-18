// GLSL for procedural surfaces. Each `kind` edits: col (albedo), rough, metal, h (bump height, world units), emit.

export const SURFACE_HEAD = /* glsl */ `
uniform float uTime, uSnow, uWet, uNight, uLate, uLeafTurn;
uniform vec3 uLightDir, uLightColor;
uniform sampler2D uLampMap;
uniform highp sampler3D uNoise;
varying vec3 vWPos; varying vec3 vOPos; varying vec3 vWN; varying vec2 vMUv; varying vec2 vData;
float nB(vec3 p){ return texture(uNoise, p).b; }
float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
/* Running-bond masonry. x: joint mask (0 in mortar), y: per-unit random, z: visibility fade with distance */
vec3 masonry(vec2 uv, vec2 size, float joint){
  float row = floor(uv.y / size.y);
  vec2 q = vec2(uv.x / size.x + mod(row, 2.) * .5 + hash12(vec2(row, 3.)) * .22, uv.y / size.y);
  vec2 id = floor(q), f = fract(q), d = min(f, 1. - f) * size;
  float fw = max(fwidth(uv.x), fwidth(uv.y));
  float fade = 1. - smoothstep(size.y * .18, size.y * .7, fw);
  float e = smoothstep(joint * .3, joint + fw, min(d.x, d.y));
  return vec3(mix(.88, e, fade), mix(.5, hash12(id + 7.1), fade), fade);
}
vec3 bumpNormal(vec3 N, float h){
  vec3 dpdx = dFdx(vViewPosition), dpdy = dFdy(vViewPosition);
  float dhx = dFdx(h), dhy = dFdy(h);
  vec3 r1 = cross(dpdy, N), r2 = cross(N, dpdx);
  float det = dot(dpdx, r1);
  vec3 g = sign(det) * (dhx * r1 + dhy * r2);
  return normalize(abs(det) * N - clamp(g, -abs(det) * 1.4, abs(det) * 1.4));
}
/* Sedimentary rock: warped bedding, iron staining and fractures. */
void rockSurface(vec3 p, vec3 wn, inout vec3 col, inout float rough, inout float h){
  float warp = nB(p * .012) * 7. + nB(p * .05) * 1.5;
  float y = p.y + warp;
  float band = nB(vec3(.2, y * .055, .7)), fine = nB(vec3(p.x * .02, y * .42, p.z * .02));
  vec3 a = vec3(.36, .31, .27), b = vec3(.60, .50, .40), c = vec3(.46, .30, .22), d = vec3(.28, .29, .31);
  vec3 r = mix(a, b, smoothstep(.35, .62, band));
  r = mix(r, c, smoothstep(.56, .7, nB(vec3(.6, y * .031, .1))) * .7);
  r = mix(r, d, smoothstep(.58, .7, nB(vec3(.1, y * .083, .4))) * .55);
  /* Thin dark partings between beds, vertical weathering flutes and grain. */
  float part = abs(fract(y * .31 + band) - .5) * 2., flute = nB(p * vec3(.21, .022, .21)), g0 = nB(p * .62), g1 = nB(p * 1.9 + .4);
  r *= .70 + .55 * fine;
  r *= mix(.60, 1., smoothstep(.0, .16, part));
  r *= mix(.66, 1.08, smoothstep(.30, .58, flute));
  r *= (.78 + .44 * g0) * (.88 + .24 * g1);
  r = mix(r, r * vec3(.84, .84, .82), smoothstep(.1, -.7, wn.y) * .5);
  col *= r * 1.12;
  rough = .88;
  /* Relief finer than a few pixels is left to the albedo: screen-space derivatives would turn it into blocks. */
  float px = max(length(dFdx(p)), length(dFdy(p)));
  h = (fine - .5) * .16 * (1. - smoothstep(.04, .16, px)) + (smoothstep(.0, .16, part) - 1.) * .10 * (1. - smoothstep(.05, .22, px)) + (flute - .5) * .30 * (1. - smoothstep(.08, .36, px)) + (g0 - .5) * .10 * (1. - smoothstep(.025, .10, px)) + (g1 - .5) * .03 * (1. - smoothstep(.008, .035, px));
}
`;

export const SURFACES = {
  plain: `rough = rough;`,
  brass: `
    float st = nB(vec3(vMUv.x * .22, vMUv.y * 5.5, .31)), t = smoothstep(.5, .72, nB(vOPos * .21));
    rough = mix(.20, .40, st) + t * .16; metal = 1.;
    col *= mix(vec3(1.), vec3(.60, .46, .32), t * .55) * (.86 + .28 * st);
    h = st * .006;`,
  copper: `
    float t = smoothstep(.55, .78, nB(vOPos * .17)), g = nB(vOPos * .9);
    rough = .13 + .12 * g + t * .2; metal = 1.;
    col *= mix(vec3(1.), vec3(.55, .36, .34), t * .6); h = g * .004;`,
  bronze: `
    float g = smoothstep(.47, .66, nB(vOPos * .19) + .12 * nB(vOPos * 1.3) - .05);
    float drip = smoothstep(.5, .7, nB(vec3(vMUv.x * .6, vMUv.y * .05, .6)));
    g = clamp(g * .75 + drip * .25, 0., 1.);
    col = mix(col, vec3(.20, .40, .34) * (.7 + .6 * nB(vOPos * .8)), g * .72);
    rough = mix(.36, .78, g); metal = mix(1., .12, g); h = nB(vOPos * .7) * .02;`,
  verdigris: `
    float s = nB(vec3(vMUv.x * .7, vMUv.y * .06, .2)), n = nB(vOPos * .16);
    col *= mix(vec3(.72, .82, .80), vec3(1.18, 1.12, 1.08), s) * (.78 + .44 * n);
    col = mix(col, vec3(.22, .13, .09), smoothstep(.64, .76, s * .6 + n * .5) * .55);
    rough = .52 + .25 * s; metal = .22; h = s * .012;`,
  paint: `
    float n = nB(vOPos * .9), c = smoothstep(.69, .73, n + .05 * nB(vOPos * 4.));
    col *= .9 + .2 * nB(vOPos * .3);
    col = mix(col, vec3(.19, .10, .065), c); rough = mix(.38 + .1 * n, .85, c); metal = mix(.08, .35, c); h = -c * .012;`,
  iron: `
    float n = nB(vOPos * .8), r = smoothstep(.6, .75, nB(vOPos * .24));
    col *= .75 + .5 * n; col = mix(col, vec3(.17, .085, .05), r * .5);
    rough = .42 + .3 * n + r * .2; metal = .86 - r * .5; h = n * .018;`,
  wood: `
    float w = nB(vec3(vMUv.x * .5, vMUv.y * .02, .4)) * 3., g = nB(vec3(vMUv.x * 2.6 + w * .15, vMUv.y * .09, .1));
    float ring = .5 + .5 * sin((vMUv.x * 9. + w * 8.) * 2.2);
    float pl = abs(fract(vMUv.x / .34) - .5) * .34, fade = 1. - smoothstep(.05, .25, fwidth(vMUv.x));
    float seam = mix(1., smoothstep(0., .022, .17 - pl), fade * vData.y);
    col *= (.60 + .55 * g) * (.88 + .16 * ring * fade) * (.45 + .55 * seam);
    rough = .62 + .25 * g; metal = 0.; h = g * .02 + seam * .012;`,
  stone: `
    vec3 m = masonry(vMUv, vec2(1.02, .46), .028);
    float n = nB(vOPos * .55), big = nB(vOPos * .06);
    col *= mix(.62, 1., m.x) * (.80 + .34 * m.y) * (.78 + .44 * n) * (.86 + .28 * big);
    col = mix(col, vec3(.16, .19, .12), smoothstep(.58, .74, big + (n - .5) * .4) * .35);
    rough = .86; metal = 0.; h = m.x * .035 * m.z + n * .03;`,
  brick: `
    vec3 m = masonry(vMUv, vec2(.36, .13), .014);
    float n = nB(vOPos * .7);
    col *= mix(vec3(1.25, 1.2, 1.15), vec3(.72 + .5 * m.y), m.x) * (.75 + .5 * n);
    rough = .88; metal = 0.; h = m.x * .016 * m.z;`,
  plaster: `
    float n = nB(vOPos * .42), f = nB(vOPos * 2.4), streak = nB(vec3(vMUv.x * .55, vMUv.y * .045, .83));
    col *= (.86 + .22 * n) * mix(.80, 1.04, smoothstep(.3, .6, streak));
    float bare = smoothstep(.70, .74, nB(vOPos * .16) + (f - .5) * .18);
    vec3 m = masonry(vMUv, vec2(.36, .13), .014);
    col = mix(col, vec3(.40, .22, .16) * (.7 + .5 * m.y) * mix(1.3, 1., m.x), bare);
    rough = .9; metal = 0.; h = f * .012 - bare * .03;`,
  tile: `
    float n = nB(vOPos * .5 + vWPos * .11), l = smoothstep(.60, .72, nB(vWPos * .13));
    col *= .72 + .56 * n; col = mix(col, vec3(.25, .27, .17), l * .42);
    rough = mix(.34, .8, l) + .12 * n; metal = 0.; h = n * .01;`,
  fabric: `
    vec2 w = sin(vMUv * 95.); float fade = 1. - smoothstep(.01, .04, fwidth(vMUv.x));
    float fold = nB(vOPos * .25);
    col *= (.84 + .3 * fold) * (1. + .08 * w.x * w.y * fade); rough = .93; metal = 0.; h = w.x * w.y * .002 * fade + fold * .05;`,
  bark: `
    float g = nB(vec3(vOPos.x * 2.2, vOPos.y * .35, vOPos.z * 2.2)); col *= .55 + .9 * g; rough = .95; h = g * .05;`,
  leaf: `
    float n = nB(vWPos * .045), v = nB(vWPos * .31);
    vec3 turn = mix(vec3(1.), vec3(1.5, .82, .42), smoothstep(.52, .66, n) * uLeafTurn);
    col *= turn * (.74 + .52 * v); rough = .74; metal = 0.;
    float back = pow(clamp(dot(normalize(vWPos - cameraPosition), uLightDir), 0., 1.), 3.);
    emit += col * uLightColor * back * .10;`,
  rock: `rockSurface(vOPos, wn, col, rough, h); metal = 0.;
    float moss = smoothstep(.25, .75, wn.y) * smoothstep(.42, .58, nB(vOPos * .07)) * smoothstep(-9., 0., vOPos.y);
    col = mix(col, vec3(.15, .23, .08) * (.7 + .7 * nB(vOPos * .9)), moss * .85);`,
  window: `
    /* vData.x is a per-window random that decides when the lamp behind it is lit. */
    float on = smoothstep(vData.x * .75, vData.x * .75 + .14, uNight) * step(uLate * .82, fract(vData.x * 7.31));
    float flick = .93 + .07 * sin(uTime * (1.3 + vData.x * 2.) + vData.x * 40.);
    float grad = .62 + .5 * nB(vec3(vMUv * .5, vData.x));
    vec3 lamp = mix(vec3(1., .56, .20), vec3(1., .74, .40), fract(vData.x * 3.7));
    col = mix(vec3(.045, .07, .085), vec3(.05), on); rough = .09; metal = 0.;
    emit += lamp * on * flick * grad * 2.3;`,
  lamp: `
    float on = smoothstep(vData.x * .5, vData.x * .5 + .2, uNight);
    emit += col * (on * 7.5 + .02); col *= .5; rough = .25; metal = 0.;`,
  glow: `emit += col * 2.6; col *= .2; rough = .4; metal = 0.;`,
};

/** Shared epilogue: weather layers and street-lamp light field, then bump. */
export const SURFACE_TAIL = /* glsl */ `
  float above = smoothstep(-7., -2., vWPos.y);
  float sn = nB(vWPos * .11), snowAmt = uSnow * above * smoothstep(.62, .90, wn.y + (sn - .5) * .55 + (uSnow - 1.) * .35);
  #ifndef NO_WEATHER
    float up = smoothstep(.2, .9, wn.y), wet = uWet * above;
    col *= 1. - wet * (.18 + .24 * up);
    rough = mix(rough, max(.06, rough * .42), wet * (.35 + .55 * up));
    col = mix(col, vec3(.84, .89, .97), snowAmt); rough = mix(rough, .78, snowAmt); metal *= 1. - snowAmt; h = mix(h, sn * .05, snowAmt);
  #endif
  #ifndef NO_LAMPS
    vec2 luv = vWPos.xz / 150. + .5;
    vec4 lm = texture2D(uLampMap, luv);
    float dy = vWPos.y - lm.g * 64.;
    /* Lamps cannot reach the top of a roof above them. */
    float pool = lm.r * exp(-dy * dy * (dy > 0. ? .09 : .4)) * uNight * step(-6., vWPos.y) * (1. - .85 * smoothstep(.15, .7, wn.y) * smoothstep(-.6, .6, dy));
    emit += col * vec3(1., .60, .27) * pool * (1.1 - .45 * metal) * 1.5;
  #endif
`;
