import * as THREE from 'three';
import { createRNG, damp } from '../core/rng.js';

export function createWeatherSystem(scene) {
  const rng = createRNG(6002);
  const group = new THREE.Group();
  group.name = 'WeatherParticles';
  scene.add(group);

  // 1. RAIN STREAKS (LineSegments for razor-sharp slanted motion-blur rain!)
  const rainCount = 900;
  const rainPositions = new Float32Array(rainCount * 6);
  const rainData = [];
  for (let i = 0; i < rainCount; i++) {
    const x = rng.range(-55, 55);
    const y = rng.range(-20, 48);
    const z = rng.range(-55, 55);
    const speed = rng.range(32, 48);
    rainData.push({ x, y, z, speed });
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
  const rainMat = new THREE.LineBasicMaterial({
    color: '#c9e0f5',
    transparent: true,
    opacity: 0.0
  });
  const rainLines = new THREE.LineSegments(rainGeo, rainMat);
  rainLines.frustumCulled = false;
  group.add(rainLines);

  // 2. SNOWFLAKES (Soft floating Points drifting with wind swirl)
  const snowCount = 750;
  const snowPos = new Float32Array(snowCount * 3);
  const snowData = [];
  for (let i = 0; i < snowCount; i++) {
    const x = rng.range(-55, 55);
    const y = rng.range(-20, 46);
    const z = rng.range(-55, 55);
    snowData.push({ x, y, z, speed: rng.range(3.2, 6.2), phase: rng.range(0, Math.PI * 2) });
    snowPos[i * 3] = x;
    snowPos[i * 3 + 1] = y;
    snowPos[i * 3 + 2] = z;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowMat = new THREE.PointsMaterial({
    color: '#f2f7ff',
    size: 0.52,
    transparent: true,
    opacity: 0.0,
    depthWrite: false
  });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  snowPoints.frustumCulled = false;
  group.add(snowPoints);

  function update(elapsed, dt, state, setWetness) {
    // Gradually blend weather weights
    const modes = ['clear', 'overcast', 'rain', 'snow'];
    modes.forEach((m) => {
      const target = state.weather === m ? 1 : 0;
      state.weatherWeights[m] = damp(state.weatherWeights[m], target, 1.4, dt);
    });

    const wRain = state.weatherWeights.rain;
    const wSnow = state.weatherWeights.snow;
    const windX = Math.cos(state.windAngle) * state.windStrength;
    const windZ = Math.sin(state.windAngle) * state.windStrength;

    // Update PBR surface wetness smoothly
    setWetness(Math.min(1, wRain * 0.95 + state.weatherWeights.overcast * 0.25));

    // Rain update
    rainMat.opacity = wRain * 0.55;
    rainLines.visible = wRain > 0.02;
    if (rainLines.visible) {
      const pos = rainGeo.attributes.position.array;
      for (let i = 0; i < rainCount; i++) {
        const d = rainData[i];
        d.y -= d.speed * dt;
        d.x += windX * 8.0 * dt;
        d.z += windZ * 8.0 * dt;
        if (d.y < -22) {
          d.y = 48;
          d.x = rng.range(-55, 55);
          d.z = rng.range(-55, 55);
        }
        const idx = i * 6;
        pos[idx] = d.x;
        pos[idx + 1] = d.y;
        pos[idx + 2] = d.z;
        pos[idx + 3] = d.x + windX * 0.48;
        pos[idx + 4] = d.y + 1.85;
        pos[idx + 5] = d.z + windZ * 0.48;
      }
      rainGeo.attributes.position.needsUpdate = true;
    }

    // Snow update
    snowMat.opacity = wSnow * 0.88;
    snowPoints.visible = wSnow > 0.02;
    if (snowPoints.visible) {
      const pos = snowGeo.attributes.position.array;
      for (let i = 0; i < snowCount; i++) {
        const d = snowData[i];
        d.y -= d.speed * dt;
        d.x += (windX * 2.4 + Math.sin(elapsed * 0.9 + d.phase) * 0.8) * dt;
        d.z += (windZ * 2.4 + Math.cos(elapsed * 0.8 + d.phase) * 0.8) * dt;
        if (d.y < -22) {
          d.y = 46;
          d.x = rng.range(-55, 55);
          d.z = rng.range(-55, 55);
        }
        if (d.x > 58) d.x = -58;
        if (d.x < -58) d.x = 58;
        if (d.z > 58) d.z = -58;
        if (d.z < -58) d.z = 58;
        const idx = i * 3;
        pos[idx] = d.x;
        pos[idx + 1] = d.y;
        pos[idx + 2] = d.z;
      }
      snowGeo.attributes.position.needsUpdate = true;
    }
  }

  return { group, update };
}
