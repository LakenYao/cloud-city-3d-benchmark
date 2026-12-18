// Procedural top terrain and floating rock hull (with exposed strata and hanging crags).
import * as THREE from 'three';
import {
  SEED, WORLD, islandRadius, terrainHeight, hullDepth, lakeCoords, riverDistance, LAKE,
} from './geography.js';
import { TAU, clamp, lerp, smoothstep, fbm2D, valueNoise3D, col, mixColor } from '../core/utils.js';
import { StaticBuilder, trs } from '../core/builder.js';

const C = {
  grassA: col('#5f8240'), grassB: col('#8aa257'), grassDry: col('#b0a066'), grassLush: col('#4d7438'),
  shore: col('#a99a75'), lakeBed: col('#4e5a52'), mud: col('#6f6a4c'), soil: col('#7c6a52'),
  rockTop: col('#c8b090'), rockOchre: col('#e2bd90'), rockSand: col('#f4dcb8'), rockRust: col('#cf8e64'),
  rockUmber: col('#a98a70'), rockSlate: col('#9a9fb6'), rockGrey: col('#c9c0b4'),
  rockDeep: col('#7c88ac'), rockBlue: col('#8d9cc2'),
};

export function buildTerrain(M) {
  const group = new THREE.Group();
  group.name = 'terrain';

  // ---------------------------------------------------------------- top surface
  const SU = 168, SV = 50;
  const pos = [], uv = [], colr = [], idx = [];
  for (let j = 0; j <= SV; j++) {
    const t = Math.pow(j / SV, 0.94);
    for (let i = 0; i <= SU; i++) {
      const th = (i / SU) * TAU;
      const R = islandRadius(th);
      const r = R * t;
      const x = Math.cos(th) * r, z = Math.sin(th) * r;
      const y = terrainHeight(x, z);
      pos.push(x, y, z);
      uv.push(x / 7.0, z / 7.0);

      // Color: painterly meadow with patches, dry ridges, muddy shore and rocky cliff lip.
      const n1 = fbm2D(x * 0.115 + 4.2, z * 0.115 + 8.1, SEED + 31, 3);
      const n2 = fbm2D(x * 0.38 + 1.7, z * 0.38 + 2.3, SEED + 47, 2);
      let c = mixColor(C.grassA, C.grassB, smoothstep(0.25, 0.75, n1));
      c = mixColor(c, C.grassLush, smoothstep(0.55, 0.85, fbm2D(x * 0.07, z * 0.07, SEED + 61, 2)) * 0.8);
      c = mixColor(c, C.grassDry, smoothstep(0.58, 0.9, n1 * 0.6 + n2 * 0.5) * 0.75);
      // subtle highlight of the observatory knoll
      const dox = x + 21.5, doz = z + 13.5;
      const hill = Math.exp(-(dox * dox + doz * doz) / (2 * 8.5 * 8.5));
      c = mixColor(c, col('#a7a760'), hill * 0.55);

      const { q } = lakeCoords(x, z);
      const rd = riverDistance(x, z).d;
      const wetProx = Math.min(q, (rd + 0.6) / 2.6);
      // muddy shore band
      c = mixColor(c, C.shore, smoothstep(2.1, 1.15, wetProx) * 0.85);
      c = mixColor(c, C.mud, smoothstep(1.15, 0.92, wetProx) * 0.8);
      // lake bed / river bed seen through water
      const underLake = smoothstep(1.02, 0.8, q);
      const underRiver = smoothstep(2.2, 1.3, rd);
      const under = Math.max(underLake, underRiver);
      c = mixColor(c, C.lakeBed, under * 0.9);
      // cliff lip soil / rock
      const lip = smoothstep(0.9, 0.995, t);
      c = mixColor(c, C.soil, lip * 0.7);
      c = mixColor(c, col('#6e6252'), smoothstep(0.965, 1.0, t) * 0.65);
      // fine tonal variation
      c.multiplyScalar(0.88 + n2 * 0.24);
      colr.push(c.r, c.g, c.b);
    }
  }
  for (let j = 0; j < SV; j++) for (let i = 0; i < SU; i++) {
    const a = j * (SU + 1) + i, b = a + 1, c = a + SU + 1, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  const top = new THREE.BufferGeometry();
  top.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  top.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  top.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3));
  top.setIndex(idx);
  top.computeVertexNormals();
  top.computeBoundingSphere();
  const topMesh = new THREE.Mesh(top, M.grass);
  topMesh.name = 'terrain:top';
  topMesh.receiveShadow = true;
  topMesh.castShadow = true;
  topMesh.matrixAutoUpdate = false;
  group.add(topMesh);

  // ---------------------------------------------------------------- rock hull
  const HU = 168, HV = 64;
  const hp = [], huv = [], hcol = [], hidx = [];
  const depthAt = (rn, th) => hullDepth(rn, th);
  for (let j = 0; j <= HV; j++) {
    const rn = 1 - j / HV;
    for (let i = 0; i <= HU; i++) {
      const th = (i / HU) * TAU;
      const R = islandRadius(th);
      const cth = Math.cos(th), sth = Math.sin(th);
      const ex = cth * R, ez = sth * R;
      const edgeRaw = terrainHeight(ex, ez);
      const edgeY = WORLD.groundY + (edgeRaw - WORLD.groundY) * smoothstep(0, 0.32, rn);
      let x = cth * R * rn, z = sth * R * rn;
      const depth = depthAt(rn, th);
      const tDepth = clamp(depth / 28, 0, 1.4);
      const damp = Math.pow(Math.sin(Math.PI * clamp(rn, 0, 1)), 0.65);
      // multi-scale rock language: buttress folds, shelves and faceted noisy relief
      const nA = fbm2D(x * 0.085 + 13, z * 0.085 - 8, SEED + 3, 3);
      const nB = fbm2D(x * 0.18 + 40, z * 0.18 + 17, SEED + 9, 3);
      // vertical buttresses / flutes that run down the cliff (depends on angle and height)
      const flute = fbm2D(th * 2.35 + 7.1 + Math.sin(th * 5.0) * 0.35, (edgeY - depth) * 0.16 + 2.2, SEED + 71, 3);
      const flute2 = fbm2D(th * 5.6 + 1.3, (edgeY - depth) * 0.22 + 5.0, SEED + 77, 2);
      let y = edgeY - depth;
      let push = ((flute - 0.5) * 8.6 + (flute2 - 0.5) * 2.8 + (nB - 0.5) * 3.2) * damp;
      // eroded strata shelves: sharp repeating ledges cut into the funnel
      const strata = Math.sin(y * 1.05 + (nA - 0.5) * 5.5 + th * 1.5);
      push += strata * 1.55 * damp;
      // chunky vertical variation (crags and overhangs)
      y += ((nB - 0.5) * 4.4 + (nA - 0.5) * 2.6) * damp;
      y += Math.sin(y * 1.6 + flute * 6.0) * 0.75 * damp;
      // slight undercut just under the grass lip, giving an overhanging cliff silhouette
      push -= 2.2 * smoothstep(0.80, 0.92, rn) * (1 - smoothstep(0.95, 1.0, rn)) * (0.35 + flute * 1.1);
      push = clamp(push, -5.2, 4.6);
      x += cth * push; z += sth * push;

      // Underside flows toward the centre bay (slightly deeper funnel)
      if (rn < 0.22) {
        const k = smoothstep(0.22, 0.0, rn);
        y -= k * 1.6;
      }
      hp.push(x, y, z);
      huv.push((i / HU) * 7.0, (edgeRaw - y) * 0.16 + rn * 1.2);

      // Strata paint: warm ochre/sand shelves near the surface, slate and indigo in the deep
      const yy = edgeRaw - y;
      const band = 0.5 + 0.5 * Math.sin(yy * 0.95 + nA * 4.0 + nB * 2.5 + th * 3.0);
      const band2 = 0.5 + 0.5 * Math.sin(yy * 0.33 + 1.7 + th * 4.0 + nA * 2.0);
      let c;
      if (band2 < 0.28) c = mixColor(C.rockUmber, C.rockRust, band);
      else if (band2 < 0.52) c = mixColor(C.rockOchre, C.rockSand, band);
      else if (band2 < 0.78) c = mixColor(C.rockSlate, C.rockUmber, band);
      else c = mixColor(C.rockGrey, C.rockOchre, band);
      // deep zones cool toward slate blue
      c = mixColor(c, C.rockDeep, smoothstep(0.45, 0.95, tDepth) * 0.72);
      c = mixColor(c, C.rockBlue, smoothstep(0.8, 1.2, tDepth) * 0.55);
      // mossy / soiled upper rim
      const rimMoss = smoothstep(0.9, 0.985, rn) * smoothstep(0.42, 0.72, nB);
      c = mixColor(c, col('#5c6440'), rimMoss * 0.65);
      // crevice darkening and facet tonal variation
      const crev = smoothstep(0.44, 0.18, flute) * 0.42;
      c.multiplyScalar((0.86 + nB * 0.34) * (1 - crev));
      hcol.push(c.r, c.g, c.b);
    }
  }
  for (let j = 0; j < HV; j++) for (let i = 0; i < HU; i++) {
    const a = j * (HU + 1) + i, b = a + 1, c = a + HU + 1, d = c + 1;
    // winding: from outer rim inward/down, outward normals required
    hidx.push(a, b, c, b, d, c);
  }
  // Fix hull winding by testing a triangle normal against radial outward direction
  {
    const a = new THREE.Vector3(hp[0], hp[1], hp[2]);
    const b = new THREE.Vector3(hp[3], hp[4], hp[5]);
    const c = new THREE.Vector3(hp[(HU + 1) * 3], hp[(HU + 1) * 3 + 1], hp[(HU + 1) * 3 + 2]);
    const n = b.clone().sub(a).cross(c.clone().sub(a));
    if (n.x * 1 + n.z * 0 < 0) {
      // first row points outward on +X side; if normal points inward, flip all
      for (let k = 0; k < hidx.length; k += 3) { const tmp = hidx[k + 1]; hidx[k + 1] = hidx[k + 2]; hidx[k + 2] = tmp; }
    }
  }
  const hull = new THREE.BufferGeometry();
  hull.setAttribute('position', new THREE.Float32BufferAttribute(hp, 3));
  hull.setAttribute('uv', new THREE.Float32BufferAttribute(huv, 2));
  hull.setAttribute('color', new THREE.Float32BufferAttribute(hcol, 3));
  hull.setIndex(hidx);
  hull.computeVertexNormals();
  hull.computeBoundingSphere();
  const hullMat = M.rock.clone();
  hullMat.flatShading = true;
  hullMat.vertexColors = true;
  hullMat.needsUpdate = true;
  const hullMesh = new THREE.Mesh(hull, hullMat);
  hullMesh.name = 'terrain:hull';
  hullMesh.castShadow = true;
  hullMesh.receiveShadow = true;
  hullMesh.matrixAutoUpdate = false;
  group.add(hullMesh);

  // ---------------------------------------------------------------- hanging crags & rim outcrops
  const b = new StaticBuilder(M);
  const rng = /* deterministic tetrahedral-ish hash rng */ (() => {
    let s = (SEED ^ 0x9e37) >>> 0;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  })();
  const tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler(), tmpM = new THREE.Matrix4(), tmpV = new THREE.Vector3(), tmpS = new THREE.Vector3();
  // hanging crags under the belly ring, avoiding the central engine bay
  for (let k = 0; k < 62; k++) {
    const th = rng() * TAU;
    const rn = 0.52 + rng() * 0.38;
    const R = islandRadius(th);
    const x = Math.cos(th) * R * rn, z = Math.sin(th) * R * rn;
    // compute hull y at this spot
    const edgeRaw = terrainHeight(Math.cos(th) * R, Math.sin(th) * R);
    const depth = hullDepth(rn, th);
    const damp = Math.sin(Math.PI * rn);
    const y = edgeRaw - depth + (rng() - 0.5) * 2.0 * damp;
    const len = 5.0 + rng() * 10.5;
    const rad = 1.3 + rng() * 2.5;
    const geo = new THREE.ConeGeometry(rad, len, 5 + Math.floor(rng() * 3), 3, false);
    // jitter vertices for a fractured look
    const pa = geo.attributes.position;
    for (let v = 0; v < pa.count; v++) {
      pa.setXYZ(v, pa.getX(v) * (0.75 + rng() * 0.5), pa.getY(v) * (0.85 + rng() * 0.3), pa.getZ(v) * (0.75 + rng() * 0.5));
    }
    geo.computeVertexNormals();
    tmpE.set(Math.PI + (rng() - 0.5) * 0.45, rng() * TAU, (rng() - 0.5) * 0.45, 'YXZ');
    tmpQ.setFromEuler(tmpE);
    tmpV.set(x * 0.97, y - len * 0.18, z * 0.97);
    tmpS.set(1, 1, 1);
    tmpM.compose(tmpV, tmpQ, tmpS);
    b.add(geo, 'rockPlain', tmpM);
  }
  // protruding rim shelves and boulders around the cliff edge
  for (let k = 0; k < 30; k++) {
    const th = rng() * TAU;
    const R = islandRadius(th);
    const rn = 0.9 + rng() * 0.075;
    const x = Math.cos(th) * R * rn, z = Math.sin(th) * R * rn;
    const edgeRaw = terrainHeight(Math.cos(th) * R, Math.sin(th) * R);
    const depth = hullDepth(rn, th);
    const geo = new THREE.IcosahedronGeometry(1.4 + rng() * 2.3, 1);
    const pa = geo.attributes.position;
    for (let v = 0; v < pa.count; v++) {
      const nx = pa.getX(v), ny = pa.getY(v), nz = pa.getZ(v);
      const d = 0.78 + rng() * 0.42;
      pa.setXYZ(v, nx * d * 1.25, ny * d * 0.85, nz * d);
    }
    geo.computeVertexNormals();
    tmpE.set(rng() * 0.5, rng() * TAU, rng() * 0.5, 'YXZ');
    tmpQ.setFromEuler(tmpE);
    tmpV.set(x, edgeRaw - depth * (0.55 + rng() * 0.3) + 0.4, z);
    tmpM.compose(tmpV, tmpQ, tmpS.set(1, 1, 1));
    b.add(geo, 'rockPlain', tmpM);
  }
  const crags = b.build('crags');
  group.add(crags);

  return group;
}
