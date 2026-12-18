import * as THREE from 'three';
import { SURFACE_HEAD, SURFACES, SURFACE_TAIL } from './surfaces.js';

/** Uniform values shared by reference between every material and effect. */
export function createSharedUniforms(noise) {
  const v = (value) => ({ value });
  return {
    uTime: v(0), uSnow: v(0), uWet: v(0), uNight: v(0), uLate: v(0), uLeafTurn: v(0.55),
    uWind: v(new THREE.Vector3(1, 0, 0.3)), // world-space direction * strength
    uLampMap: v(null), uNoise: v(noise),
    uSunDir: v(new THREE.Vector3(0, 1, 0)), uMoonDir: v(new THREE.Vector3(0, -1, 0)),
    uLightDir: v(new THREE.Vector3(0, 1, 0)), uLightColor: v(new THREE.Color()),
    uZenith: v(new THREE.Color()), uMid: v(new THREE.Color()), uHorizon: v(new THREE.Color()), uGlow: v(new THREE.Color()),
    uCloudLit: v(new THREE.Color()), uCloudAmb: v(new THREE.Color()), uCloudDeep: v(new THREE.Color()),
    uOvercast: v(0), uStars: v(0), uSunDisc: v(new THREE.Color()), uFogDensity: v(1), uAltitude: v(0), uDrift: v(new THREE.Vector2()),
    uEngineGlow: v(1), uCoverage: v(0.5),
  };
}

export const WIND_GLSL = /* glsl */ `
uniform vec3 uWind;
vec3 swayWind(vec3 wp, float amt, float seed){
  float s = length(uWind);
  float gust = .6 + .4 * sin(uTime * .7 + wp.x * .05 + wp.z * .04) + .35 * sin(uTime * 1.9 + wp.x * .13 + seed * 6.);
  float flut = sin(uTime * (3.1 + seed) + seed * 40. + wp.x * .8 + wp.y * .5) * .22;
  return uWind * amt * (gust * .55 + flut * (.4 + s * .5));
}`;

/**
 * Creates a PBR material whose albedo, roughness, metalness and normal are computed
 * procedurally per pixel. `kind` selects a surface from surfaces.js.
 */
export function surface(U, kind, params = {}, { vertexHead = '', vertexBody = '', fragmentHead = '', fragment = '', defines = {}, uniforms = {}, physical = false, sway = 0, grain = false, noShadow = false } = {}) {
  const mat = new (physical ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)({ vertexColors: true, roughness: 0.8, metalness: 0, ...params });
  Object.assign(mat.defines ??= {}, defines);
  mat.userData = { kind, grain, noShadow };
  const needsWind = sway > 0 || vertexBody.includes('swayWind');
  mat.onBeforeCompile = (s) => {
    for (const k of ['uTime', 'uSnow', 'uWet', 'uNight', 'uLate', 'uLeafTurn', 'uLightDir', 'uLightColor', 'uLampMap', 'uNoise', 'uWind']) s.uniforms[k] = U[k];
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec2 muv; attribute vec2 adata;
        varying vec3 vWPos; varying vec3 vOPos; varying vec3 vWN; varying vec2 vMUv; varying vec2 vData;
        uniform float uTime; ${needsWind ? WIND_GLSL : ''}
        ${vertexHead}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vOPos = position; vMUv = muv; vData = adata;
        ${sway > 0 ? `{
          #ifdef USE_INSTANCING
            mat4 im_ = instanceMatrix;
          #else
            mat4 im_ = mat4(1.);
          #endif
          vec3 base_ = (modelMatrix * im_ * vec4(0., 0., 0., 1.)).xyz;
          vec3 off_ = swayWind(base_ + position, ${sway.toFixed(3)} * position.y * position.y * .1, fract(base_.x * 1.7 + base_.z));
          transformed += (transpose(mat3(im_)) * off_) / max(.05, dot(im_[0].xyz, im_[0].xyz));
        }` : ''}
        ${vertexBody}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 w_ = vec4(transformed, 1.); vec3 n_ = objectNormal;
          #ifdef USE_INSTANCING
            w_ = instanceMatrix * w_; n_ = mat3(instanceMatrix) * n_;
          #endif
          vWPos = (modelMatrix * w_).xyz; vWN = mat3(modelMatrix) * n_; }`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\n${SURFACE_HEAD}\n${fragmentHead}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          vec3 col = diffuseColor.rgb, emit = vec3(0.), wn = normalize(vWN) * faceDirection;
          float rough = roughnessFactor, metal = metalnessFactor, h = 0.;
          ${SURFACES[kind]}
          ${fragment}
          ${SURFACE_TAIL}
          float fw_ = fwidth(vViewPosition.x) + fwidth(vViewPosition.y);
          if (h != 0.) normal = bumpNormal(normal, h * (1. - smoothstep(.12, .9, fw_)));
          diffuseColor.rgb = col; roughnessFactor = clamp(rough, .045, 1.); metalnessFactor = clamp(metal, 0., 1.);
          totalEmissiveRadiance += emit;
        }`);
  };
  const tag = `${kind}|${sway}|${vertexBody.length}|${vertexHead.length}|${fragment.length}|${fragmentHead.length}|${Object.keys(defines).join()}`;
  mat.customProgramCacheKey = () => tag;
  return mat;
}

export function createMaterials(U) {
  const S = (kind, p, o) => surface(U, kind, p, o);
  const dbl = { side: THREE.DoubleSide };
  return {
    brass: S('brass', { metalness: 1 }),
    copper: S('copper', { metalness: 1 }),
    bronze: S('bronze', { metalness: 1 }),
    verdigris: S('verdigris'),
    paint: S('paint'),
    iron: S('iron', { metalness: 0.8 }),
    wood: S('wood', {}, { grain: true }),
    stone: S('stone'),
    brick: S('brick'),
    plaster: S('plaster'),
    tile: S('tile'),
    fabric: S('fabric', dbl),
    bark: S('bark'),
    plain: S('plain'),
    rock: S('rock'),
    leaf: S('leaf', dbl, { sway: 0.35 }),
    window: S('window', {}, { noShadow: true }),
    lamp: S('lamp', {}, { noShadow: true, defines: { NO_LAMPS: 1 } }),
    glow: S('glow', {}, { noShadow: true, defines: { NO_LAMPS: 1, NO_WEATHER: 1 } }),
    glass: S('plain', { transparent: true, opacity: 0.24, roughness: 0.05, depthWrite: false, ...dbl }, { noShadow: true, physical: true, defines: { NO_WEATHER: 1 } }),
  };
}
