import * as THREE from 'three';
import { createRNG } from '../core/rng.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTexture(canvas, { repeatX = 1, repeatY = 1, srgb = true, wrap = THREE.RepeatWrapping } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = wrap;
  tex.wrapT = wrap;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createBrushedMetalMaps(baseHex, streakHex, seed = 101) {
  const size = 256;
  const rng = createRNG(seed);
  const cMap = makeCanvas(size, size);
  const ctx = cMap.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  const rMap = makeCanvas(size, size);
  const rctx = rMap.getContext('2d');
  rctx.fillStyle = '#585858';
  rctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 620; i++) {
    const y = rng.range(0, size);
    const len = rng.range(30, 140);
    const x = rng.range(-20, size);
    const a = rng.range(0.03, 0.14);
    ctx.strokeStyle = i % 2 === 0 ? streakHex : 'rgba(20,16,12,0.12)';
    ctx.globalAlpha = a;
    ctx.lineWidth = rng.range(0.6, 1.8);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + rng.signed() * 1.4);
    ctx.stroke();

    const g = Math.floor(rng.range(65, 130));
    rctx.strokeStyle = `rgb(${g},${g},${g})`;
    rctx.globalAlpha = 0.25;
    rctx.beginPath();
    rctx.moveTo(x, y);
    rctx.lineTo(x + len, y);
    rctx.stroke();
  }
  ctx.globalAlpha = 1;
  rctx.globalAlpha = 1;

  for (let i = 0; i < 90; i++) {
    const x = rng.range(0, size);
    const y = rng.range(0, size);
    const rad = rng.range(2, 10);
    const grad = ctx.createRadialGradient(x, y, 0, x, y, rad);
    grad.addColorStop(0, 'rgba(30,22,14,0.08)');
    grad.addColorStop(1, 'rgba(30,22,14,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }

  return {
    map: finalizeTexture(cMap, { srgb: true }),
    roughnessMap: finalizeTexture(rMap, { srgb: false }),
    bumpMap: finalizeTexture(rMap, { srgb: false })
  };
}

export function createStoneAshlarMaps(baseHex = '#9b9183', mortarHex = '#5f584e', seed = 202) {
  const size = 256;
  const rng = createRNG(seed);
  const cMap = makeCanvas(size, size);
  const ctx = cMap.getContext('2d');
  const bMap = makeCanvas(size, size);
  const bctx = bMap.getContext('2d');

  ctx.fillStyle = mortarHex;
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#202020';
  bctx.fillRect(0, 0, size, size);

  const rows = 8;
  const rowH = size / rows;
  const baseCol = new THREE.Color(baseHex);

  for (let r = 0; r < rows; r++) {
    const cols = 4;
    const offset = (r % 2) * (size / cols / 2);
    for (let c = -1; c <= cols; c++) {
      const w = size / cols;
      const x = c * w + offset + 2;
      const y = r * rowH + 2;
      const shade = rng.range(-0.08, 0.08);
      const col = baseCol.clone().offsetHSL(rng.range(-0.015, 0.015), rng.range(-0.04, 0.04), shade);
      ctx.fillStyle = `#${col.getHexString()}`;
      ctx.fillRect(x, y, w - 4, rowH - 4);

      const bv = Math.floor(rng.range(165, 225));
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(x, y, w - 4, rowH - 4);

      ctx.strokeStyle = 'rgba(255,248,232,0.14)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, w - 5, rowH - 5);
    }
  }

  for (let i = 0; i < 450; i++) {
    const x = rng.range(0, size);
    const y = rng.range(0, size);
    const a = rng.range(0.04, 0.14);
    ctx.fillStyle = rng.chance(0.5) ? `rgba(255,250,240,${a})` : `rgba(38,32,26,${a})`;
    ctx.fillRect(x, y, rng.range(1, 3), rng.range(1, 3));
  }

  return {
    map: finalizeTexture(cMap, { repeatX: 2, repeatY: 2, srgb: true }),
    bumpMap: finalizeTexture(bMap, { repeatX: 2, repeatY: 2, srgb: false })
  };
}

export function createRoofTileMaps(baseHex = '#9c4e38', seed = 303) {
  const size = 256;
  const rng = createRNG(seed);
  const cMap = makeCanvas(size, size);
  const ctx = cMap.getContext('2d');
  const bMap = makeCanvas(size, size);
  const bctx = bMap.getContext('2d');
  const baseCol = new THREE.Color(baseHex);

  ctx.fillStyle = '#33241d';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#1d1d1d';
  bctx.fillRect(0, 0, size, size);

  const rows = 10;
  const cols = 8;
  const rh = size / rows;
  const cw = size / cols;

  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const cx = c * cw + off + cw * 0.5;
      const cy = r * rh + rh * 0.55;
      const col = baseCol.clone().offsetHSL(rng.range(-0.02, 0.02), rng.range(-0.05, 0.05), rng.range(-0.09, 0.07));

      ctx.fillStyle = `#${col.getHexString()}`;
      ctx.beginPath();
      ctx.moveTo(cx - cw * 0.48, cy - rh * 0.55);
      ctx.lineTo(cx + cw * 0.48, cy - rh * 0.55);
      ctx.lineTo(cx + cw * 0.48, cy + rh * 0.15);
      ctx.quadraticCurveTo(cx, cy + rh * 0.72, cx - cw * 0.48, cy + rh * 0.15);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(255,240,220,0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - cw * 0.4, cy + rh * 0.1);
      ctx.quadraticCurveTo(cx, cy + rh * 0.58, cx + cw * 0.4, cy + rh * 0.1);
      ctx.stroke();

      const bv = Math.floor(rng.range(150, 235));
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.beginPath();
      bctx.arc(cx, cy - rh * 0.05, cw * 0.46, 0, Math.PI * 2);
      bctx.fill();
    }
  }

  return {
    map: finalizeTexture(cMap, { repeatX: 2, repeatY: 2, srgb: true }),
    bumpMap: finalizeTexture(bMap, { repeatX: 2, repeatY: 2, srgb: false })
  };
}

