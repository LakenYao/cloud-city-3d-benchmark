import * as THREE from 'three';
import { SKY_GLSL, CLOUD_GLSL, SKY_UNIFORMS } from '../environment/sky.glsl.js';
import { pickUniforms } from '../environment/Sky.js';

export const LAYER_FX = 1; // soft transparents drawn after clouds are composited
export const LAYER_PICK = 2; // temporary layer for the selection outline
export const LAYER_NOREFLECT = 3; // dense detail skipped by the planar reflection

export const PRESETS = {
  performance: { label: 'Performance', pixelRatio: 1.0, msaa: 0, cloudScale: 0.25, cloudSteps: 40, ao: false, shafts: false, bloom: 4, dof: false, shadow: 1536, shadowEvery: 3, reflect: 0, detail: 0.35, far: 1700 },
  balanced: { label: 'Balanced', pixelRatio: 1.25, msaa: 4, cloudScale: 0.34, cloudSteps: 58, ao: true, shafts: true, bloom: 5, dof: false, shadow: 2048, shadowEvery: 2, reflect: 0.35, detail: 0.7, far: 2600 },
  cinematic: { label: 'Cinematic', pixelRatio: 1.75, msaa: 4, cloudScale: 0.5, cloudSteps: 84, ao: true, shafts: true, bloom: 6, dof: true, shadow: 4096, shadowEvery: 1, reflect: 0.5, detail: 1, far: 3600 },
};

const VERT = 'varying vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';
const DEPTH_GLSL = `
uniform sampler2D tDepth; uniform mat4 uProjInv, uCamWorld; uniform vec2 uNF;
float viewZ(float d){ return uNF.x * uNF.y / ((uNF.y - uNF.x) * d - uNF.y); }
vec3 viewPos(vec2 uv, float d){ vec4 p = uProjInv * vec4(uv * 2. - 1., d * 2. - 1., 1.); return p.xyz / p.w; }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }`;

export class Pipeline {
  constructor(renderer, scene, camera, U) {
    Object.assign(this, { renderer, scene, camera, U });
    this.scale = 1; // adaptive resolution factor
    this.focus = 60;
    this.dofAmount = 1;
    this.selection = [];
    this.selectionAmount = 0;
    this.frame = 0;
    this.quadScene = new THREE.Scene();
    const tri = new THREE.BufferGeometry();
    tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    this.quad = new THREE.Mesh(tri);
    this.quad.frustumCulled = false;
    this.quadScene.add(this.quad);
    this.quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.prevVP = new THREE.Matrix4();
    this.vp = new THREE.Matrix4();
    this.maskMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    this.#materials();
    this.setPreset('cinematic');
  }

