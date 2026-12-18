import * as THREE from 'three';
import { createProceduralTextures } from './textures.js';

/**
 * Cohesive PBR Material Library with 12+ distinct material classes,
 * day-night emissive window/lantern control, and dynamic weather response
 * (rain wetness lowers roughness; snowfall gently frosts upward-facing surfaces).
 */
export function createMaterialLibrary(seed = 2026) {
  const tex = createProceduralTextures(seed);

  const materials = {
    // 1. Brushed Brass
    brass: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#d4a44a'),
      metalness: 0.9,
      roughness: 0.27,
      bumpMap: tex.brushedMetalBump,
      bumpScale: 0.015,
    }),

    // 2. Polished Copper
    copper: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#cf7246'),
      metalness: 0.92,
      roughness: 0.22,
      bumpMap: tex.brushedMetalBump,
      bumpScale: 0.012,
    }),

    // 3. Aged Bronze / Verdigris Patina
    bronze: new THREE.MeshStandardMaterial({
      map: tex.agedBronzeMap,
      metalness: 0.72,
      roughness: 0.46,
      bumpMap: tex.brushedMetalBump,
      bumpScale: 0.02,
    }),

    // 4. Painted Victorian Steel (Teal-Slate & Cream)
    paintedSteel: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#35515e'),
      metalness: 0.46,
      roughness: 0.42,
      bumpMap: tex.rivetPlateBump,
      bumpScale: 0.028,
    }),
    paintedSteelRed: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#8c3830'),
      metalness: 0.42,
      roughness: 0.4,
      bumpMap: tex.rivetPlateBump,
      bumpScale: 0.024,
    }),

    // 5. Dark Forged Iron
    darkIron: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#272b32'),
      metalness: 0.84,
      roughness: 0.54,
      bumpMap: tex.rivetPlateBump,
      bumpScale: 0.025,
    }),

    // 6. Natural Oak Timber
    wood: new THREE.MeshStandardMaterial({
      map: tex.woodMap,
      bumpMap: tex.woodBump,
      bumpScale: 0.03,
      roughness: 0.78,
      metalness: 0.04,
    }),
    darkWood: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#5a3b26'),
      map: tex.woodMap,
      bumpMap: tex.woodBump,
      bumpScale: 0.03,
      roughness: 0.82,
      metalness: 0.04,
    }),

    // 7. Rough Stone, Dressed Limestone & Basalt Cliff
    stone: new THREE.MeshStandardMaterial({
      map: tex.stoneMap,
      bumpMap: tex.stoneBump,
      bumpScale: 0.045,
      roughness: 0.86,
      metalness: 0.03,
    }),
    plazaCompass: new THREE.MeshStandardMaterial({
      map: tex.plazaCompassMap,
      bumpMap: tex.stoneBump,
      bumpScale: 0.02,
      roughness: 0.78,
      metalness: 0.14,
    }),
    terrainRock: new THREE.MeshStandardMaterial({
      vertexColors: true,
      bumpMap: tex.rockStrataBump,
      bumpScale: 0.28,
      roughness: 0.9,
      metalness: 0.04,
      flatShading: false,
    }),

    // Plaster Walls (4 warm architectural tints)
    plasterCream: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ede2cc'),
      map: tex.plasterMap,
      roughness: 0.88,
      metalness: 0.02,
    }),
    plasterOchre: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#e3c89e'),
      map: tex.plasterMap,
      roughness: 0.88,
      metalness: 0.02,
    }),
    plasterSage: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#cfd8cc'),
      map: tex.plasterMap,
      roughness: 0.88,
      metalness: 0.02,
    }),
    plasterBlush: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#e4cbc0'),
      map: tex.plasterMap,
      roughness: 0.88,
      metalness: 0.02,
    }),

    // 8. Glass (Observatory dome & clear glazing + Night-lit warm windows)
    glassClear: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#b6dce8'),
      metalness: 0.05,
      roughness: 0.08,
      transmission: 0.72,
      thickness: 0.35,
      ior: 1.48,
      transparent: true,
      opacity: 0.85,
    }),
    windowGlass: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#476273'),
      emissive: new THREE.Color('#ffbe66'),
      emissiveIntensity: 0.15,
      metalness: 0.55,
      roughness: 0.16,
    }),
    windowGlassWarmAlt: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#4a5f6b'),
      emissive: new THREE.Color('#ff9d42'),
      emissiveIntensity: 0.12,
      metalness: 0.55,
      roughness: 0.16,
    }),

    // Emissive Lanterns & Aether Energy Core
    lanternGlow: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#fff3d4'),
      emissive: new THREE.Color('#ffb84d'),
      emissiveIntensity: 0.8,
      roughness: 0.2,
    }),
    aetherCore: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#8ff4ff'),
      emissive: new THREE.Color('#3ad8ff'),
      emissiveIntensity: 2.0,
      roughness: 0.12,
      metalness: 0.1,
    }),
    aetherPulse: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ffe599'),
      emissive: new THREE.Color('#ffba49'),
      emissiveIntensity: 2.2,
      roughness: 0.15,
    }),

    // 9. Woven Fabrics (Awnings, Airships, Flags, Windmill sails)
    awningRed: new THREE.MeshStandardMaterial({
      map: tex.awningRedMap,
      roughness: 0.88,
      side: THREE.DoubleSide,
    }),
    awningBlue: new THREE.MeshStandardMaterial({
      map: tex.awningBlueMap,
      roughness: 0.88,
      side: THREE.DoubleSide,
    }),
    awningOchre: new THREE.MeshStandardMaterial({
      map: tex.awningOchreMap,
      roughness: 0.88,
      side: THREE.DoubleSide,
    }),
    airshipHull: new THREE.MeshStandardMaterial({
      map: tex.airshipEnvelopeMap,
      roughness: 0.62,
      metalness: 0.08,
    }),
    sailCloth: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#efe4cc'),
      roughness: 0.86,
      side: THREE.DoubleSide,
    }),
    flagRed: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#b84438'),
      roughness: 0.85,
      side: THREE.DoubleSide,
    }),
    flagGold: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#d69f3a'),
      roughness: 0.85,
      side: THREE.DoubleSide,
    }),

    // 10. Vegetation
    foliageDeep: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#3b6e44'),
      roughness: 0.84,
      metalness: 0.02,
      flatShading: true,
    }),
    foliageLush: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#538a4b'),
      roughness: 0.82,
      metalness: 0.02,
      flatShading: true,
    }),
    foliageAutumn: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#b87836'),
      roughness: 0.82,
      metalness: 0.02,
      flatShading: true,
    }),
    bark: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#5e432e'),
      bumpMap: tex.woodBump,
      bumpScale: 0.05,
      roughness: 0.92,
    }),

    // 11. Glazed Ceramic Roof Tiles (3 distinct district tones)
    roofTerracotta: new THREE.MeshStandardMaterial({
      map: tex.roofTerracottaMap,
      bumpMap: tex.roofTileBump,
      bumpScale: 0.055,
      roughness: 0.56,
      metalness: 0.06,
    }),
    roofSlate: new THREE.MeshStandardMaterial({
      map: tex.roofSlateMap,
      bumpMap: tex.roofTileBump,
      bumpScale: 0.055,
      roughness: 0.52,
      metalness: 0.12,
    }),
    roofCopper: new THREE.MeshStandardMaterial({
      map: tex.roofCopperMap,
      bumpMap: tex.roofTileBump,
      bumpScale: 0.05,
      roughness: 0.44,
      metalness: 0.35,
    }),

    // 12. Clock Dial & Drive Belt
    clockDial: new THREE.MeshStandardMaterial({
      map: tex.clockDialMap,
      emissive: new THREE.Color('#ffe0a3'),
      emissiveMap: tex.clockDialMap,
      emissiveIntensity: 0.18,
      roughness: 0.35,
      metalness: 0.08,
    }),
    driveBelt: new THREE.MeshStandardMaterial({
      map: tex.driveBeltMap,
      roughness: 0.78,
      metalness: 0.15,
    }),
    brick: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#96513e'),
      bumpMap: tex.stoneBump,
      bumpScale: 0.04,
      roughness: 0.86,
    }),
  };

  // Store base roughness & base colors so weather effects never drift
  const weatherTracked = [
    materials.stone,
    materials.plazaCompass,
    materials.roofTerracotta,
    materials.roofSlate,
    materials.roofCopper,
    materials.wood,
    materials.terrainRock,
  ];
  const baseRoughness = new Map(weatherTracked.map((m) => [m, m.roughness]));
  const roofMats = [materials.roofTerracotta, materials.roofSlate, materials.roofCopper];
  const baseColors = new Map(roofMats.map((m) => [m, m.color.clone()]));
  const snowTint = new THREE.Color('#dfe8f2');

  /**
   * Updates material appearance smoothly in response to night factor (0=day, 1=night),
   * rain wetness (0..1), and snow cover (0..1).
   */
  function updateEnvironmentState(nightFactor, wetness, snowCover, engineActivity = 1.0, timeSec = 0) {
    // Window & clock dial warm glow at dusk/night (dial kept strictly below bloom threshold for razor-sharp numerals!)
    materials.windowGlass.emissiveIntensity = 0.06 + nightFactor * 1.95;
    materials.windowGlassWarmAlt.emissiveIntensity = 0.04 + nightFactor * 1.7;
    materials.lanternGlow.emissiveIntensity = 0.25 + nightFactor * 2.6;
    materials.clockDial.emissiveIntensity = 0.05 + nightFactor * 0.54;

    // Aether core subtle heartbeat synced to engine speed
    const pulse = 0.5 + 0.5 * Math.sin(timeSec * (2.2 + engineActivity * 2.5));
    materials.aetherCore.emissiveIntensity = (1.3 + engineActivity * 0.9 + pulse * 0.45) * (1.0 + nightFactor * 0.35);
    materials.aetherPulse.emissiveIntensity = (1.5 + engineActivity * 1.0) * (1.0 + nightFactor * 0.4);

    // Rain lowers roughness for authentic wet sheen on stone, roofs & timber
    for (const m of weatherTracked) {
      const baseR = baseRoughness.get(m);
      m.roughness = Math.max(0.16, baseR - wetness * 0.38 + snowCover * 0.08);
    }

    // Snow gently dusts roofs and stone tones toward crisp frost
    for (const m of roofMats) {
      const bc = baseColors.get(m);
      m.color.copy(bc).lerp(snowTint, snowCover * 0.45);
    }
  }

  function dispose() {
    Object.values(materials).forEach((m) => m.dispose());
    Object.values(tex).forEach((t) => t.dispose());
  }

  return { materials, textures: tex, updateEnvironmentState, dispose };
}
