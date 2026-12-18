import * as THREE from 'three';
import { Noise2D, SeededRNG, clamp, lerp, smoothstep } from '../utils/rng.js';

/**
 * Defines the hydrological river centerline & pond geometry so terrain, water,
 * bridges, buildings, and vegetation stay 100% geometrically coherent.
 */
export const POND_CENTER = new THREE.Vector2(-12.5, -10.5);
export const POND_RADIUS_X = 6.2;
export const POND_RADIUS_Z = 5.0;

export const RIVER_POINTS = [
  new THREE.Vector3(-8.0, 1.35, -10.2),
  new THREE.Vector3(-1.5, 1.25, -11.4),
  new THREE.Vector3(6.8, 1.12, -9.8),
  new THREE.Vector3(12.6, 0.96, -3.5),
  new THREE.Vector3(14.5, 0.80, 4.2),
  new THREE.Vector3(18.2, 0.58, 12.6),
  new THREE.Vector3(23.2, 0.15, 20.6),
];

export const WATERFALL_LIP = new THREE.Vector3(23.2, 0.15, 20.6);
export const SATELLITE_POS = new THREE.Vector3(36, 9.5, -24);

/**
 * Creates the floating island terrain system, complete with deterministic height queries,
 * carved river & pond beds, stratified geological underbelly, arched underside engine cavern,
 * and companion satellite observatory crag.
 */