  #mat(frag, uniforms, extra = {}) {
    return new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: `varying vec2 vUv;\n${frag}`, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...extra });
  }

  #materials() {
    const U = this.U, cam = { uProjInv: { value: new THREE.Matrix4() }, uCamWorld: { value: new THREE.Matrix4() }, uNF: { value: new THREE.Vector2() }, tDepth: { value: null } };
    this.cam = cam;
    const sky = pickUniforms(U, SKY_UNIFORMS);

    this.mClouds = this.#mat(`
      layout(location = 1) out highp vec4 oDist;
      uniform float uSteps, uFar, uFrame; uniform vec2 uRes;
      ${DEPTH_GLSL} ${SKY_GLSL} ${CLOUD_GLSL}
      float hg(float mu, float g){ float q = 1. + g * g - 2. * g * mu; return (1. - g * g) / (12.566 * q * sqrt(q)); }
      void main(){
        float dz = texture2D(tDepth, vUv).r;
        vec3 vp = viewPos(vUv, dz), ro = cameraPosition, rd = normalize(mat3(uCamWorld) * viewPos(vUv, .5));
        float tMax = dz >= 1. ? uFar : min(uFar, length(vp));
        float ytop = CLOUD_TOP, ybot = CLOUD_BOT, t0 = 0., t1 = tMax;
        if (abs(rd.y) > 1e-4) { float a = (ytop - ro.y) / rd.y, b = (ybot - ro.y) / rd.y; t0 = max(0., min(a, b)); t1 = min(tMax, max(a, b)); }
        else if (ro.y > ytop || ro.y < ybot) t1 = -1.;
        vec4 acc = vec4(0., 0., 0., 1.); float wd = 0., ws = 0., hop = 0.;
        if (t1 > t0) {
          float jit = fract(ign(gl_FragCoord.xy) + uFrame * .61803399);
          float mu = dot(rd, uLightDir);
          float phase = mix(hg(mu, .72), hg(mu, -.18), .45) * 5.2 + .34;
          float t = t0 + jit * max(2.1, t0 * (2.35 / uSteps));
          for (int i = 0; i < 110; i++) {
            if (float(i) >= uSteps || t > t1 || acc.a < .02) break;
            vec3 p = ro + rd * t;
            float lod = clamp(log2(max(t, 1.) / 260.), 0., 3.);
            float dt = max(2.1, t * (2.35 / uSteps));
            float d = cloudDensity(p, lod, t < 1500., abs(rd.y));
            if (d > 0.) {
              /* Entering cloud after a long hop: step back by a random part of it so shells never show. */
              if (hop > dt) { t -= hop * .5 * jit; hop = 0.; continue; }
              float dens = clamp(d, 0., 1.) * .105;
              float od = 0.;
              od += max(0., cloudDensity(p + uLightDir * 5., lod, false, 1.)) * 7.;
              od += max(0., cloudDensity(p + uLightDir * 16., lod + .5, false, 1.)) * 13.;
              od += max(0., cloudDensity(p + uLightDir * 38., lod + 1., false, 1.)) * 24.;
              od = min(od, 90.) * .085;
              /* The island throws a soft shadow onto the cloud sea. */
              float k = (-4. - p.y) / max(uLightDir.y, .05);
              vec2 sp = p.xz + uLightDir.xz * k;
              float isl = k > 0. ? 1. - .62 * smoothstep(82., 38., length(sp)) * exp(-k * .003) : 1.;
              float beer = exp(-od) + .34 * exp(-od * .26) + .12 * exp(-od * .07);
              float powder = 1. - .55 * exp(-d * 2.4);
              float hgt = clamp((p.y + uAltitude + 112.) / 75., 0., 1.);
              vec3 amb = mix(uCloudDeep, uCloudAmb, hgt) * (.62 + .5 * hgt);
              vec3 sun = uCloudLit * beer * phase * powder * isl;
              /* Warm light of the engine room and city on the clouds below. */
              vec3 q = p - vec3(0., -34., 0.); float g = exp(-dot(q, q) / 2600.);
              vec3 glow = vec3(1., .46, .16) * g * (.10 + .75 * uNight) * uEngineGlow;
              vec3 S = amb + sun + glow;
              float fog = 1. - exp(-max(0., t - 260.) * .00062 * mix(1., uFogDensity, .35));
              S = mix(S, skyFogColor(rd) * 1.02, fog);
              float a = 1. - exp(-dens * dt);
              acc.rgb += S * a * acc.a; wd += t * a * acc.a; ws += a * acc.a;
              acc.a *= 1. - a;
              t += dt;
            } else { /* A varied stride keeps empty-space skipping from settling on fixed contours. */ hop = max(dt, gEmpty) * mix(.55, 1., fract(jit + float(i) * .7548777)); t += hop; }
          }
          if (t < t1 && dz >= 1. && rd.y < 0. && t > 900.) { acc.rgb += skyFogColor(rd) * acc.a; wd += t * acc.a; ws += acc.a; acc.a = 0.; }
        }
        /* Below the last step the sea always closes over. */
        if (dz >= 1. && rd.y < -.004) { float f = smoothstep(.0, -.05, rd.y); vec3 c = mix(skyFogColor(rd), uCloudDeep, .35); acc.rgb += c * acc.a * f; acc.a *= 1. - f; }
        gl_FragColor = vec4(acc.rgb, 1. - acc.a);
        oDist = vec4(ws > 0. ? wd / ws : uFar, 0., 0., 1.);
      }`, { ...sky, ...cam, uSteps: { value: 80 }, uFar: { value: 3600 }, uFrame: { value: 0 }, uRes: { value: new THREE.Vector2() } }, { glslVersion: null });

    this.mTemporal = this.#mat(`
      uniform sampler2D tCur, tDist, tHist; uniform mat4 uPrevVP; uniform vec2 uTexel; uniform float uBlend; ${DEPTH_GLSL}
      void main(){
        vec4 c = texture2D(tCur, vUv); float dist = texture2D(tDist, vUv).r;
        vec4 lo = c, hi = c, av = c;
        for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { if (x == 0 && y == 0) continue; vec4 s = texture2D(tCur, vUv + vec2(x, y) * uTexel); lo = min(lo, s); hi = max(hi, s); av += s; }
        av /= 9.;
        vec3 rd = normalize(mat3(uCamWorld) * viewPos(vUv, .5));
        vec4 pp = uPrevVP * vec4(cameraPosition + rd * dist, 1.);
        vec2 puv = pp.xy / pp.w * .5 + .5;
        vec4 h = texture2D(tHist, puv);
        vec4 pad = (hi - lo) * .12; h = clamp(h, lo - pad, hi + pad);
        float ok = pp.w > 0. && all(greaterThan(puv, vec2(0.))) && all(lessThan(puv, vec2(1.))) ? uBlend : 0.;
        gl_FragColor = mix(mix(c, av, .5), h, ok);
      }`, { ...cam, tCur: { value: null }, tDist: { value: null }, tHist: { value: null }, uPrevVP: { value: this.prevVP }, uTexel: { value: new THREE.Vector2() }, uBlend: { value: 0.9 } });

    this.mAO = this.#mat(`
      uniform vec2 uTexel; uniform float uRadius; ${DEPTH_GLSL}
      void main(){
        float d = texture2D(tDepth, vUv).r;
        if (d >= 1.) { gl_FragColor = vec4(1.); return; }
        vec3 p = viewPos(vUv, d);
        vec3 dx1 = viewPos(vUv + vec2(uTexel.x, 0.), texture2D(tDepth, vUv + vec2(uTexel.x, 0.)).r) - p, dx2 = p - viewPos(vUv - vec2(uTexel.x, 0.), texture2D(tDepth, vUv - vec2(uTexel.x, 0.)).r);
        vec3 dy1 = viewPos(vUv + vec2(0., uTexel.y), texture2D(tDepth, vUv + vec2(0., uTexel.y)).r) - p, dy2 = p - viewPos(vUv - vec2(0., uTexel.y), texture2D(tDepth, vUv - vec2(0., uTexel.y)).r);
        vec3 n = normalize(cross(abs(dx1.z) < abs(dx2.z) ? dx1 : dx2, abs(dy1.z) < abs(dy2.z) ? dy1 : dy2));
        float rot = ign(gl_FragCoord.xy) * 6.2832, occ = 0.;
        float R = uRadius * clamp(-p.z / 60., .35, 2.6), sr = R / -p.z;
        for (int i = 0; i < 14; i++) {
          float f = (float(i) + .5) / 14., a = rot + float(i) * 2.39996;
          vec2 o = vec2(cos(a), sin(a) * uTexel.y / uTexel.x) * sqrt(f) * sr;
          vec2 uv = vUv + o * .9; float sd = texture2D(tDepth, uv).r;
          vec3 v = viewPos(uv, sd) - p; float l2 = dot(v, v);
          occ += max(0., dot(v, n) - .012 * -p.z * .1) / (l2 + .06 * R) * (1. - smoothstep(R * R * .5, R * R * 2.2, l2)) * R;
        }
        float ao = 1. - clamp(occ / 14. * 1.35, 0., 1.);
        gl_FragColor = vec4(ao * ao * .35 + ao * .65, -p.z, 0., 1.);
      }`, { ...cam, uTexel: { value: new THREE.Vector2() }, uRadius: { value: 1.7 } });
    this.mAOBlur = this.#mat(`
      uniform sampler2D tAO; uniform vec2 uDir;
      void main(){
        vec2 c = texture2D(tAO, vUv).rg; float s = c.r, w = 1.;
        for (int i = -3; i <= 3; i++) { if (i == 0) continue; vec2 q = texture2D(tAO, vUv + uDir * float(i)).rg; float k = exp(-abs(q.g - c.g) * 14. / max(1., c.g)) * (1. - abs(float(i)) * .2); s += q.r * k; w += k; }
        gl_FragColor = vec4(s / w, c.g, 0., 1.);
      }`, { tAO: { value: null }, uDir: { value: new THREE.Vector2() } });

    this.mShafts = this.#mat(`
      uniform sampler2D tCloud; uniform vec3 uSunScreen; uniform float uAmt; ${DEPTH_GLSL}
      void main(){
        vec2 d = (uSunScreen.xy - vUv) / 28.; vec2 uv = vUv + d * ign(gl_FragCoord.xy); float s = 0., w = 1.;
        for (int i = 0; i < 28; i++) { float o = step(1., texture2D(tDepth, uv).r) * (1. - .92 * texture2D(tCloud, uv).a); float r = length((uv - uSunScreen.xy) * vec2(1.6, 1.)); s += o * w * exp(-r * r * 5.); w *= .955; uv += d; }
        gl_FragColor = vec4(vec3(s / 18.) * uAmt, 1.);
      }`, { ...cam, tCloud: { value: null }, uSunScreen: { value: new THREE.Vector3() }, uAmt: { value: 0 } });

    this.mCombine = this.#mat(`
      uniform sampler2D tColor, tCloud, tAO, tShafts; uniform vec2 uCloudTexel; uniform float uAO, uShafts; uniform vec3 uShaftColor;
      ${DEPTH_GLSL} ${SKY_GLSL}
      vec4 cloudUp(vec2 uv, float z){
        vec2 f = uv / uCloudTexel - .5, b = floor(f), q = f - b; vec4 s = vec4(0.); float w = 0.;
        for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
          vec2 u = (b + vec2(i, j) + .5) * uCloudTexel; float dz = -viewZ(texture2D(tDepth, u).r);
          float k = (i == 0 ? 1. - q.x : q.x) * (j == 0 ? 1. - q.y : q.y) + 1e-3; k /= .004 + abs(dz - z) / max(z, 1.);
          s += texture2D(tCloud, u) * k; w += k;
        }
        return s / w;
      }
      void main(){
        vec3 c = texture2D(tColor, vUv).rgb; float d = texture2D(tDepth, vUv).r, z = -viewZ(d);
        if (d < 1.) {
          vec3 vp = viewPos(vUv, d); float dist = length(vp);
          if (uAO > 0.) c *= mix(1., texture2D(tAO, vUv).r, uAO * (1. - smoothstep(260., 480., dist)));
          vec3 rd = normalize(mat3(uCamWorld) * vp), wp = cameraPosition + rd * dist;
          /* Analytic height fog: denser near the cloud tops, thin above the city. */
          float k = .030, y0 = cameraPosition.y, dy = wp.y - y0, hf = abs(dy) < .01 ? exp(-k * (y0 + 60.)) : (exp(-k * (y0 + 60.)) - exp(-k * (wp.y + 60.))) / (k * dy);
          float f = 1. - exp(-max(0., dist - 20.) * (.00022 * uFogDensity + .00085 * max(hf, 0.) * uFogDensity));
          c = mix(c, skyFogColor(rd), clamp(f, 0., .96));
        }
        vec4 cl = cloudUp(vUv, z);
        c = c * (1. - cl.a) + cl.rgb;
        c += texture2D(tShafts, vUv).r * uShaftColor * uShafts;
        gl_FragColor = vec4(min(c, vec3(60.)), 1.);
      }`, { ...sky, ...cam, tColor: { value: null }, tCloud: { value: null }, tAO: { value: null }, tShafts: { value: null }, uCloudTexel: { value: new THREE.Vector2() }, uAO: { value: 1 }, uShafts: { value: 0 }, uShaftColor: { value: new THREE.Color() } });

    this.mDown = this.#mat(`
      uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uFirst;
      vec3 s(vec2 o){ return min(texture2D(tSrc, vUv + o * uTexel).rgb, vec3(24.)); }
      void main(){
        vec3 c = s(vec2(0.)) * .25 + (s(vec2(-1., -1.)) + s(vec2(1., -1.)) + s(vec2(-1., 1.)) + s(vec2(1., 1.))) * .125 + (s(vec2(-2., 0.)) + s(vec2(2., 0.)) + s(vec2(0., -2.)) + s(vec2(0., 2.))) * .0625;
        if (uFirst > 0.) { float l = max(c.r, max(c.g, c.b)), k = clamp(l - .95, 0., 1.1); k = k * k / 2.2; c *= max(k, l - 1.5) / max(l, 1e-4); }
        gl_FragColor = vec4(max(c, 0.), 1.);
      }`, { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uFirst: { value: 0 } });
    this.mUp = this.#mat(`
      uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uGain;
      void main(){ vec3 c = vec3(0.); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) c += texture2D(tSrc, vUv + vec2(x, y) * uTexel).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = vec4(c / 16. * uGain, 1.); }`,
      { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uGain: { value: 1 } }, { blending: THREE.AdditiveBlending, transparent: true });

    this.mDof = this.#mat(`
      uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uFocus, uMax, uRange; ${DEPTH_GLSL}
      float coc(vec2 uv){ float z = min(-viewZ(texture2D(tDepth, uv).r), 1400.); float c = (z - uFocus) / z; return clamp((abs(c) - uRange) * 1.5, 0., 1.) * (c < 0. ? -1. : .75); }
      void main(){
        float c0 = coc(vUv); vec3 s = texture2D(tSrc, vUv).rgb; float w = 1., rot = ign(gl_FragCoord.xy) * 6.2832;
        for (int i = 0; i < 30; i++) {
          float f = sqrt((float(i) + .5) / 30.), a = float(i) * 2.39996 + rot; vec2 uv = vUv + vec2(cos(a), sin(a)) * f * uMax * uTexel;
          float c = coc(uv), r = c < 0. ? abs(c) : min(abs(c), abs(c0)); float k = smoothstep(f - .18, f + .05, r);
          vec3 q = min(texture2D(tSrc, uv).rgb, vec3(9.)); s += q * k; w += k;
        }
        gl_FragColor = vec4(s / w, 1.);
      }`, { ...cam, tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uFocus: { value: 60 }, uMax: { value: 7 }, uRange: { value: 0.2 } });

    this.mFinal = this.#mat(`
      uniform sampler2D tSrc, tBloom, tMask; uniform float uExposure, uBloomAmt, uSel, uTime, uVignette, uFade; uniform vec2 uTexel; uniform vec3 uFadeColor;
      /* AgX (Sobotka) with a gentle saturation and contrast look. */
      vec3 agx(vec3 v){
        const mat3 M = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104);
        v = M * v; v = clamp(log2(max(v, 1e-10)), -12.47393, 4.026069); v = (v + 12.47393) / 16.5;
        vec3 x2 = v * v, x4 = x2 * x2;
        return 15.5 * x4 * x2 - 40.14 * x4 * v + 31.96 * x4 - 6.868 * x2 * v + .4298 * x2 + .1191 * v - .00232;
      }
      vec3 agxEnd(vec3 v){
        const mat3 M = mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116);
        return pow(max(M * v, 0.), vec3(2.2));
      }
      vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
      void main(){
        vec3 c = texture2D(tSrc, vUv).rgb;
        c += texture2D(tBloom, vUv).rgb * uBloomAmt;
        vec2 q = vUv - .5; c *= 1. - uVignette * smoothstep(.18, .95, dot(q, q) * 2.1);
        c = agx(c * uExposure);
        c = pow(max(c, 0.), vec3(1.26)) * 1.08;
        c = mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, 1.24);
        c = agxEnd(c);
        if (uSel > .001) {
          float m = texture2D(tMask, vUv).r, o = 0.;
          for (int i = 0; i < 16; i++) { float a = float(i) * .3927; o = max(o, texture2D(tMask, vUv + vec2(cos(a), sin(a)) * uTexel * 2.6).r); }
          float e = clamp(o - m, 0., 1.), sw = .75 + .25 * sin((vUv.x + vUv.y) * 22. - uTime * 2.4);
          c = mix(c, vec3(1., .80, .46), e * uSel * sw); c += vec3(1., .7, .35) * m * uSel * .035;
        }
        c = mix(c, uFadeColor, uFade);
        float g = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5;
        gl_FragColor = vec4(toSRGB(c) + g / 190., 1.);
      }`, { tSrc: { value: null }, tBloom: { value: null }, tMask: { value: null }, uExposure: { value: 1 }, uBloomAmt: { value: 0.5 }, uSel: { value: 0 }, uTime: U.uTime, uVignette: { value: 0.42 }, uTexel: { value: new THREE.Vector2() }, uFade: { value: 0 }, uFadeColor: { value: new THREE.Color(0.75, 0.72, 0.72) } });
  }

  setPreset(id) {
    this.presetId = id;
    this.preset = PRESETS[id];
    this.scale = 1;
    this.resize();
  }
  setScale(s) { if (Math.abs(s - this.scale) > 0.01) { this.scale = s; this.resize(); } }

  resize() {
    const { renderer, preset } = this;
    const pr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth, h = window.innerHeight;
    let ratio = Math.min(preset.pixelRatio, pr) * this.scale;
    ratio = Math.min(ratio, Math.sqrt(5.2e6 / Math.max(1, w * h))); // never exceed ~5.2 Mpx internally
    renderer.setPixelRatio(Math.min(pr, 2));
    renderer.setSize(w, h, false);
    const W = Math.max(2, Math.round(w * ratio)), H = Math.max(2, Math.round(h * ratio));
    this.size = new THREE.Vector2(W, H);
    this.#disposeTargets();
    const half = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    const rt = (x, y, o = {}) => new THREE.WebGLRenderTarget(Math.max(1, Math.round(x)), Math.max(1, Math.round(y)), { ...half, ...o });
    const dt = new THREE.DepthTexture(W, H, THREE.UnsignedIntType);
    this.rt = {
      scene: rt(W, H, { depthBuffer: true, samples: preset.msaa, depthTexture: dt }),
      cloud: rt(W * preset.cloudScale, H * preset.cloudScale, { count: 2 }),
      histA: rt(W * preset.cloudScale, H * preset.cloudScale),
      histB: rt(W * preset.cloudScale, H * preset.cloudScale),
      ao: rt(W / 2, H / 2), aoB: rt(W / 2, H / 2),
      shafts: rt(W / 4, H / 4),
      hdr: rt(W, H), hdrB: rt(W, H),
      mask: rt(W / 2, H / 2, { type: THREE.UnsignedByteType, depthBuffer: true }),
      bloom: Array.from({ length: preset.bloom }, (_, i) => rt(W / 2 ** (i + 1), H / 2 ** (i + 1))),
    };
    this.cam.tDepth.value = dt;
    this.historyValid = false;
  }
  #disposeTargets() {
    if (!this.rt) return;
    for (const v of Object.values(this.rt)) for (const t of [v].flat()) { t.depthTexture?.dispose(); t.dispose(); }
  }

  #pass(mat, target, clear = false) {
    this.quad.material = mat;
    this.renderer.setRenderTarget(target);
    if (clear) this.renderer.clear();
    this.renderer.render(this.quadScene, this.quadCam);
  }

  render(dt, { exposure, shaftColor, shaftAmount, fade = 0 }) {
    const { renderer, scene, camera, rt, preset, cam } = this;
    this.frame++;
    camera.updateMatrixWorld();
    cam.uProjInv.value.copy(camera.projectionMatrixInverse);
    cam.uCamWorld.value.copy(camera.matrixWorld);
    cam.uNF.value.set(camera.near, camera.far);
    this.vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);

    // 1. Opaque scene
    camera.layers.set(0);
    camera.layers.enable(LAYER_NOREFLECT);
    renderer.autoClear = true;
    renderer.setRenderTarget(rt.scene);
    renderer.render(scene, camera);
    renderer.autoClear = false;
    renderer.shadowMap.needsUpdate = false;

    const pos = camera.position;
    // The full-screen camera sits at the origin, so pass the real one explicitly.
    this.quadCam.position.copy(pos);
    this.quadCam.updateMatrixWorld();

    // 2. Volumetric clouds with temporal accumulation
    const c = this.mClouds.uniforms;
    c.uSteps.value = preset.cloudSteps; c.uFar.value = preset.far; c.uFrame.value = this.frame % 64;
    this.#pass(this.mClouds, rt.cloud);
    const t = this.mTemporal.uniforms;
    t.tCur.value = rt.cloud.textures[0]; t.tDist.value = rt.cloud.textures[1]; t.tHist.value = rt.histA.texture;
    t.uTexel.value.set(1 / rt.cloud.width, 1 / rt.cloud.height);
    t.uBlend.value = this.historyValid ? Math.exp(-dt * 6.5) : 0;
    this.#pass(this.mTemporal, rt.histB);
    [rt.histA, rt.histB] = [rt.histB, rt.histA];
    this.prevVP.copy(this.vp);
    this.historyValid = true;

    // 3. Ambient occlusion
    if (preset.ao) {
      this.mAO.uniforms.uTexel.value.set(1 / this.size.x, 1 / this.size.y);
      this.#pass(this.mAO, rt.ao);
      const b = this.mAOBlur.uniforms;
      b.tAO.value = rt.ao.texture; b.uDir.value.set(1 / rt.ao.width, 0); this.#pass(this.mAOBlur, rt.aoB);
      b.tAO.value = rt.aoB.texture; b.uDir.value.set(0, 1 / rt.ao.height); this.#pass(this.mAOBlur, rt.ao);
    }
    // 4. Light shafts
    const k = this.mCombine.uniforms;
    let shafts = 0;
    if (preset.shafts && shaftAmount > 0.01) {
      const s = new THREE.Vector3().copy(pos).addScaledVector(this.U.uLightDir.value, 1000).project(camera);
      const fwd = new THREE.Vector3(0, 0, -1).transformDirection(camera.matrixWorld).dot(this.U.uLightDir.value);
      if (fwd > 0.05) {
        shafts = shaftAmount * Math.min(1, fwd * 1.6) * Math.max(0, 1 - Math.max(Math.abs(s.x), Math.abs(s.y)) * 0.42);
        this.mShafts.uniforms.uSunScreen.value.set(s.x * 0.5 + 0.5, s.y * 0.5 + 0.5, 0);
        this.mShafts.uniforms.uAmt.value = 1;
        this.mShafts.uniforms.tCloud.value = rt.histA.texture;
        if (shafts > 0.01) this.#pass(this.mShafts, rt.shafts);
      }
    }
    // 5. Combine
    k.tColor.value = rt.scene.texture; k.tCloud.value = rt.histA.texture; k.tAO.value = rt.ao.texture; k.tShafts.value = rt.shafts.texture;
    k.uCloudTexel.value.set(1 / rt.histA.width, 1 / rt.histA.height);
    k.uAO.value = preset.ao ? 1 : 0; k.uShafts.value = shafts; k.uShaftColor.value.copy(shaftColor);
    this.#pass(this.mCombine, rt.hdr);

    // 6. Soft transparents (mist, waterfalls, smoke, rain) with manual depth tests
    camera.layers.set(LAYER_FX);
    const env = scene.environment, bg = scene.background;
    renderer.setRenderTarget(rt.hdr);
    renderer.render(scene, camera);
    scene.environment = env; scene.background = bg;

    // 7. Selection mask
    if (this.selectionAmount > 0.001 && this.selection.length) {
      for (const o of this.selection) o.traverse((m) => m.layers.enable(LAYER_PICK));
      camera.layers.set(LAYER_PICK);
      scene.overrideMaterial = this.maskMaterial;
      renderer.setRenderTarget(rt.mask);
      renderer.setClearColor(0, 0);
      renderer.clear();
      renderer.render(scene, camera);
      scene.overrideMaterial = null;
      for (const o of this.selection) o.traverse((m) => m.layers.disable(LAYER_PICK));
    }
    camera.layers.set(0);

    // 8. Depth of field
    let src = rt.hdr;
    if (preset.dof && this.dofAmount > 0.01) {
      const d = this.mDof.uniforms;
      d.tSrc.value = rt.hdr.texture; d.uTexel.value.set(1 / this.size.x, 1 / this.size.y); d.uFocus.value = this.focus; d.uMax.value = (this.size.y / 1080) * 6 * this.dofAmount; d.uRange.value = 0.42;
      this.#pass(this.mDof, rt.hdrB);
      src = rt.hdrB;
    }
    // 9. Bloom pyramid
    let prev = src.texture, pw = this.size.x, ph = this.size.y;
    rt.bloom.forEach((b, i) => {
      const d = this.mDown.uniforms;
      d.tSrc.value = prev; d.uTexel.value.set(1 / pw, 1 / ph); d.uFirst.value = i === 0 ? 1 : 0;
      this.#pass(this.mDown, b);
      prev = b.texture; pw = b.width; ph = b.height;
    });
    for (let i = rt.bloom.length - 1; i > 0; i--) {
      const u = this.mUp.uniforms;
      u.tSrc.value = rt.bloom[i].texture; u.uTexel.value.set(1 / rt.bloom[i].width, 1 / rt.bloom[i].height); u.uGain.value = 0.82;
      this.#pass(this.mUp, rt.bloom[i - 1]);
    }
    // 10. Tone map, grade and present
    const f = this.mFinal.uniforms;
    f.tSrc.value = src.texture; f.tBloom.value = rt.bloom[0].texture; f.tMask.value = rt.mask.texture;
    f.uExposure.value = exposure; f.uSel.value = this.selection.length ? this.selectionAmount : 0; f.uTexel.value.set(1 / this.size.x, 1 / this.size.y); f.uFade.value = fade; f.uBloomAmt.value = 0.2;
    this.#pass(this.mFinal, null);
  }
  dispose() { this.#disposeTargets(); this.quad.geometry.dispose(); for (const k of Object.keys(this)) if (this[k]?.isMaterial) this[k].dispose(); }
}