export function createWoodPlankMaps(baseHex = '#725036', seed = 404) {
  const size = 256;
  const rng = createRNG(seed);
  const cMap = makeCanvas(size, size);
  const ctx = cMap.getContext('2d');
  const bMap = makeCanvas(size, size);
  const bctx = bMap.getContext('2d');
  const baseCol = new THREE.Color(baseHex);

  const planks = 6;
  const ph = size / planks;
  for (let p = 0; p < planks; p++) {
    const col = baseCol.clone().offsetHSL(rng.range(-0.015, 0.015), rng.range(-0.04, 0.04), rng.range(-0.07, 0.06));
    ctx.fillStyle = `#${col.getHexString()}`;
    ctx.fillRect(0, p * ph, size, ph - 1.5);
    ctx.fillStyle = '#2d1e13';
    ctx.fillRect(0, (p + 1) * ph - 1.5, size, 1.5);

    const bv = Math.floor(rng.range(140, 210));
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(0, p * ph, size, ph - 2);
    bctx.fillStyle = '#252525';
    bctx.fillRect(0, (p + 1) * ph - 2, size, 2);

    for (let g = 0; g < 18; g++) {
      const y = p * ph + rng.range(2, ph - 3);
      ctx.strokeStyle = g % 2 === 0 ? 'rgba(32,18,8,0.16)' : 'rgba(230,185,140,0.08)';
      ctx.lineWidth = rng.range(0.6, 1.5);
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 32; x <= size; x += 32) {
        ctx.lineTo(x, y + Math.sin(x * 0.04 + g) * 1.4);
      }
      ctx.stroke();
    }
  }

  return {
    map: finalizeTexture(cMap, { repeatX: 2, repeatY: 2, srgb: true }),
    bumpMap: finalizeTexture(bMap, { repeatX: 2, repeatY: 2, srgb: false })
  };
}