export function createTerrainSystem(materials, seed = 2026) {
  const noise = new Noise2D(seed + 101);
  const rockNoise = new Noise2D(seed + 409);
  const rng = new SeededRNG(seed + 777);

  // Pre-sample river spline for fast distance queries
  const riverCurve = new THREE.CatmullRomCurve3(RIVER_POINTS);
  const riverSamples = riverCurve.getPoints(84);

  function getIslandRadius(angle) {
    // Organic asymmetric floating island perimeter (radius 27..34)
    const base = 30.8;
    const lobe1 = Math.sin(angle * 2.0 + 0.5) * 2.4;
    const lobe2 = Math.cos(angle * 3.0 - 0.8) * 1.9;
    const lobe3 = Math.sin(angle * 5.0 + 1.2) * 1.1;
    const n = noise.fbm(Math.cos(angle) * 1.6, Math.sin(angle) * 1.6, 3) * 2.8;
    return base + lobe1 + lobe2 + lobe3 + n;
  }

  function distanceToRiver(x, z) {
    let bestD2 = Infinity;
    let bestY = 1.0;
    let bestT = 0;
    for (let i = 0; i < riverSamples.length; i++) {
      const p = riverSamples[i];
      const dx = x - p.x;
      const dz = z - p.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestD2) {
        bestD2 = d2;
        bestY = p.y;
        bestT = i / (riverSamples.length - 1);
      }
    }
    return { dist: Math.sqrt(bestD2), waterY: bestY, t: bestT };
  }

  function getPondFactor(x, z) {
    const dx = (x - POND_CENTER.x) / POND_RADIUS_X;
    const dz = (z - POND_CENTER.y) / POND_RADIUS_Z;
    const d = Math.hypot(dx, dz) + noise.noise(x * 0.14, z * 0.14) * 0.18;
    return 1.0 - smoothstep(0.62, 1.18, d);
  }

  /**
   * Authoritative terrain top elevation at world (x, z).
   */
  function getTerrainHeight(x, z) {
    const r = Math.hypot(x, z);
    const ang = Math.atan2(z, x);
    const maxR = getIslandRadius(ang);
    const edgeT = clamp(r / maxR, 0, 1.25);

    // Gentle terraced plateau topography
    const macro = noise.fbm(x * 0.045, z * 0.045, 4) * 2.6;
    const micro = noise.fbm(x * 0.15, z * 0.15, 2) * 0.35;

    // Slight elevated northwest hill (for pond & upper cottages) and gentle slope toward SE waterfall
    const directionalSlope = (-x * 0.032 - z * 0.028) + 0.9;
    let h = 1.1 + directionalSlope + macro + micro;

    // Flatten Central Clock Tower Plaza around (0, -2) for architectural stability
    const plazaDist = Math.hypot(x - 0, z + 2);
    const plazaFlat = 1.0 - smoothstep(6.5, 13.5, plazaDist);
    h = lerp(h, 1.55, plazaFlat);

    // Subtle terrace rim rounding near cliff edge
    const rimDrop = smoothstep(0.84, 1.0, edgeT) * 1.45;
    h -= rimDrop;

    // Carve Mirror Reflecting Pond basin
    const pondF = getPondFactor(x, z);
    if (pondF > 0.001) {
      h = lerp(h, 0.32, pondF);
    }

    // Carve winding River channel cleanly down to waterfall lip
    const rv = distanceToRiver(x, z);
    const riverHalfW = lerp(2.15, 2.5, rv.t);
    const riverCarve = 1.0 - smoothstep(riverHalfW * 0.55, riverHalfW * 1.45, rv.dist);
    if (riverCarve > 0.001) {
      const bedY = rv.waterY - 0.78;
      h = lerp(h, bedY, riverCarve);
    }

    return h;
  }

  function isInsideIsland(x, z, margin = 2.0) {
    const r = Math.hypot(x, z);
    const maxR = getIslandRadius(Math.atan2(z, x));
    return r < maxR - margin;
  }

  function isInWater(x, z, pad = 1.2) {
    if (getPondFactor(x, z) > 0.12) return true;
    const rv = distanceToRiver(x, z);
    return rv.dist < 2.6 + pad;
  }

  // ---- Build Main Floating Island Mesh (Top Surface + Stratified Cliff Skirt + Recessed Engine Cavern) ----
  const group = new THREE.Group();
  group.name = 'FloatingIslandTerrain';

  // 1) Top Surface (Polar disc grid for smooth cliff outline)
  const radialSegs = 40;
  const angularSegs = 96;
  const topVerts = [];
  const topColors = [];
  const topUVs = [];
  const topIndices = [];

  const cGrassRich = new THREE.Color('#5a8648');
  const cGrassSun = new THREE.Color('#779b52');
  const cMoss = new THREE.Color('#476b40');
  const cPlazaStone = new THREE.Color('#c2b8a6');
  const cRiverSand = new THREE.Color('#8e8574');
  const cCliffWarm = new THREE.Color('#9e907c');

  // Center vertex
  const hCenter = getTerrainHeight(0, 0);
  topVerts.push(0, hCenter, 0);
  topColors.push(cPlazaStone.r, cPlazaStone.g, cPlazaStone.b);
  topUVs.push(0.5, 0.5);

  const rimPoints = []; // Store exact rim (x, y, z) for seamless cliff stitching

  for (let ri = 1; ri <= radialSegs; ri++) {
    const u = ri / radialSegs;
    // Denser ring resolution near cliff rim
    const rFrac = Math.pow(u, 0.92);
    for (let ai = 0; ai < angularSegs; ai++) {
      const ang = (ai / angularSegs) * Math.PI * 2;
      const maxR = getIslandRadius(ang);
      const r = rFrac * maxR;
      const x = Math.cos(ang) * r;
      const z = Math.sin(ang) * r;
      const y = getTerrainHeight(x, z);

      topVerts.push(x, y, z);
      topUVs.push(x * 0.08 + 0.5, z * 0.08 + 0.5);

      // Compute vertex biome color
      const col = cGrassRich.clone();
      const nGrass = noise.fbm(x * 0.11, z * 0.11, 2) * 0.5 + 0.5;
      col.lerp(cGrassSun, clamp(nGrass, 0, 1) * 0.6);

      // Central plaza stone blend
      const pDist = Math.hypot(x, z + 2);
      const pBlend = 1.0 - smoothstep(8.2, 12.2, pDist);
      col.lerp(cPlazaStone, pBlend * 0.92);

      // River & pond stony banks
      const rv = distanceToRiver(x, z);
      const bankBlend = Math.max(
        getPondFactor(x, z),
        1.0 - smoothstep(1.8, 3.6, rv.dist)
      );
      col.lerp(cRiverSand, bankBlend * 0.85);

      // Cliff rim rock exposure
      const rimBlend = smoothstep(0.86, 0.99, rFrac);
      col.lerp(cCliffWarm, rimBlend * 0.82);

      // Subtle moss pockets near water/edges
      if (y < 0.8 && bankBlend > 0.2) col.lerp(cMoss, 0.3);

      topColors.push(col.r, col.g, col.b);

      if (ri === radialSegs) {
        rimPoints.push(new THREE.Vector3(x, y, z));
      }
    }
  }

  // Center fan triangles
  for (let ai = 0; ai < angularSegs; ai++) {
    const next = (ai + 1) % angularSegs;
    topIndices.push(0, 1 + next, 1 + ai);
  }
  // Concentric rings
  for (let ri = 1; ri < radialSegs; ri++) {
    const ring0 = 1 + (ri - 1) * angularSegs;
    const ring1 = 1 + ri * angularSegs;
    for (let ai = 0; ai < angularSegs; ai++) {
      const next = (ai + 1) % angularSegs;
      topIndices.push(ring0 + ai, ring0 + next, ring1 + ai);
      topIndices.push(ring0 + next, ring1 + next, ring1 + ai);
    }
  }

  const topGeom = new THREE.BufferGeometry();
  topGeom.setAttribute('position', new THREE.Float32BufferAttribute(topVerts, 3));
  topGeom.setAttribute('color', new THREE.Float32BufferAttribute(topColors, 3));
  topGeom.setAttribute('uv', new THREE.Float32BufferAttribute(topUVs, 2));
  topGeom.setIndex(topIndices);
  topGeom.computeVertexNormals();

  const topMesh = new THREE.Mesh(topGeom, materials.terrainRock);
  topMesh.receiveShadow = true;
  topMesh.castShadow = true;
  group.add(topMesh);

  // 2) Stratified Cliff Skirt + Hollow Arched Underside Engine Vault!
  // Descends cleanly from rimPoints down to an outer rocky ring at Y = -11..-15,
  // then curves inward into a domed rock cavern roof at Y = -1.6 above the mechanical engine!
  const skirtRings = 16;
  const skirtVerts = [];
  const skirtColors = [];
  const skirtUVs = [];
  const skirtIndices = [];

  const cLimestone = new THREE.Color('#9c8c76');
  const cMidStrata = new THREE.Color('#665c52');
  const cBasaltDark = new THREE.Color('#343742');
  const cVaultSoot = new THREE.Color('#232630');

  for (let ri = 0; ri <= skirtRings; ri++) {
    const t = ri / skirtRings; // 0 = top rim, 0.58 = lower rocky crag lip, 1.0 = inner vault ceiling
    for (let ai = 0; ai < angularSegs; ai++) {
      const ang = (ai / angularSegs) * Math.PI * 2;
      const rim = rimPoints[ai];
      const rimR = Math.hypot(rim.x, rim.z);

      // 4 massive natural rock buttress spires extending downward at 45°, 135°, 225°, 315°
      // leaving 4 wide open viewing arches along N/S/E/W into the mechanical engine!
      const buttressWave = Math.pow(0.5 + 0.5 * Math.cos(ang * 4.0 - Math.PI), 2.2);
      const cragNoise = rockNoise.fbm(Math.cos(ang) * 2.6 + t * 2.4, Math.sin(ang) * 2.6 - t * 2.1, 3);
      const strataStep = Math.sin(t * Math.PI * 11.0) * 0.72;

      let r, y;
      if (t <= 0.62) {
        // Outer descending stratified cliff wall
        const u = t / 0.62;
        const depth = lerp(8.5, 17.5, buttressWave) + cragNoise * 2.4;
        y = rim.y - Math.pow(u, 1.12) * depth;
        // Tapering inward with rocky ledges while preserving generous clearance around underside engine!
        const taper = lerp(1.0, 0.68 + buttressWave * 0.06, Math.pow(u, 1.2));
        r = rimR * taper + strataStep * (1 - u * 0.35) + cragNoise * 1.65;
      } else {
        // Curves cleanly inward & upward to form the arched underside cavern vault housing the engine!
        const u = (t - 0.62) / 0.38;
        const bottomDepth = lerp(8.5, 17.5, buttressWave) + cragNoise * 2.4;
        const bottomY = rim.y - bottomDepth;
        const bottomR = rimR * (0.68 + buttressWave * 0.06) + cragNoise * 1.4;
        const archEase = smoothstep(0, 1, u);
        r = lerp(bottomR, 2.2, u);
        y = lerp(bottomY, -1.6, Math.pow(archEase, 0.62)) + cragNoise * 0.55 * (1 - u);
      }

      const x = Math.cos(ang) * r;
      const z = Math.sin(ang) * r;
      skirtVerts.push(x, y, z);
      skirtUVs.push((ai / angularSegs) * 8, t * 4);

      // Stratified geological color banding
      const band = Math.sin(y * 1.35 + cragNoise * 2.5) * 0.5 + 0.5;
      const col = new THREE.Color();
      if (t <= 0.62) {
        const u = t / 0.62;
        col.copy(cLimestone).lerp(cMidStrata, smoothstep(0.08, 0.55, u));
        col.lerp(cBasaltDark, smoothstep(0.45, 0.95, u));
        col.multiplyScalar(0.84 + band * 0.28);
      } else {
        const u = (t - 0.62) / 0.38;
        col.copy(cBasaltDark).lerp(cVaultSoot, u * 0.75);
        col.multiplyScalar(0.88 + band * 0.2);
      }
      skirtColors.push(col.r, col.g, col.b);
    }
  }

  for (let ri = 0; ri < skirtRings; ri++) {
    const r0 = ri * angularSegs;
    const r1 = (ri + 1) * angularSegs;
    for (let ai = 0; ai < angularSegs; ai++) {
      const next = (ai + 1) % angularSegs;
      skirtIndices.push(r0 + ai, r0 + next, r1 + ai);
      skirtIndices.push(r0 + next, r1 + next, r1 + ai);
    }
  }

  const skirtGeom = new THREE.BufferGeometry();
  skirtGeom.setAttribute('position', new THREE.Float32BufferAttribute(skirtVerts, 3));
  skirtGeom.setAttribute('color', new THREE.Float32BufferAttribute(skirtColors, 3));
  skirtGeom.setAttribute('uv', new THREE.Float32BufferAttribute(skirtUVs, 2));
  skirtGeom.setIndex(skirtIndices);
  skirtGeom.computeVertexNormals();

  const skirtMesh = new THREE.Mesh(skirtGeom, materials.terrainRock);
  skirtMesh.castShadow = true;
  skirtMesh.receiveShadow = true;
  group.add(skirtMesh);

  // 3) Sculpted Exposed Rock Crag Outcrops & Underside Stalactite Spires around the 4 buttresses
  const spireGeoBase = new THREE.ConeGeometry(2.2, 8.5, 7, 4);
  const spirePos = spireGeoBase.attributes.position;
  for (let i = 0; i < spirePos.count; i++) {
    const vx = spirePos.getX(i);
    const vy = spirePos.getY(i);
    const vz = spirePos.getZ(i);
    const n = rockNoise.fbm(vx * 0.4 + vy * 0.2, vz * 0.4, 2);
    spirePos.setXYZ(i, vx * (1 + n * 0.35), vy, vz * (1 + n * 0.35));
  }
  spireGeoBase.computeVertexNormals();
  const spireColArr = new Float32Array(spirePos.count * 3);
  for (let i = 0; i < spirePos.count; i++) {
    const vy = spirePos.getY(i);
    const c = cMidStrata.clone().lerp(cBasaltDark, smoothstep(-4, 4, vy));
    spireColArr[i * 3] = c.r;
    spireColArr[i * 3 + 1] = c.g;
    spireColArr[i * 3 + 2] = c.b;
  }
  spireGeoBase.setAttribute('color', new THREE.BufferAttribute(spireColArr, 3));

  for (let k = 0; k < 12; k++) {
    const buttressIdx = k % 4;
    const baseAng = buttressIdx * (Math.PI * 0.5) + Math.PI * 0.25 + rng.range(-0.32, 0.32);
    const rad = rng.range(16.5, 22.5);
    const spire = new THREE.Mesh(spireGeoBase, materials.terrainRock);
    spire.position.set(Math.cos(baseAng) * rad, rng.range(-15.5, -10.5), Math.sin(baseAng) * rad);
    spire.rotation.set(Math.PI + rng.range(-0.18, 0.18), rng.range(0, Math.PI * 2), rng.range(-0.18, 0.18));
    const s = rng.range(0.65, 1.35);
    spire.scale.set(s, rng.range(0.85, 1.55), s);
    spire.castShadow = true;
    spire.receiveShadow = true;
    group.add(spire);
  }

  // 4) Companion Floating Satellite Observatory Crag (Original Feature #1)
  const satGroup = new THREE.Group();
  satGroup.position.copy(SATELLITE_POS);
  satGroup.name = 'SatelliteObservatoryCrag';

  const satTopGeom = new THREE.CylinderGeometry(7.2, 6.4, 1.6, 28, 3);
  const stPos = satTopGeom.attributes.position;
  const stCol = new Float32Array(stPos.count * 3);
  for (let i = 0; i < stPos.count; i++) {
    let vx = stPos.getX(i);
    let vy = stPos.getY(i);
    let vz = stPos.getZ(i);
    const r = Math.hypot(vx, vz);
    const n = rockNoise.fbm(vx * 0.22, vz * 0.22, 3);
    if (r > 1.5) {
      vx *= 1 + n * 0.18;
      vz *= 1 + n * 0.18;
    }
    if (vy > 0.2) {
      vy += Math.max(0, 0.45 - r * 0.05) + n * 0.15;
    }
    stPos.setXYZ(i, vx, vy, vz);
    const c = vy > 0.4 ? cGrassRich.clone().lerp(cPlazaStone, smoothstep(5.5, 2.0, r) * 0.7) : cLimestone;
    stCol[i * 3] = c.r;
    stCol[i * 3 + 1] = c.g;
    stCol[i * 3 + 2] = c.b;
  }
  satTopGeom.setAttribute('color', new THREE.BufferAttribute(stCol, 3));
  satTopGeom.computeVertexNormals();
  const satTopMesh = new THREE.Mesh(satTopGeom, materials.terrainRock);
  satTopMesh.castShadow = true;
  satTopMesh.receiveShadow = true;
  satGroup.add(satTopMesh);

  // Satellite tapered underside spire
  const satBotGeom = new THREE.ConeGeometry(6.3, 12.5, 24, 8);
  const sbPos = satBotGeom.attributes.position;
  const sbCol = new Float32Array(sbPos.count * 3);
  for (let i = 0; i < sbPos.count; i++) {
    let vx = sbPos.getX(i);
    let vy = sbPos.getY(i);
    let vz = sbPos.getZ(i);
    const n = rockNoise.fbm(vx * 0.25 + vy * 0.15, vz * 0.25, 3);
    vx *= 1 + n * 0.28;
    vz *= 1 + n * 0.28;
    sbPos.setXYZ(i, vx, vy, vz);
    const c = cLimestone.clone().lerp(cBasaltDark, smoothstep(-6, 6, vy));
    sbCol[i * 3] = c.r;
    sbCol[i * 3 + 1] = c.g;
    sbCol[i * 3 + 2] = c.b;
  }
  satBotGeom.setAttribute('color', new THREE.BufferAttribute(sbCol, 3));
  satBotGeom.computeVertexNormals();
  const satBotMesh = new THREE.Mesh(satBotGeom, materials.terrainRock);
  satBotMesh.position.y = -6.9;
  satBotMesh.rotation.x = Math.PI;
  satBotMesh.castShadow = true;
  satBotMesh.receiveShadow = true;
  satGroup.add(satBotMesh);

  // Aether levitation crystal/ring embedded beneath the satellite island
  const satCoreRing = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.22, 10, 28), materials.brass);
  satCoreRing.rotation.x = Math.PI * 0.5;
  satCoreRing.position.y = -7.6;
  satGroup.add(satCoreRing);

  const satCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), materials.aetherCore);
  satCrystal.position.y = -11.4;
  satCrystal.scale.set(0.85, 1.8, 0.85);
  satGroup.add(satCrystal);

  group.add(satGroup);

  // 5) Central Plaza Paved Medallion Disc (flush on top of central plaza)
  const plazaDisc = new THREE.Mesh(new THREE.CylinderGeometry(8.6, 8.85, 0.24, 48), materials.plazaCompass);
  plazaDisc.position.set(0, 1.54, -2);
  plazaDisc.receiveShadow = true;
  group.add(plazaDisc);

  // Low brass-trimmed stone curb around plaza
  const plazaCurb = new THREE.Mesh(new THREE.TorusGeometry(8.7, 0.18, 8, 48), materials.stone);
  plazaCurb.rotation.x = Math.PI * 0.5;
  plazaCurb.position.set(0, 1.66, -2);
  plazaCurb.receiveShadow = true;
  group.add(plazaCurb);

  // 6) Small Decorative Floating Rock Fragments orbiting slowly near cliff rim
  const satellites = [];
  const fragGeo = new THREE.DodecahedronGeometry(1.0, 1);
  const fPos = fragGeo.attributes.position;
  const fCol = new Float32Array(fPos.count * 3);
  for (let i = 0; i < fPos.count; i++) {
    const c = cMidStrata.clone().lerp(cBasaltDark, rng.range(0, 0.6));
    fCol[i * 3] = c.r;
    fCol[i * 3 + 1] = c.g;
    fCol[i * 3 + 2] = c.b;
  }
  fragGeo.setAttribute('color', new THREE.BufferAttribute(fCol, 3));

  for (let i = 0; i < 14; i++) {
    const ang = (i / 14) * Math.PI * 2 + rng.range(-0.14, 0.14);
    // Keep the waterfall plunge corridor (ang ~0.72 rad) completely clear of floating rocks!
    if (Math.abs(ang - 0.72) < 0.36) continue;
    const dist = rng.range(36, 46);
    const baseY = rng.range(-12, 3);
    const rock = new THREE.Mesh(fragGeo, materials.terrainRock);
    rock.position.set(Math.cos(ang) * dist, baseY, Math.sin(ang) * dist);
    rock.scale.set(rng.range(0.6, 2.0), rng.range(0.7, 2.4), rng.range(0.6, 1.8));
    rock.rotation.set(rng.range(0, 3), rng.range(0, 3), rng.range(0, 3));
    group.add(rock);
    satellites.push({ mesh: rock, baseY, phase: rng.range(0, Math.PI * 2), amp: rng.range(0.35, 0.85), speed: rng.range(0.4, 0.9) });
  }

  function update(timeSec) {
    // Gentle independent float on satellite observatory island and cliff rock shards
    satGroup.position.y = SATELLITE_POS.y + Math.sin(timeSec * 0.65) * 0.32;
    satCrystal.rotation.y = timeSec * 0.8;
    for (const s of satellites) {
      s.mesh.position.y = s.baseY + Math.sin(timeSec * s.speed + s.phase) * s.amp;
      s.mesh.rotation.y += 0.0008;
    }
  }

  return {
    group,
    satGroup,
    riverCurve,
    getTerrainHeight,
    getIslandRadius,
    isInsideIsland,
    isInWater,
    distanceToRiver,
    update,
  };
}
