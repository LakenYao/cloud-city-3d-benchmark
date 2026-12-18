import * as THREE from 'three';
import { SKY_GLSL, SKY_DETAIL, SKY_UNIFORMS } from './sky.glsl.js';

export const pickUniforms = (U, names) => Object.fromEntries(names.map((n) => [n, U[n]]));

/** Sky dome, plus a low-cost copy used to bake the image-based lighting. */
export class Sky {
  constructor(renderer, scene, U) {
    this.renderer = renderer;
    this.scene = scene;
    const make = (env) => new THREE.ShaderMaterial({
      uniforms: pickUniforms(U, SKY_UNIFORMS),
      side: THREE.BackSide, depthWrite: false, depthTest: !env, toneMapped: false,
      vertexShader: `varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(${env ? 'modelViewMatrix' : 'viewMatrix'}) * position, 1.); gl_Position = p.xyww; }`,
      fragmentShader: `varying vec3 vD; ${SKY_GLSL} ${env ? '' : SKY_DETAIL}
        void main(){
          vec3 d = normalize(vD);
          ${env ? `
            /* Below the horizon the cloud sea acts as a vast bounce card. */
            vec3 c = skyGradient(d);
            vec3 sea = mix(uCloudDeep, uCloudLit, .42) * .62;
            c = mix(c, sea, smoothstep(.03, -.12, d.y));
            gl_FragColor = vec4(min(c, vec3(6.)), 1.);` : `gl_FragColor = vec4(fullSky(d), 1.);`}
        }`,
    });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 24), make(false));
    this.dome.frustumCulled = false;
    this.dome.renderOrder = 1000; // after opaque geometry: only visible pixels are shaded
    this.dome.name = 'sky';
    scene.add(this.dome);

    this.envScene = new THREE.Scene();
    this.envScene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), make(true)));
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.target = null;
    this.key = '';
    this.cool = 0;
  }
  /** Re-bakes the environment only when the sky has visibly changed, at most ~3 times a second. */
  update(dt, hour, weather) {
    this.cool -= dt;
    const key = `${Math.round(hour * 12)}|${Math.round(weather.overcast * 14)}|${Math.round(weather.snow * 8)}`;
    if (key === this.key || (this.cool > 0 && this.target)) return false;
    this.key = key;
    this.cool = 0.3;
    const next = this.pmrem.fromScene(this.envScene, 0, 0.1, 100, { size: 64 });
    this.scene.environment = next.texture;
    this.target?.dispose();
    this.target = next;
    return true;
  }
  dispose() { this.target?.dispose(); this.pmrem.dispose(); }
}
