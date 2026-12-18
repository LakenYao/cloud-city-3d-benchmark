import * as THREE from 'three';

/**
 * Generates an extruded spur gear with mathematically exact pitch radius:
 *   Rp = (module * teeth) / 2
 * Addendum = 0.85 * module, Dedendum = 1.12 * module
 * Tooth #0 centerline is aligned along +X (angle = 0).
 */
export function createGearGeometry({
  teeth = 16,
  module = 0.42,
  thickness = 0.65,
  boreRadius = 0.45,
  spokeCount = 5,
  spokeRatio = 0.64,
  bevelSize = 0.04,
  bevelThickness = 0.04
} = {}) {
  const pitchR = (module * teeth) / 2;
  const outerR = pitchR + 0.86 * module;
  const rootR = Math.max(boreRadius + module * 0.6, pitchR - 1.12 * module);

  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;

  // Tooth profile centered around angle i * step
  const halfRoot = step * 0.30;
  const halfPitch = step * 0.24;
  const halfTip = step * 0.16;

  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const p0 = a - step * 0.5;
    const p1 = a - halfRoot;
    const p2 = a - halfPitch;
    const p3 = a - halfTip;
    const p4 = a + halfTip;
    const p5 = a + halfPitch;
    const p6 = a + halfRoot;

    if (i === 0) {
      shape.moveTo(Math.cos(p0) * rootR, Math.sin(p0) * rootR);
    } else {
      shape.lineTo(Math.cos(p0) * rootR, Math.sin(p0) * rootR);
    }
    shape.lineTo(Math.cos(p1) * rootR, Math.sin(p1) * rootR);
    shape.lineTo(Math.cos(p2) * pitchR, Math.sin(p2) * pitchR);
    shape.lineTo(Math.cos(p3) * outerR, Math.sin(p3) * outerR);
    shape.lineTo(Math.cos(p4) * outerR, Math.sin(p4) * outerR);
    shape.lineTo(Math.cos(p5) * pitchR, Math.sin(p5) * pitchR);
    shape.lineTo(Math.cos(p6) * rootR, Math.sin(p6) * rootR);
  }
  shape.closePath();

  // Central bore hole
  if (boreRadius > 0.05) {
    const bore = new THREE.Path();
    bore.absarc(0, 0, boreRadius, 0, Math.PI * 2, true);
    shape.holes.push(bore);
  }

  // Lightening spokes/cutouts for gears large enough
  const innerSpokeR = Math.max(boreRadius + module * 0.85, pitchR * 0.32);
  const outerSpokeR = rootR - module * 1.15;
  if (spokeCount >= 3 && outerSpokeR - innerSpokeR > module * 1.35) {
    const sector = (Math.PI * 2) / spokeCount;
    const holeHalf = sector * 0.34;
    for (let s = 0; s < spokeCount; s++) {
      const ca = s * sector;
      const hole = new THREE.Path();
      const segs = 6;
      const a0 = ca - holeHalf;
      const a1 = ca + holeHalf;
      hole.moveTo(Math.cos(a0) * innerSpokeR, Math.sin(a0) * innerSpokeR);
      for (let k = 0; k <= segs; k++) {
        const t = k / segs;
        const ang = a0 + (a1 - a0) * t;
        hole.lineTo(Math.cos(ang) * outerSpokeR, Math.sin(ang) * outerSpokeR);
      }
      for (let k = segs; k >= 0; k--) {
        const t = k / segs;
        const ang = a0 + (a1 - a0) * t;
        hole.lineTo(Math.cos(ang) * innerSpokeR, Math.sin(ang) * innerSpokeR);
      }
      hole.closePath();
      shape.holes.push(hole);
    }
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize,
    bevelThickness
  });
  geo.center();
  // Rotate so gear axis is +Y by default (horizontal gear plane XZ)
  geo.rotateX(Math.PI / 2);
  return { geometry: geo, pitchRadius: pitchR, outerRadius: outerR, rootRadius: rootR };
}

/**
 * Generates an extruded internal ring gear (teeth pointing inward).
 */
export function createRingGearGeometry({
  teeth = 36,
  module = 0.38,
  thickness = 0.72,
  wallThickness = 1.15
} = {}) {
  const pitchR = (module * teeth) / 2;
  const outerR = pitchR + 1.1 * module + wallThickness;
  const rootR = pitchR + 0.9 * module;
  const tipR = pitchR - 0.8 * module;

  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);

  const hole = new THREE.Path();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const p0 = a - step * 0.5;
    const p1 = a - step * 0.28;
    const p2 = a - step * 0.17;
    const p3 = a + step * 0.17;
    const p4 = a + step * 0.28;
    if (i === 0) hole.moveTo(Math.cos(p0) * rootR, Math.sin(p0) * rootR);
    else hole.lineTo(Math.cos(p0) * rootR, Math.sin(p0) * rootR);
    hole.lineTo(Math.cos(p1) * rootR, Math.sin(p1) * rootR);
    hole.lineTo(Math.cos(p2) * tipR, Math.sin(p2) * tipR);
    hole.lineTo(Math.cos(p3) * tipR, Math.sin(p3) * tipR);
    hole.lineTo(Math.cos(p4) * rootR, Math.sin(p4) * rootR);
  }
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSize: 0.04,
    bevelThickness: 0.04,
    bevelSegments: 2
  });
  geo.center();
  geo.rotateX(Math.PI / 2);
  return { geometry: geo, pitchRadius: pitchR, outerRadius: outerR };
}