export function createClockFaceTexture() {
  const size = 512;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 240);
  grad.addColorStop(0, '#fff7e2');
  grad.addColorStop(0.72, '#f2e4c4');
  grad.addColorStop(0.92, '#d8c39b');
  grad.addColorStop(1, '#7a5d34');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, 250, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#3b2e1e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, 232, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#8b6830';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 212, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#3b2e1e';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 146, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = 'rgba(139, 104, 48, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 24; i++) {
    ctx.rotate(Math.PI / 12);
    ctx.beginPath();
    ctx.moveTo(28, 0);
    ctx.lineTo(138, 0);
    ctx.stroke();
  }
  ctx.restore();

  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const isHour = i % 5 === 0;
    const r0 = isHour ? 204 : 216;
    const r1 = 228;
    ctx.strokeStyle = '#261d14';
    ctx.lineWidth = isHour ? 4.5 : 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.stroke();
  }

  const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  ctx.fillStyle = '#201810';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const rx = cx + Math.cos(a) * 176;
    const ry = cy + Math.sin(a) * 176;
    ctx.save();
    ctx.translate(rx, ry);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(numerals[i], 0, 0);
    ctx.restore();
  }

  ctx.fillStyle = '#99702d';
  ctx.beginPath();
  ctx.arc(cx, cy, 18, 0, Math.PI * 2);
  ctx.fill();

  return finalizeTexture(c, { srgb: true, wrap: THREE.ClampToEdgeWrapping });
}

export function createBeltTexture() {
  const c = makeCanvas(256, 64);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#473022';
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = '#5c3f2c';
  ctx.fillRect(0, 6, 256, 52);
  for (let x = 0; x < 256; x += 32) {
    ctx.fillStyle = '#b98f4d';
    ctx.fillRect(x + 12, 12, 5, 40);
    ctx.fillStyle = '#2d1c12';
    ctx.fillRect(x, 0, 4, 64);
    ctx.fillStyle = '#d9b574';
    ctx.beginPath();
    ctx.arc(x + 14.5, 16, 2.5, 0, Math.PI * 2);
    ctx.arc(x + 14.5, 48, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  return finalizeTexture(c, { repeatX: 6, repeatY: 1, srgb: true });
}

export function createSoftGlowTexture(inner = 'rgba(255,245,220,1)', mid = 'rgba(255,220,165,0.4)') {
  const size = 128;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.35, mid);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return finalizeTexture(c, { srgb: true, wrap: THREE.ClampToEdgeWrapping });
}

export function createFabricStripeTexture(colA = '#b64638', colB = '#f0e5cc') {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  for (let x = 0; x < 128; x += 16) {
    ctx.fillStyle = (x / 16) % 2 === 0 ? colA : colB;
    ctx.fillRect(x, 0, 16, 128);
  }
  ctx.fillStyle = 'rgba(25,20,16,0.08)';
  for (let y = 0; y < 128; y += 4) ctx.fillRect(0, y, 128, 1);
  return finalizeTexture(c, { srgb: true });
}

export function createStuccoTexture(baseHex = '#e6dac3', seed = 505) {
  const size = 256;
  const rng = createRNG(seed);
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 600; i++) {
    const x = rng.range(0, size);
    const y = rng.range(0, size);
    const r = rng.range(1.5, 8);
    ctx.fillStyle = rng.chance(0.5)
      ? `rgba(255,250,240,${rng.range(0.03, 0.08)})`
      : `rgba(110,92,68,${rng.range(0.03, 0.09)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  return finalizeTexture(c, { srgb: true });
}

export function createCobbleTexture(seed = 606) {
  const size = 256;
  const rng = createRNG(seed);
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5c544a';
  ctx.fillRect(0, 0, size, size);
  for (let r = 0; r < 10; r++) {
    for (let k = 0; k < 10; k++) {
      const cx = (k + (r % 2) * 0.5) * 25.6;
      const cy = r * 25.6 + 12;
      const v = Math.floor(rng.range(128, 175));
      ctx.fillStyle = `rgb(${v},${v - 8},${v - 18})`;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rng.range(9, 11.5), rng.range(7.5, 10), rng.signed() * 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return finalizeTexture(c, { repeatX: 3, repeatY: 3, srgb: true });
}
