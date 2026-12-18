import * as THREE from 'three';
import {
  createBrushedMetalMaps,
  createStoneAshlarMaps,
  createRoofTileMaps,
  createWoodPlankMaps,
  createClockFaceTexture,
  createBeltTexture,
  createSoftGlowTexture,
  createFabricStripeTexture,
  createStuccoTexture,
  createCobbleTexture
} from './textures.js';

export function createMaterialLibrary() {
  const textures = [];
  const track = (t) => { textures.push(t); return t; };

  const brassMaps = createBrushedMetalMaps('#c99d4e', 'rgba(255,236,184,0.65)', 11);
  const copperMaps = createBrushedMetalMaps('#ba6f46', 'rgba(255,204,170,0.55)', 22);
  const bronzeMaps = createBrushedMetalMaps('#5e7d6f', 'rgba(170,210,192,0.42)', 33);
  const stoneMaps = createStoneAshlarMaps('#9e9586', '#5e584f', 44);
  const roofRedMaps = createRoofTileMaps('#9e4c36', 55);
  const roofSlateMaps = createRoofTileMaps('#45616d', 66);
  const roofSageMaps = createRoofTileMaps('#4a6e63', 77);
  const woodMaps = createWoodPlankMaps('#755136', 88);
  const darkWoodMaps = createWoodPlankMaps('#4a3222', 99);
  const cobbleTex = track(createCobbleTexture(111));
  const clockTex = track(createClockFaceTexture());
  const beltTex = track(createBeltTexture());
  const glowAmberTex = track(createSoftGlowTexture('rgba(255,244,205,1)', 'rgba(255,190,100,0.38)'));
  const smokeTex = track(createSoftGlowTexture('rgba(235,232,226,0.9)', 'rgba(195,195,202,0.35)'));
  const cloudPuffTex = track(createSoftGlowTexture('rgba(255,252,248,0.95)', 'rgba(238,242,250,0.5)'));

  const awningRedTex = track(createFabricStripeTexture('#b14438', '#f2e8cf'));
  const awningTealTex = track(createFabricStripeTexture('#326a70', '#eee4cc'));
  const awningGoldTex = track(createFabricStripeTexture('#c68d38', '#f6edd7'));

  [brassMaps, copperMaps, bronzeMaps, stoneMaps, roofRedMaps, roofSlateMaps, roofSageMaps, woodMaps, darkWoodMaps].forEach((m) => {
    Object.values(m).forEach(track);
  });

  const materials = {
    brass: new THREE.MeshStandardMaterial({
      color: '#e5c176', map: brassMaps.map, roughnessMap: brassMaps.roughnessMap, bumpMap: brassMaps.bumpMap,
      bumpScale: 0.03, metalness: 0.9, roughness: 0.3
    }),
    brassBright: new THREE.MeshStandardMaterial({ color: '#f2d38a', metalness: 0.94, roughness: 0.18 }),
    copper: new THREE.MeshStandardMaterial({
      color: '#d48256', map: copperMaps.map, roughnessMap: copperMaps.roughnessMap, bumpMap: copperMaps.bumpMap,
      bumpScale: 0.035, metalness: 0.88, roughness: 0.32
    }),
    agedBronze: new THREE.MeshStandardMaterial({
      color: '#6b9080', map: bronzeMaps.map, roughnessMap: bronzeMaps.roughnessMap, bumpMap: bronzeMaps.bumpMap,
      bumpScale: 0.04, metalness: 0.68, roughness: 0.54
    }),
    paintedSteel: new THREE.MeshStandardMaterial({ color: '#2e4e5c', metalness: 0.62, roughness: 0.42 }),
    paintedSteelRed: new THREE.MeshStandardMaterial({ color: '#8e362c', metalness: 0.45, roughness: 0.48 }),
    darkIron: new THREE.MeshStandardMaterial({ color: '#2a2e34', metalness: 0.82, roughness: 0.48 }),
    polishedSteel: new THREE.MeshStandardMaterial({ color: '#c9cfd4', metalness: 0.95, roughness: 0.16 }),
    wood: new THREE.MeshStandardMaterial({
      color: '#b68964', map: woodMaps.map, bumpMap: woodMaps.bumpMap, bumpScale: 0.045, metalness: 0.04, roughness: 0.82
    }),
    darkWood: new THREE.MeshStandardMaterial({
      color: '#73503a', map: darkWoodMaps.map, bumpMap: darkWoodMaps.bumpMap, bumpScale: 0.045, metalness: 0.05, roughness: 0.86
    }),
    stone: new THREE.MeshStandardMaterial({
      color: '#c9c0b1', map: stoneMaps.map, bumpMap: stoneMaps.bumpMap, bumpScale: 0.07, metalness: 0.03, roughness: 0.88
    }),
    darkStone: new THREE.MeshStandardMaterial({
      color: '#7f786d', map: stoneMaps.map, bumpMap: stoneMaps.bumpMap, bumpScale: 0.09, metalness: 0.05, roughness: 0.92
    }),
    cobble: new THREE.MeshStandardMaterial({ color: '#cfc5b4', map: cobbleTex, metalness: 0.04, roughness: 0.9 }),
    stuccoCream: new THREE.MeshStandardMaterial({ color: '#f2e8d4', map: track(createStuccoTexture('#e8dcc6', 21)), metalness: 0.02, roughness: 0.88 }),
    stuccoOchre: new THREE.MeshStandardMaterial({ color: '#e5b876', map: track(createStuccoTexture('#d8a65f', 22)), metalness: 0.02, roughness: 0.86 }),
    stuccoBlush: new THREE.MeshStandardMaterial({ color: '#e3bfb0', map: track(createStuccoTexture('#d4a796', 23)), metalness: 0.02, roughness: 0.87 }),
    stuccoSage: new THREE.MeshStandardMaterial({ color: '#c8d6c3', map: track(createStuccoTexture('#b5c7b0', 24)), metalness: 0.02, roughness: 0.86 }),
    roofTerracotta: new THREE.MeshStandardMaterial({
      color: '#d97b5c', map: roofRedMaps.map, bumpMap: roofRedMaps.bumpMap, bumpScale: 0.08, metalness: 0.06, roughness: 0.72
    }),
    roofSlate: new THREE.MeshStandardMaterial({
      color: '#6e8c99', map: roofSlateMaps.map, bumpMap: roofSlateMaps.bumpMap, bumpScale: 0.08, metalness: 0.14, roughness: 0.62
    }),
    roofSage: new THREE.MeshStandardMaterial({
      color: '#6c9687', map: roofSageMaps.map, bumpMap: roofSageMaps.bumpMap, bumpScale: 0.08, metalness: 0.12, roughness: 0.64
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: '#d8eef4', metalness: 0.05, roughness: 0.08, transparent: true, opacity: 0.42, ior: 1.48, reflectivity: 0.9
    }),
    windowGlow: new THREE.MeshStandardMaterial({
      color: '#ffefc8', emissive: new THREE.Color('#ffaa3d'), emissiveIntensity: 0.45, roughness: 0.2, metalness: 0.1
    }),
    lanternGlow: new THREE.MeshStandardMaterial({
      color: '#fff4d4', emissive: new THREE.Color('#ffbe5e'), emissiveIntensity: 1.35, roughness: 0.15, metalness: 0.0
    }),
    aetherCore: new THREE.MeshStandardMaterial({
      color: '#aef4ff', emissive: new THREE.Color('#34d3eb'), emissiveIntensity: 1.85, roughness: 0.12, metalness: 0.1
    }),
    aetherGlass: new THREE.MeshPhysicalMaterial({
      color: '#b8f0fa', emissive: new THREE.Color('#1a9cb5'), emissiveIntensity: 0.35, roughness: 0.08, metalness: 0.08, transparent: true, opacity: 0.42
    }),
    clockFace: new THREE.MeshStandardMaterial({
      map: clockTex, emissiveMap: clockTex, emissive: new THREE.Color('#ffcf82'), emissiveIntensity: 0.25, roughness: 0.35, metalness: 0.05
    }),
    belt: new THREE.MeshStandardMaterial({ map: beltTex, roughness: 0.85, metalness: 0.06 }),
    fabricCream: new THREE.MeshStandardMaterial({ color: '#efe4cc', roughness: 0.9, side: THREE.DoubleSide }),
    fabricBurgundy: new THREE.MeshStandardMaterial({ color: '#8f302c', roughness: 0.88, side: THREE.DoubleSide }),
    fabricTeal: new THREE.MeshStandardMaterial({ color: '#2e6a73', roughness: 0.88, side: THREE.DoubleSide }),
    awningRed: new THREE.MeshStandardMaterial({ map: awningRedTex, roughness: 0.88, side: THREE.DoubleSide }),
    awningTeal: new THREE.MeshStandardMaterial({ map: awningTealTex, roughness: 0.88, side: THREE.DoubleSide }),
    awningGold: new THREE.MeshStandardMaterial({ map: awningGoldTex, roughness: 0.88, side: THREE.DoubleSide }),
    foliageLight: new THREE.MeshStandardMaterial({ color: '#6ea347', roughness: 0.82 }),
    foliageMid: new THREE.MeshStandardMaterial({ color: '#4d7c36', roughness: 0.84 }),
    foliageAutumn: new THREE.MeshStandardMaterial({ color: '#c7833a', roughness: 0.8 }),
    bark: new THREE.MeshStandardMaterial({ color: '#5c412d', roughness: 0.94 }),
    terrainVertex: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0.03 }),
    cliffVertex: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0.04, flatShading: true, side: THREE.DoubleSide }),
    naturalRock: new THREE.MeshStandardMaterial({ color: '#6e655a', roughness: 0.94, metalness: 0.04, flatShading: true }),
    naturalRockDark: new THREE.MeshStandardMaterial({ color: '#534c45', roughness: 0.96, metalness: 0.05, flatShading: true }),
    biolumPlant: new THREE.MeshStandardMaterial({ color: '#7ef2c8', emissive: new THREE.Color('#3de0b3'), emissiveIntensity: 0.8, roughness: 0.45 }),
    glowAmberTex,
    smokeTex,
    cloudPuffTex
  };

  function setWetness(wet) {
    materials.cobble.roughness = 0.9 - wet * 0.56;
    materials.stone.roughness = 0.88 - wet * 0.44;
    materials.roofTerracotta.roughness = 0.72 - wet * 0.42;
    materials.roofSlate.roughness = 0.62 - wet * 0.36;
    materials.roofSage.roughness = 0.64 - wet * 0.38;
    materials.wood.roughness = 0.82 - wet * 0.35;
    materials.brass.roughness = 0.3 - wet * 0.1;
  }

  function updateNightIllumination(nightFactor, engineRatio, chimePulse) {
    const nf = THREE.MathUtils.clamp(nightFactor, 0, 1);
    materials.windowGlow.emissiveIntensity = 0.18 + nf * 1.95;
    materials.lanternGlow.emissiveIntensity = 0.45 + nf * 2.4;
    materials.clockFace.emissiveIntensity = 0.08 + nf * 0.95;
    materials.biolumPlant.emissiveIntensity = 0.25 + nf * 1.55;
    materials.aetherCore.emissiveIntensity = 1.0 + engineRatio * 0.95 + nf * 0.55 + chimePulse * 1.4;
    materials.aetherGlass.emissiveIntensity = 0.15 + engineRatio * 0.25 + nf * 0.2;
  }

  function dispose() {
    Object.values(materials).forEach((m) => { if (m && typeof m.dispose === 'function') m.dispose(); });
    textures.forEach((t) => { if (t && typeof t.dispose === 'function') t.dispose(); });
  }

  return { materials, textures, setWetness, updateNightIllumination, dispose };
}