/**
 * Generates a grooved pulley via LatheGeometry (axis Y).
 */
export function createPulleyGeometry(radius = 2.0, width = 0.72) {
  const hw = width / 2;
  const pts = [
    new THREE.Vector2(0.28, -hw),
    new THREE.Vector2(radius, -hw),
    new THREE.Vector2(radius, -hw * 0.65),
    new THREE.Vector2(radius - 0.22, -hw * 0.45),
    new THREE.Vector2(radius - 0.22, hw * 0.45),
    new THREE.Vector2(radius, hw * 0.65),
    new THREE.Vector2(radius, hw),
    new THREE.Vector2(0.28, hw)
  ];
  return new THREE.LatheGeometry(pts, 32);
}

/**
 * Creates a closed tangent belt loop wrapping two circles of equal or near-equal radius.
 */
export function createBeltLoopGeometry(pA, rA, pB, rB, width = 0.46, thickness = 0.09) {
  const dx = pB.x - pA.x;
  const dz = pB.z - pA.z;
  const d = Math.hypot(dx, dz);
  const baseAngle = Math.atan2(dz, dx);
  const diff = THREE.MathUtils.clamp((rA - rB) / d, -0.95, 0.95);
  const alpha = Math.acos(diff);

  const pts = [];
  const arcSegs = 16;
  // Arc around A (stop before duplicate point where arc B begins)
  for (let i = 0; i < arcSegs; i++) {
    const t = i / arcSegs;
    const ang = baseAngle + alpha + t * (Math.PI * 2 - 2 * alpha);
    pts.push(new THREE.Vector3(pA.x + Math.cos(ang) * rA, pA.y, pA.z + Math.sin(ang) * rA));
  }
  // Arc around B
  for (let i = 0; i < arcSegs; i++) {
    const t = i / arcSegs;
    const ang = baseAngle - alpha + t * (2 * alpha);
    pts.push(new THREE.Vector3(pB.x + Math.cos(ang) * rB, pB.y, pB.z + Math.sin(ang) * rB));
  }

  const curve = new THREE.CatmullRomCurve3(pts, true);
  const tubularSegs = 80;
  const sampled = curve.getPoints(tubularSegs);
  const positions = [];
  const uvs = [];
  const indices = [];
  const hw = width / 2;
  const ht = thickness / 2;

  for (let i = 0; i <= tubularSegs; i++) {
    const p = sampled[i % tubularSegs];
    const pNext = sampled[(i + 1) % tubularSegs];
    const tan = new THREE.Vector3().subVectors(pNext, p).normalize();
    const out = new THREE.Vector3(tan.z, 0, -tan.x).normalize();

    const v0 = p.clone().addScaledVector(out, -ht).add(new THREE.Vector3(0, -hw, 0));
    const v1 = p.clone().addScaledVector(out, ht).add(new THREE.Vector3(0, -hw, 0));
    const v2 = p.clone().addScaledVector(out, ht).add(new THREE.Vector3(0, hw, 0));
    const v3 = p.clone().addScaledVector(out, -ht).add(new THREE.Vector3(0, hw, 0));

    const u = i / tubularSegs;
    positions.push(
      v0.x, v0.y, v0.z,
      v1.x, v1.y, v1.z,
      v2.x, v2.y, v2.z,
      v3.x, v3.y, v3.z
    );
    uvs.push(u, 0, u, 0.25, u, 0.75, u, 1);

    if (i < tubularSegs) {
      const a = i * 4;
      const b = (i + 1) * 4;
      // 4 faces around cross-section
      for (let f = 0; f < 4; f++) {
        const fn = (f + 1) % 4;
        indices.push(a + f, b + f, b + fn, a + f, b + fn, a + fn);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a helical coil spring around Y axis.
 */
export function createSpringGeometry(radius = 0.45, height = 2.4, coils = 6, wireRadius = 0.085) {
  const pts = [];
  const total = coils * 16;
  for (let i = 0; i <= total; i++) {
    const t = i / total;
    const a = t * coils * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * radius, (t - 0.5) * height, Math.sin(a) * radius));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, total, wireRadius, 8, false);
}

/**
 * Generates a sculpted curved propeller / turbine blade (pointing along +X).
 */
export function createPropBladeGeometry(length = 3.2, maxWidth = 0.88, twist = 0.48) {
  const segL = 12;
  const segW = 4;
  const positions = [];
  const indices = [];

  for (let i = 0; i <= segL; i++) {
    const u = THREE.MathUtils.clamp(i / segL, 0, 1);
    const x = 0.3 + u * length;
    const width = maxWidth * Math.sin(Math.pow(u, 0.72) * Math.PI * 0.92 + 0.08);
    const angle = twist * (1 - u * 0.65);
    const thick = (1 - u * 0.65) * 0.09;
    const ca = Math.cos(angle);
    const sa = Math.sin(angle);

    for (let j = 0; j <= segW; j++) {
      const v = j / segW - 0.5;
      const zLocal = v * width;
      const camber = Math.cos(v * Math.PI) * thick;
      const y = zLocal * sa + camber * ca;
      const z = zLocal * ca - camber * sa;
      positions.push(x, y, z);
    }
  }
  const stride = segW + 1;
  for (let i = 0; i < segL; i++) {
    for (let j = 0; j < segW; j++) {
      const a = i * stride + j;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Adds an instanced ring of rivets/bolts around a Y-axis circle.
 */
export function createRivetRing(radius, count, y, size = 0.1, material) {
  const geo = new THREE.CylinderGeometry(size, size * 1.15, size * 0.85, 6);
  const inst = new THREE.InstancedMesh(geo, material, count);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * radius, y, Math.sin(a) * radius);
    dummy.rotation.set(0, -a, 0);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);
  }
  inst.instanceMatrix.needsUpdate = true;
  return inst;
}

/**
 * Creates a rounded-top stone arch geometry (extruded along Z).
 */
export function createArchGeometry(outerW = 4.2, outerH = 5.0, innerR = 1.4, depth = 1.1) {
  const shape = new THREE.Shape();
  const hw = outerW / 2;
  shape.moveTo(-hw, 0);
  shape.lineTo(hw, 0);
  shape.lineTo(hw, outerH);
  shape.lineTo(-hw, outerH);
  shape.closePath();

  const hole = new THREE.Path();
  const archSpringY = outerH * 0.44;
  hole.moveTo(-innerR, 0);
  hole.lineTo(-innerR, archSpringY);
  hole.absarc(0, archSpringY, innerR, Math.PI, 0, true);
  hole.lineTo(innerR, 0);
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: 0.06,
    bevelThickness: 0.06,
    bevelSegments: 2
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

/**
 * Creates a pipe mesh following a 3D Catmull-Rom spline with optional flange collars.
 */
export function createPipeAlongPoints(points, radius = 0.24, material, flangeMaterial = null, tubularSegs = 28) {
  const group = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, tubularSegs, radius, 12, false);
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  if (flangeMaterial) {
    const fGeo = new THREE.CylinderGeometry(radius * 1.45, radius * 1.45, radius * 0.6, 12);
    const up = new THREE.Vector3(0, 1, 0);
    [0.08, 0.5, 0.92].forEach((t) => {
      const p = curve.getPointAt(t);
      const tan = curve.getTangentAt(t);
      const flange = new THREE.Mesh(fGeo, flangeMaterial);
      flange.position.copy(p);
      flange.quaternion.setFromUnitVectors(up, tan);
      group.add(flange);
    });
  }
  return group;
}

/**
 * Creates an onion/Victorian dome using LatheGeometry.
 */
export function createOnionDomeGeometry(radius = 2.6, height = 4.6, segments = 24) {
  const pts = [];
  const steps = 20;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    let r;
    if (t < 0.28) {
      r = radius * (0.86 + Math.sin((t / 0.28) * Math.PI * 0.5) * 0.22);
    } else {
      const u = THREE.MathUtils.clamp((t - 0.28) / 0.72, 0, 1);
      r = radius * 1.08 * Math.pow(Math.max(0, 1 - u), 1.38) * (1 + 0.14 * Math.sin(u * Math.PI));
    }
    pts.push(new THREE.Vector2(Math.max(0.02, r), t * height));
  }
  return new THREE.LatheGeometry(pts, segments);
}

/**
 * Creates a tapered Victorian roof spire or hipped pyramid with curved eaves.
 */
export function createCurvedRoofCone(radius = 3.2, height = 3.4, sides = 8) {
  const geo = new THREE.ConeGeometry(radius, height, sides, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const t = THREE.MathUtils.clamp((height * 0.5 - y) / height, 0, 1); // 0 at tip, 1 at base
    const flare = 1 + Math.pow(t, 2.2) * 0.26;
    pos.setX(i, pos.getX(i) * flare);
    pos.setZ(i, pos.getZ(i) * flare);
  }
  geo.computeVertexNormals();
  return geo;
}
