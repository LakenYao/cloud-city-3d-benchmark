import * as THREE from 'three';

export function createLightingSystem(scene) {
  // Primary Sun/Moon Directional Light with dynamic soft shadows
  const sunLight = new THREE.DirectionalLight('#ffe4ba', 2.45);
  sunLight.position.set(55, 42, 34);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 180;
  const s = 46;
  sunLight.shadow.camera.left = -s;
  sunLight.shadow.camera.right = s;
  sunLight.shadow.camera.top = s;
  sunLight.shadow.camera.bottom = -s;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.04;
  scene.add(sunLight);

  // Soft Sky-to-Cloud Bounce Hemisphere Light
  const hemiLight = new THREE.HemisphereLight('#a8ccf0', '#d1c2a5', 0.95);
  scene.add(hemiLight);

  // Subtle Cool Rim Fill to carve island silhouette & illuminate underside shadows gently
  const fillLight = new THREE.DirectionalLight('#8cb8e8', 0.65);
  fillLight.position.set(-48, -18, -32);
  scene.add(fillLight);

  // Underside Aether Engine Core Point Light (turquoise-cyan bounce illuminating brass gears & pistons!)
  const engineLight = new THREE.PointLight('#55ddf0', 48, 42, 1.4);
  engineLight.position.set(0, -10.5, 0);
  scene.add(engineLight);

  // Secondary warm furnace/workshop bounce underneath
  const undersideWarm = new THREE.PointLight('#ffb866', 28, 38, 1.45);
  undersideWarm.position.set(12, -8, 14);
  scene.add(undersideWarm);

  // Warm Night Plaza Pool Light (gradually ignites after sunset!)
  const plazaNightLight = new THREE.PointLight('#ffbd6b', 0, 38, 1.5);
  plazaNightLight.position.set(0, 7.5, -1.0);
  scene.add(plazaNightLight);

  // Subtle Atmospheric Aerial Perspective Fog
  const fog = new THREE.FogExp2('#f4cfa1', 0.0024);
  scene.fog = fog;

  function applyShadowPreset(size, enabled) {
    sunLight.castShadow = enabled;
    if (enabled && sunLight.shadow.mapSize.x !== size) {
      sunLight.shadow.mapSize.set(size, size);
      if (sunLight.shadow.map) {
        sunLight.shadow.map.dispose();
        sunLight.shadow.map = null;
      }
    }
  }

  function update(elapsed, { skyInfo, engineRatio, chimePulse, weatherWeights }) {
    const dir = skyInfo.sunDir;
    const nf = skyInfo.nightFactor;
    const oc = skyInfo.overcastAmt;

    // During night, swap directional source to moon opposite the sun so shadows stay crisp & romantic
    const activeDir = nf > 0.6 ? dir.clone().negate() : dir;
    if (activeDir.y < 0.14) activeDir.y = 0.14;
    sunLight.position.copy(activeDir).multiplyScalar(78);

    const dayCol = skyInfo.sunColor;
    const moonCol = new THREE.Color('#9ab6eb');
    sunLight.color.copy(dayCol).lerp(moonCol, nf);
    sunLight.intensity = ((1 - nf) * 2.55 + nf * 0.72) * (1 - oc * 0.48);

    hemiLight.color.copy(skyInfo.topColor).lerp(new THREE.Color('#b6d4f2'), 0.45 * (1 - nf));
    hemiLight.groundColor.copy(skyInfo.horizonColor).lerp(new THREE.Color('#222a3a'), nf * 0.75);
    hemiLight.intensity = ((1 - nf) * 1.05 + nf * 0.42) * (1 - oc * 0.18);

    // Underside engine & night city warm pool lights
    const enginePulse = 1 + Math.sin(elapsed * 4.2) * 0.08 + chimePulse * 0.6;
    engineLight.intensity = (28 + engineRatio * 34 + nf * 18) * enginePulse;
    undersideWarm.intensity = 18 + nf * 26;
    plazaNightLight.intensity = nf * 58 + chimePulse * 35;

    // Smooth atmospheric fog matching horizon & weather density
    fog.color.copy(skyInfo.horizonColor);
    const rainFog = weatherWeights.rain * 0.0042 + weatherWeights.overcast * 0.002 + weatherWeights.snow * 0.0032;
    fog.density = 0.0021 + rainFog + nf * 0.0005;
  }

  return { sunLight, hemiLight, fillLight, engineLight, plazaNightLight, fog, applyShadowPreset, update };
}
