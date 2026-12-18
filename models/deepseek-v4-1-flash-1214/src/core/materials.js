// Procedural textures and the shared PBR material library.
// Everything is drawn at runtime on canvases — no image assets are shipped.
import * as THREE from 'three';
import { clamp, lerp, mulberry32, TAU } from './utils.js';

function mkCanvas(w, h = w) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function texFromCanvas(canvas, { srgb = true, repeat = [1, 1], anisotropy = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = anisotropy;
  t.needsUpdate = true;
  return t;
}

// Derive a tangent-space normal map from a grayscale height canvas.
export function normalFromHeight(heightCanvas, strength = 2.0) {
  const w = heightCanvas.width, h = heightCanvas.height;
  const src = heightCanvas.getContext('2d').getImageData(0, 0, w, h).data;
  const out = new Uint8Array(w * h * 4);
  const H = (x, y) => {
    x = ((x % w) + w) % w; y = ((y % h) + h) % h;
    return src[(y * w + x) * 4] / 255;
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (H(x + 1, y) - H(x - 1, y)) * strength;
      const dy = (H(x, y + 1) - H(x, y - 1)) * strength;
      let nx = -dx, ny = dy, nz = 1;
      const l = Math.hypot(nx, ny, nz);
      nx /= l; ny /= l; nz /= l;
      const i = (y * w + x) * 4;
      out[i] = (nx * 0.5 + 0.5) * 255;
      out[i + 1] = (ny * 0.5 + 0.5) * 255;
      out[i + 2] = (nz * 0.5 + 0.5) * 255;
      out[i + 3] = 255;
    }
  }
  const t = new THREE.DataTexture(out, w, h, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.NoColorSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

function addSpeckle(ctx, size, count, rnd, colors, alpha = 0.15, rMin = 0.5, rMax = 2) {
  for (let i = 0; i < count; i++) {
    ctx.globalAlpha = alpha * (0.35 + rnd() * 0.65);
    ctx.fillStyle = colors[Math.floor(rnd() * colors.length)];
    const x = rnd() * size, y = rnd() * size, r = lerp(rMin, rMax, rnd());
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

// --- Stone wall --------------------------------------------------------------------
function makeStoneWall(seed) {
  const S = 512, rnd = mulberry32(seed);
  const c = mkCanvas(S), ctx = c.getContext('2d');
  const hc = mkCanvas(S), h = hc.getContext('2d');
  ctx.fillStyle = '#8a7c69'; ctx.fillRect(0, 0, S, S);
  h.fillStyle = '#2a2a2a'; h.fillRect(0, 0, S, S);
  const rows = 6, rowH = S / rows, cols = 4, bw = S / cols;
  const palette = ['#d8c8aa', '#cfbea0', '#dccdb1', '#c8b696', '#d4c2a4', '#e0d2b8', '#c3b192'];
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (bw / 2) - (r % 2 ? bw : 0);
    for (let i = 0; i < cols + (r % 2 ? 2 : 1); i++) {
      const x = off + i * bw;
      const y = r * rowH;
      const g = 0.86 + rnd() * 0.14;
      const base = palette[Math.floor(rnd() * palette.length)];
      ctx.fillStyle = base;
      ctx.globalAlpha = 0.96;
      ctx.beginPath(); ctx.roundRect(x + 3, y + 3, bw - 6, rowH - 6, 5); ctx.fill();
      ctx.globalAlpha = 1;
      // subtle lighting gradient on each ashlar
      const grad = ctx.createLinearGradient(x, y, x, y + rowH);
      grad.addColorStop(0, 'rgba(255,255,255,0.16)'); grad.addColorStop(1, 'rgba(50,35,20,0.12)');
      ctx.fillStyle = grad; ctx.fillRect(x + 4, y + 4, bw - 8, rowH - 8);
      ctx.globalAlpha = 0.25;
      for (let k = 0; k < 10; k++) {
        ctx.fillStyle = rnd() > 0.5 ? '#f4e7cf' : '#7a6c5a';
        ctx.fillRect(x + 5 + rnd() * (bw - 14), y + 5 + rnd() * (rowH - 10), 2 + rnd() * 12, 1 + rnd() * 2);
      }
      ctx.globalAlpha = 1;
      // height
      const hv = Math.floor(160 + g * 70);
      h.fillStyle = `rgb(${hv},${hv},${hv})`;
      h.beginPath(); h.roundRect(x + 4, y + 4, bw - 8, rowH - 8, 6); h.fill();
    }
  }
  // grime patches
  addSpeckle(ctx, S, 500, rnd, ['#6f6252', '#f1e2c8', '#8f816c'], 0.12, 0.6, 2.2);
  const grime = ctx.createLinearGradient(0, S * 0.6, 0, S);
  grime.addColorStop(0, 'rgba(70,55,40,0)'); grime.addColorStop(1, 'rgba(70,55,40,0.16)');
  ctx.fillStyle = grime; ctx.fillRect(0, 0, S, S);
  return { map: texFromCanvas(c), normalMap: normalFromHeight(hc, 2.6) };
}

// --- Plaster -----------------------------------------------------------------------
function makePlaster(seed) {
  const S = 256, rnd = mulberry32(seed);
  const c = mkCanvas(S), ctx = c.getContext('2d');
  const hc = mkCanvas(S), h = hc.getContext('2d');
  ctx.fillStyle = '#e9e2d6'; ctx.fillRect(0, 0, S, S);
  h.fillStyle = '#808080'; h.fillRect(0, 0, S, S);
  for (let i = 0; i < 260; i++) {
    const x = rnd() * S, y = rnd() * S, r = 8 + rnd() * 36;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const dark = rnd() > 0.5;
    g.addColorStop(0, dark ? 'rgba(130,110,90,0.10)' : 'rgba(255,250,240,0.14)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    const hg = h.createRadialGradient(x, y, 0, x, y, r);
    hg.addColorStop(0, dark ? 'rgba(40,40,40,0.12)' : 'rgba(220,220,220,0.12)'); hg.addColorStop(1, 'rgba(128,128,128,0)');
    h.fillStyle = hg; h.fillRect(x - r, y - r, r * 2, r * 2);
  }
  addSpeckle(ctx, S, 200, rnd, ['#a99b87', '#fff8ea'], 0.08, 0.4, 1.2);
  return { map: texFromCanvas(c), normalMap: normalFromHeight(hc, 1.0) };
}

// --- Grass / meadow ----------------------------------------------------------------
function makeGrass(seed) {
  const S = 512, rnd = mulberry32(seed);
  const c = mkCanvas(S), ctx = c.getContext('2d');
  ctx.fillStyle = '#8fa262'; ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 90; i++) {
    const x = rnd() * S, y = rnd() * S, r = 20 + rnd() * 70;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const light = rnd() > 0.45;
    g.addColorStop(0, light ? 'rgba(190,200,120,0.22)' : 'rgba(72,96,50,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 9000; i++) {
    const x = rnd() * S, y = rnd() * S, len = 2 + rnd() * 6, a = -Math.PI / 2 + (rnd() - 0.5) * 1.1;
    ctx.strokeStyle = ['#6f8a48', '#a8b56c', '#7e9a52', '#c1c37d', '#5e7b40', '#d7d493'][Math.floor(rnd() * 6)];
    ctx.globalAlpha = 0.25 + rnd() * 0.45;
    ctx.lineWidth = 0.6 + rnd() * 0.9;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // tiny wildflowers baked into distance texture
  addSpeckle(ctx, S, 130, rnd, ['#f4e6ba', '#f0c6cf', '#f5f0da', '#e6c25b'], 0.65, 0.8, 1.8);
  return texFromCanvas(c);
}

// --- Rock / strata -----------------------------------------------------------------
function makeRock(seed) {
  const S = 512, rnd = mulberry32(seed);
  const c = mkCanvas(S), ctx = c.getContext('2d');
  const hc = mkCanvas(S), h = hc.getContext('2d');
  ctx.fillStyle = '#b5aa99'; ctx.fillRect(0, 0, S, S);
  h.fillStyle = '#808080'; h.fillRect(0, 0, S, S);
  for (let y = 0; y < S; y += 2) {
    const band = Math.sin(y * 0.045 + Math.sin(y * 0.013) * 2.4) * 0.5 + 0.5;
    const n = rnd();
    ctx.fillStyle = `rgba(${Math.floor(120 + band * 70 + n * 20)},${Math.floor(108 + band * 60 + n * 15)},${Math.floor(92 + band * 50)},0.24)`;
    ctx.fillRect(0, y, S, 2);
    h.fillStyle = `rgba(${Math.floor(100 + band * 90)},${Math.floor(100 + band * 90)},${Math.floor(100 + band * 90)},0.35)`;
    h.fillRect(0, y, S, 2);
  }
  for (let i = 0; i < 130; i++) {
    let x = rnd() * S, y = rnd() * S;
    ctx.strokeStyle = rnd() > 0.5 ? 'rgba(70,58,46,0.35)' : 'rgba(235,220,196,0.28)';
    ctx.lineWidth = 0.8 + rnd() * 2.2;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let k = 0; k < 5; k++) { x += (rnd() - 0.35) * 34; y += (rnd() - 0.5) * 12; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  for (let i = 0; i < 50; i++) {
    const x = rnd() * S, y = rnd() * S, w = 12 + rnd() * 50, hh = 4 + rnd() * 16;
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(80,64,50,0.20)' : 'rgba(220,205,180,0.18)';
    ctx.beginPath(); ctx.ellipse(x, y, w, hh, rnd() * 0.4, 0, TAU); ctx.fill();
  }
  addSpeckle(ctx, S, 800, rnd, ['#6f6255', '#d8ccb8', '#8c7c68'], 0.3, 0.5, 2.2);
  return { map: texFromCanvas(c), normalMap: normalFromHeight(hc, 2.4) };
}

// --- Fish-scale roof tiles (light neutral so material.color tints them) -------------
function makeRoofTiles(seed) {
  const S = 512, rnd = mulberry32(seed);
  const c = mkCanvas(S), ctx = c.getContext('2d');
  const hc = mkCanvas(S), h = hc.getContext('2d');
  ctx.fillStyle = '#5b4f48'; ctx.fillRect(0, 0, S, S);
  h.fillStyle = '#262626'; h.fillRect(0, 0, S, S);
  const rows = 8, cols = 8, tw = S / cols, th = S / rows;
  for (let r = -1; r <= rows; r++) {
    const off = (r & 1) ? tw / 2 : 0;
    for (let i = -1; i <= cols + 1; i++) {
      const x = off + i * tw, y = r * th;
      const shade = 0.78 + rnd() * 0.22;
      const colVal = Math.floor(215 * shade + rnd() * 25);
      ctx.fillStyle = `rgb(${colVal + 12},${colVal + 2},${colVal - 8})`;
      ctx.beginPath();
      ctx.moveTo(x + 1.5, y - th * 0.35);
      ctx.lineTo(x + 1.5, y + th * 0.55);
      ctx.quadraticCurveTo(x + 1.5, y + th + 2, x + tw / 2, y + th + 2);
      ctx.quadraticCurveTo(x + tw - 1.5, y + th + 2, x + tw - 1.5, y + th * 0.55);
      ctx.lineTo(x + tw - 1.5, y - th * 0.35);
      ctx.closePath(); ctx.fill();
      // light top, shaded lip
      const g = ctx.createLinearGradient(0, y - th * 0.2, 0, y + th + 2);
      g.addColorStop(0, 'rgba(255,255,255,0.22)');
      g.addColorStop(0.55, 'rgba(255,255,255,0.02)');
      g.addColorStop(0.9, 'rgba(0,0,0,0.22)');
      g.addColorStop(1, 'rgba(0,0,0,0.40)');
      ctx.fillStyle = g; ctx.fill();
      ctx.strokeStyle = 'rgba(30,20,15,0.45)'; ctx.lineWidth = 2; ctx.stroke();
      // height
      const hv = Math.floor(120 + 120 * shade);
      const hg = h.createLinearGradient(0, y - th * 0.2, 0, y + th + 2);
      hg.addColorStop(0, `rgb(${hv - 40},${hv - 40},${hv - 40})`);
      hg.addColorStop(0.5, `rgb(${hv + 50},${hv + 50},${hv + 50})`);
      hg.addColorStop(0.92, `rgb(${hv - 50},${hv - 50},${hv - 50})`);
      hg.addColorStop(1, 'rgb(20,20,20)');
      h.fillStyle = hg;
      h.beginPath(); h.moveTo(x + 5, y - th * 0.3); h.lineTo(x + 5, y + th * 0.5);
      h.quadraticCurveTo(x + 5, y + th - 2, x + tw / 2, y + th - 2);
      h.quadraticCurveTo(x + tw - 5, y + th - 2, x + tw - 5, y + th * 0.5);
      h.lineTo(x + tw - 5, y - th * 0.3); h.closePath(); h.fill();
    }
  }
  // moss / weathering flecks
  addSpeckle(ctx, S, 320, rnd, ['#6f7c58', '#3b2e28', '#e6d2b4'], 0.14, 0.5, 2.4);
  return { map: texFromCanvas(c), normalMap: normalFromHeight(hc, 2.8) };
}

// --- Cobblestone -------------------------------------------------------------------
function makeCobble(seed) {
  const S = 512, rnd = mulberry32(seed);
  const c = mkCanvas(S), ctx = c.getContext('2d');
  const hc = mkCanvas(S), h = hc.getContext('2d');
  ctx.fillStyle = '#5c554c'; ctx.fillRect(0, 0, S, S);
  h.fillStyle = '#1e1e1e'; h.fillRect(0, 0, S, S);
  const rows = 9, cols = 8, cw = S / cols, ch = S / rows;
  const pal = ['#b9ac97', '#aa9d89', '#c4b8a2', '#9c9282', '#b3a38e', '#a7a39a', '#c9bda7'];
  for (let r = -1; r <= rows; r++) {
    const off = (r & 1) ? cw / 2 : 0;
    for (let i = -1; i <= cols + 1; i++) {
      const x = off + i * cw + (rnd() - 0.5) * 6 + 3;
      const y = r * ch + (rnd() - 0.5) * 4 + 3;
      const w = cw - 8 + rnd() * 3, hh = ch - 7 + rnd() * 2;
      const shade = 0.82 + rnd() * 0.25;
      ctx.fillStyle = pal[Math.floor(rnd() * pal.length)];
      ctx.beginPath(); ctx.roundRect(x, y, w, hh, 7 + rnd() * 5); ctx.fill();
      const g = ctx.createRadialGradient(x + w * 0.35, y + hh * 0.3, 1, x + w * 0.5, y + hh * 0.55, w * 0.75);
      g.addColorStop(0, `rgba(255,248,232,${0.2 * shade})`); g.addColorStop(0.7, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(20,15,10,0.24)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x, y, w, hh, 8); ctx.fill();
      const hv = Math.floor(150 + shade * 85);
      const hg = h.createRadialGradient(x + w * 0.42, y + hh * 0.38, 2, x + w * 0.5, y + hh * 0.5, w * 0.7);
      hg.addColorStop(0, `rgb(${hv + 45},${hv + 45},${hv + 45})`); hg.addColorStop(0.75, `rgb(${hv - 30},${hv - 30},${hv - 30})`);
      hg.addColorStop(1, 'rgb(25,25,25)');
      h.fillStyle = hg; h.beginPath(); h.roundRect(x, y, w, hh, 8); h.fill();
    }
  }
  addSpeckle(ctx, S, 420, rnd, ['#e9dfcc', '#51493f', '#8d806d'], 0.14, 0.4, 1.8);
  return { map: texFromCanvas(c), normalMap: normalFromHeight(hc, 2.4) };
}

// --- Wood planks -------------------------------------------------------------------
function makeWood(seed) {
  const S = 256, rnd = mulberry32(seed);
  const c = mkCanvas(S), ctx = c.getContext('2d');
  const hc = mkCanvas(S), h = hc.getContext('2d');
  ctx.fillStyle = '#7e5a3a'; ctx.fillRect(0, 0, S, S);
  h.fillStyle = '#808080'; h.fillRect(0, 0, S, S);
  const planks = 4, pw = S / planks;
  for (let p = 0; p < planks; p++) {
    const shade = 0.82 + rnd() * 0.3;
    ctx.fillStyle = `rgb(${Math.floor(128 * shade)},${Math.floor(92 * shade)},${Math.floor(58 * shade)})`;
    ctx.fillRect(p * pw + 1.5, 0, pw - 3, S);
    ctx.fillStyle = 'rgba(25,16,8,0.6)'; ctx.fillRect(p * pw, 0, 2.2, S);
    h.fillStyle = 'rgb(30,30,30)'; h.fillRect(p * pw, 0, 2.5, S);
    for (let k = 0; k < 26; k++) {
      const x = p * pw + 4 + rnd() * (pw - 8);
      ctx.strokeStyle = rnd() > 0.5 ? 'rgba(50,30,15,0.28)' : 'rgba(230,190,140,0.20)';
      ctx.lineWidth = 0.6 + rnd() * 1.1;
      ctx.beginPath(); ctx.moveTo(x, 0);
      for (let y = 0; y <= S; y += 16) ctx.lineTo(x + Math.sin(y * 0.04 + k) * 3.2, y);
      ctx.stroke();
    }
    // knots
    if (rnd() > 0.45) {
      const kx = p * pw + pw * 0.5, ky = rnd() * S;
      for (let r = 6; r > 1; r -= 2) { ctx.strokeStyle = 'rgba(45,28,14,0.4)'; ctx.beginPath(); ctx.ellipse(kx, ky, r, r * 1.8, 0, 0, TAU); ctx.stroke(); }
      h.fillStyle = 'rgba(30,30,30,0.5)'; h.beginPath(); h.ellipse(kx, ky, 5, 9, 0, 0, TAU); h.fill();
    }
  }
  return { map: texFromCanvas(c), normalMap: normalFromHeight(hc, 1.5) };
}

// --- Brushed metal roughness map ---------------------------------------------------
function makeBrushed(seed) {
  const S = 256, rnd = mulberry32(seed);
  const c = mkCanvas(S), ctx = c.getContext('2d');
  ctx.fillStyle = '#9a9a9a'; ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 2600; i++) {
    const y = rnd() * S, x = rnd() * S, len = 20 + rnd() * 120;
    const v = Math.floor(80 + rnd() * 150);
    ctx.strokeStyle = `rgba(${v},${v},${v},${0.12 + rnd() * 0.25})`;
    ctx.lineWidth = 0.5 + rnd() * 1.4;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y + (rnd() - 0.5) * 2); ctx.stroke();
  }
  // R is ignored; roughnessMap reads G. srgb=false so values stay linear.
  return texFromCanvas(c, { srgb: false, repeat: [2, 2] });
}

// --- Striped awning fabric ---------------------------------------------------------
function makeStripes(a, b, w = 64, stripe = 16) {
  const c = mkCanvas(w, 16), ctx = c.getContext('2d');
  for (let x = 0; x < w; x += stripe) {
    ctx.fillStyle = (x / stripe) % 2 === 0 ? a : b;
    ctx.fillRect(x, 0, stripe, 16);
  }
  // weave shading
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  for (let y = 0; y < 16; y += 4) ctx.fillRect(0, y, w, 1);
  return texFromCanvas(c, { repeat: [1, 1] });
}

// --- Smoke sprite (soft irregular puff, alpha in luminance) ------------------------
function makeSmokeSprite(seed = 3) {
  const S = 128, rnd = mulberry32(seed);
  const c = mkCanvas(S), ctx = c.getContext('2d');
  ctx.clearRect(0, 0, S, S);
  const g = ctx.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.55)');
  g.addColorStop(0.8, 'rgba(255,255,255,0.12)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 26; i++) {
    const a = rnd() * TAU, d = rnd() * S * 0.28;
    const x = S / 2 + Math.cos(a) * d, y = S / 2 + Math.sin(a) * d, r = S * (0.1 + rnd() * 0.2);
    const gg = ctx.createRadialGradient(x, y, 0, x, y, r);
    gg.addColorStop(0, 'rgba(255,255,255,0.25)'); gg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gg; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  return t;
}

// --- Clock dial --------------------------------------------------------------------
// Character stacks shared by the in-world lettering. Latin glyphs fall through Cormorant/Georgia,
// Chinese glyphs use the operating system's serif CJK face (Windows / macOS / Linux).
const INWORLD_SERIF = "'Cormorant Garamond', 'Noto Serif SC', 'Noto Serif CJK SC', 'Source Han Serif SC', 'Songti SC', 'STSong', 'SimSun', Georgia, serif";
const hasCJK = (text) => /[\u3400-\u9fff]/.test(text || '');

function makeDialTexture(lang = 'en') {
  const zh = lang === 'zh';
  const S = 1024, c = mkCanvas(S), ctx = c.getContext('2d');
  const cx = S / 2, cy = S / 2;
  ctx.clearRect(0, 0, S, S);
  // deep enamel field
  const bg = ctx.createRadialGradient(cx, cy - 80, 40, cx, cy, 500);
  bg.addColorStop(0, '#1f4654'); bg.addColorStop(0.55, '#112d39'); bg.addColorStop(1, '#08151d');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(cx, cy, 500, 0, TAU); ctx.fill();
  // subtle guilloché rays
  ctx.save(); ctx.translate(cx, cy);
  for (let i = 0; i < 180; i++) {
    ctx.rotate(TAU / 180);
    ctx.strokeStyle = i % 2 ? 'rgba(230,200,130,0.055)' : 'rgba(0,0,0,0.10)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(150, 0); ctx.lineTo(475, 0); ctx.stroke();
  }
  ctx.restore();
  // concentric rings
  const ring = (r, w, col, dash = []) => {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash);
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke(); ctx.restore();
  };
  ring(494, 12, '#e3b86a'); ring(474, 3, '#b88b43'); ring(418, 4, '#caa25c');
  ring(296, 8, '#c49a52'); ring(282, 2, '#8a6b3a'); ring(196, 3, '#b68d4e');
  // minute track
  ctx.save(); ctx.translate(cx, cy);
  for (let i = 0; i < 60; i++) {
    const major = i % 5 === 0;
    ctx.save(); ctx.rotate((i / 60) * TAU);
    ctx.fillStyle = major ? '#f7dfa6' : 'rgba(238,211,158,0.82)';
    ctx.fillRect(-(major ? 5 : 2), -468, major ? 10 : 4, major ? 44 : 22);
    ctx.restore();
  }
  ctx.restore();
  // inner gear-track motif
  drawTicks(ctx, cx, cy, 304, 60, 10, 'rgba(214,174,104,0.65)');
  // Roman numerals
  const roman = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU - Math.PI / 2;
    const r = 352;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    ctx.fillStyle = '#f8e4b8';
    ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4;
    ctx.font = i === 0 ? 'bold 76px Georgia, serif' : 'bold 68px Georgia, serif';
    ctx.fillText(roman[i], 0, 2);
    ctx.restore();
  }
  // filigree arcs in the corners between numerals
  for (let i = 0; i < 12; i++) {
    const a = ((i + 0.5) / 12) * TAU - Math.PI / 2;
    ctx.save(); ctx.translate(cx + Math.cos(a) * 392, cy + Math.sin(a) * 392); ctx.rotate(a + Math.PI / 2);
    ctx.strokeStyle = 'rgba(222,184,112,0.8)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-22, 0); ctx.quadraticCurveTo(0, -24, 22, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 10, 6, 0, TAU); ctx.fillStyle = 'rgba(230,196,128,0.85)'; ctx.fill();
    ctx.restore();
  }
  // maker's marks (bilingual)
  ctx.save(); ctx.translate(cx, cy - 232);
  ctx.fillStyle = '#e8c98e'; ctx.textAlign = 'center';
  if (zh) {
    ctx.font = `600 40px ${INWORLD_SERIF}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '10px';
    ctx.fillText('奥蕾莉亚', 5, 0);
  } else {
    ctx.font = '600 34px Georgia, serif';
    ctx.fillText('A U R E L I A', 0, 0);
  }
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  ctx.restore();
  ctx.save(); ctx.translate(cx, cy + 238);
  ctx.fillStyle = 'rgba(232,201,142,0.9)'; ctx.textAlign = 'center';
  if (zh) {
    ctx.font = `500 26px ${INWORLD_SERIF}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '3px';
    ctx.fillText('天穹时辰仪 · 始于 1887', 0, 0);
  } else {
    ctx.font = 'italic 25px Georgia, serif';
    ctx.fillText('Horologium Caeleste · MDCCCLXXXVII', 0, 0);
  }
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  ctx.restore();
  // central rosette
  ctx.save(); ctx.translate(cx, cy);
  for (let i = 0; i < 16; i++) {
    ctx.rotate(TAU / 16);
    ctx.fillStyle = i % 2 ? 'rgba(214,174,104,0.55)' : 'rgba(150,110,60,0.5)';
    ctx.beginPath(); ctx.moveTo(132, -6); ctx.lineTo(168, 0); ctx.lineTo(132, 6); ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = '#c8a05c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 100, 0, TAU); ctx.stroke();
  ctx.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function drawTicks(ctx, cx, cy, r, count, len, col) {
  ctx.save(); ctx.translate(cx, cy);
  ctx.strokeStyle = col; ctx.lineWidth = 3;
  for (let i = 0; i < count; i++) {
    ctx.save(); ctx.rotate((i / count) * TAU);
    ctx.beginPath(); ctx.moveTo(0, -r); ctx.lineTo(0, -r - (i % 2 ? len * 0.6 : len)); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// --- Sign boards -------------------------------------------------------------------
function makeSignTexture(text, sub, bg = '#22302f', fg = '#f1d9a3', lang = 'en') {
  const zh = lang === 'zh' || hasCJK(text);
  const w = 512, h = 160, c = mkCanvas(w, h), ctx = c.getContext('2d');
  const grd = ctx.createLinearGradient(0, 0, 0, h);
  grd.addColorStop(0, bg); grd.addColorStop(1, '#0f1818');
  ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = fg; ctx.lineWidth = 4; ctx.strokeRect(9, 9, w - 18, h - 18);
  ctx.lineWidth = 1.5; ctx.strokeRect(17, 17, w - 34, h - 34);
  for (const [x, y] of [[17, 17], [w - 17, 17], [17, h - 17], [w - 17, h - 17]]) {
    ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(x, y, 4, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (zh) {
    // Fit the Chinese name inside the brass frame: 4–6 characters sit at 58–62 px with open tracking.
    const count = Math.max(1, [...text].length);
    const size = Math.min(62, Math.floor(440 / count));
    ctx.font = `700 ${size}px ${INWORLD_SERIF}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${Math.max(3, Math.round(size * 0.14))}px`;
    ctx.fillText(text, w / 2 + 2, sub ? h * 0.41 : h * 0.52);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    if (sub) {
      const subCount = Math.max(1, [...sub].length);
      const subSize = Math.min(25, Math.floor(430 / subCount));
      ctx.font = `500 ${subSize}px ${INWORLD_SERIF}`;
      if ('letterSpacing' in ctx) ctx.letterSpacing = '2px';
      ctx.fillStyle = 'rgba(241,217,163,0.86)';
      ctx.fillText(sub, w / 2 + 1, h * 0.765);
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    }
  } else {
    ctx.font = `600 ${text.length > 11 ? 46 : 58}px Georgia, serif`;
    ctx.fillText(text, w / 2, sub ? h * 0.43 : h * 0.52);
    if (sub) {
      ctx.font = 'italic 24px Georgia, serif'; ctx.fillStyle = 'rgba(241,217,163,0.82)';
      ctx.fillText(sub, w / 2, h * 0.74);
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

function makeFlagTexture(colorA, colorB, emblem = 'clock') {
  const w = 256, h = 160, c = mkCanvas(w, h), ctx = c.getContext('2d');
  ctx.fillStyle = colorA; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = colorB; ctx.fillRect(0, h * 0.72, w, h * 0.28);
  ctx.fillRect(0, 0, w * 0.14, h);
  ctx.strokeStyle = 'rgba(255,235,190,0.85)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(w * 0.56, h * 0.45, 30, 0, TAU); ctx.stroke();
  ctx.fillStyle = 'rgba(255,235,190,0.9)';
  if (emblem === 'clock') {
    ctx.fillRect(w * 0.56 - 3, h * 0.45 - 20, 6, 22); ctx.fillRect(w * 0.56 + 2, h * 0.45 - 3, 17, 6);
  } else {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; ctx.lineTo(w * 0.56 + Math.cos(a) * 20, h * 0.45 + Math.sin(a) * 20); ctx.lineTo(w * 0.56 + Math.cos(a + TAU / 16) * 8, h * 0.45 + Math.sin(a + TAU / 16) * 8); }
    ctx.closePath(); ctx.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// -----------------------------------------------------------------------------------
export function createMaterialLibrary() {
  const stone = makeStoneWall(101);
  const plaster = makePlaster(102);
  const rock = makeRock(103);
  const tiles = makeRoofTiles(104);
  const cobble = makeCobble(105);
  const wood = makeWood(106);
  const brushed = makeBrushed(107);
  const grass = makeGrass(108);
  const smoke = makeSmokeSprite(109);
  const dial = makeDialTexture();

  const repeatMap = (t, rx, ry) => { const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; return c; };
  const normalRep = (t, rx, ry) => { const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; return c; };

  const std = (o) => new THREE.MeshStandardMaterial(o);
  const M = {};

  // --- masonry / plaster ---
  M.stone = std({ map: repeatMap(stone.map, 2.4, 1.1), normalMap: normalRep(stone.normalMap, 2.4, 1.1), normalScale: new THREE.Vector2(0.8, 0.8), roughness: 0.9, metalness: 0.02, color: 0xffffff });
  M.stoneDark = std({ map: repeatMap(stone.map, 2.4, 1.1), normalMap: normalRep(stone.normalMap, 2.4, 1.1), roughness: 0.86, metalness: 0.04, color: 0x9d9aa0 });
  M.stoneWarm = std({ map: repeatMap(stone.map, 2.0, 1.0), normalMap: normalRep(stone.normalMap, 2.0, 1.0), roughness: 0.9, metalness: 0.02, color: 0xf0c9a2 });
  M.plasterCream = std({ map: plaster.map, normalMap: plaster.normalMap, roughness: 0.92, metalness: 0.0, color: 0xf3e3c2 });
  M.plasterRose = std({ map: plaster.map, normalMap: plaster.normalMap, roughness: 0.92, color: 0xe6b3a0 });
  M.plasterSage = std({ map: plaster.map, normalMap: plaster.normalMap, roughness: 0.92, color: 0xb7c4a4 });
  M.plasterBlue = std({ map: plaster.map, normalMap: plaster.normalMap, roughness: 0.92, color: 0xa8bccc });
  M.plasterOchre = std({ map: plaster.map, normalMap: plaster.normalMap, roughness: 0.92, color: 0xe8c27b });
  M.plasterLilac = std({ map: plaster.map, normalMap: plaster.normalMap, roughness: 0.92, color: 0xc2b0c6 });
  M.plasterWhite = std({ map: plaster.map, normalMap: plaster.normalMap, roughness: 0.9, color: 0xf4efe2 });
  M.brick = std({ map: repeatMap(stone.map, 2.8, 1.4), normalMap: normalRep(stone.normalMap, 2.8, 1.4), roughness: 0.9, color: 0xc77a5d });

  // --- roofs ---
  const roofMat = (color) => std({ map: tiles.map, normalMap: tiles.normalMap, normalScale: new THREE.Vector2(1.1, 1.1), roughness: 0.66, metalness: 0.06, color });
  M.roofRed = roofMat(0x9c3224);
  M.roofTerracotta = roofMat(0xb54e29);
  M.roofTeal = roofMat(0x1b6663);
  M.roofSlate = roofMat(0x3a465c);
  M.roofPlum = roofMat(0x5a2f4b);
  M.roofOchre = roofMat(0xab6a24);
  // faceted (flat-shaded) variants for conical / ogee spire roofs
  const flatRoof = (src) => { const m = src.clone(); m.flatShading = true; m.needsUpdate = true; return m; };
  for (const [k, col] of [['roofRed', 0x9c3224], ['roofTerracotta', 0xb54e29], ['roofTeal', 0x1b6663], ['roofSlate', 0x3a465c], ['roofPlum', 0x5a2f4b], ['roofOchre', 0xab6a24]]) {
    M[k + 'Flat'] = flatRoof(M[k]);
  }

  // --- stone paving ---
  M.cobble = std({ map: repeatMap(cobble.map, 1, 1), normalMap: normalRep(cobble.normalMap, 1, 1), roughness: 0.86, metalness: 0.02, color: 0xf5ecdb });
  M.cobbleDark = std({ map: repeatMap(cobble.map, 1, 1), normalMap: normalRep(cobble.normalMap, 1, 1), roughness: 0.82, metalness: 0.04, color: 0xa9a8ad });

  // --- timber ---
  M.wood = std({ map: wood.map, normalMap: wood.normalMap, roughness: 0.78, metalness: 0.0, color: 0xc8a075 });
  M.woodLight = std({ map: wood.map, normalMap: wood.normalMap, roughness: 0.8, color: 0xe2bd8c });
  M.woodDark = std({ map: wood.map, normalMap: wood.normalMap, roughness: 0.75, color: 0x4a3527 });
  M.woodRed = std({ map: wood.map, normalMap: wood.normalMap, roughness: 0.8, color: 0x8a4f3a });

  // --- rocks & nature ---
  M.rock = std({ map: repeatMap(rock.map, 2.0, 2.0), normalMap: normalRep(rock.normalMap, 2.0, 2.0), normalScale: new THREE.Vector2(1.3, 1.3), roughness: 0.96, metalness: 0.0, vertexColors: true });
  M.rockPlain = std({ map: rock.map, normalMap: rock.normalMap, roughness: 0.95, color: 0x9b9082 });
  M.grass = std({ map: grass, roughness: 0.97, metalness: 0.0, vertexColors: true });

  // --- metals ---
  M.brass = std({ color: 0xd0a252, metalness: 1.0, roughness: 0.32, roughnessMap: brushed, envMapIntensity: 1.2 });
  M.brassPolished = std({ color: 0xe6bd72, metalness: 1.0, roughness: 0.16, roughnessMap: brushed, envMapIntensity: 1.4 });
  M.brassDark = std({ color: 0x8e6c35, metalness: 0.95, roughness: 0.5, roughnessMap: brushed, envMapIntensity: 0.9 });
  M.copper = std({ color: 0xd07a48, metalness: 1.0, roughness: 0.24, roughnessMap: brushed, envMapIntensity: 1.3 });
  M.copperAged = std({ color: 0x4f9988, metalness: 0.55, roughness: 0.62, roughnessMap: brushed, envMapIntensity: 0.8 });
  M.bronze = std({ color: 0x86633a, metalness: 0.88, roughness: 0.46, roughnessMap: brushed, envMapIntensity: 0.95 });
  M.iron = std({ color: 0x2b3037, metalness: 0.72, roughness: 0.62, roughnessMap: brushed, envMapIntensity: 0.7 });
  M.ironLight = std({ color: 0x4c545e, metalness: 0.7, roughness: 0.55, roughnessMap: brushed, envMapIntensity: 0.8 });
  M.steel = std({ color: 0x9aa4ad, metalness: 0.96, roughness: 0.34, roughnessMap: brushed, envMapIntensity: 1.1 });
  M.steelDark = std({ color: 0x48525d, metalness: 0.9, roughness: 0.42, roughnessMap: brushed, envMapIntensity: 0.9 });
  M.gold = std({ color: 0xf0c26a, metalness: 1.0, roughness: 0.2, envMapIntensity: 1.35 });
  M.paintedTeal = std({ color: 0x1f5a5f, metalness: 0.38, roughness: 0.48, roughnessMap: brushed, envMapIntensity: 0.8 });
  M.paintedRed = std({ color: 0x8f2f27, metalness: 0.34, roughness: 0.5, roughnessMap: brushed, envMapIntensity: 0.7 });
  M.paintedCream = std({ color: 0xe7d6b0, metalness: 0.25, roughness: 0.55, envMapIntensity: 0.6 });
  M.paintedGreen = std({ color: 0x2f5a45, metalness: 0.36, roughness: 0.48, envMapIntensity: 0.7 });
  M.rubber = std({ color: 0x1a1c1e, metalness: 0.1, roughness: 0.88 });
  M.leather = std({ color: 0x51341f, roughness: 0.82, metalness: 0.0 });
  M.paper = std({ color: 0xf2e5c4, roughness: 0.9, metalness: 0.0 });

  // --- glass & emissive ---
  M.glass = new THREE.MeshPhysicalMaterial({
    color: 0x9ecbd4, metalness: 0.0, roughness: 0.06, transparent: true, opacity: 0.32,
    envMapIntensity: 1.4, side: THREE.DoubleSide, depthWrite: false,
  });
  M.windowWarm = std({ color: 0x2b241c, roughness: 0.25, metalness: 0.1, emissive: 0xffb35c, emissiveIntensity: 0.15 });
  M.windowGold = std({ color: 0x3a2d1c, roughness: 0.25, metalness: 0.1, emissive: 0xffcf7a, emissiveIntensity: 0.1 });
  M.windowCool = std({ color: 0x172329, roughness: 0.2, metalness: 0.2, emissive: 0x7fd9e8, emissiveIntensity: 0.25 });
  M.lampGlass = std({ color: 0xfff0cf, roughness: 0.2, emissive: 0xffc56b, emissiveIntensity: 2.0 });
  M.lampGlassCool = std({ color: 0xd8f4f8, roughness: 0.2, emissive: 0x6fd7e6, emissiveIntensity: 1.5 });
  M.lampGlassRed = std({ color: 0xffd0c0, roughness: 0.2, emissive: 0xff4a2a, emissiveIntensity: 2.0 });
  M.bell = std({ color: 0xb38f4c, metalness: 1.0, roughness: 0.34, envMapIntensity: 1.1 });

  // clock dial
  M.dial = std({ map: dial, emissiveMap: dial, emissive: 0xffffff, emissiveIntensity: 0.05, roughness: 0.36, metalness: 0.25 });
  M.clockHand = std({ color: 0xf3d799, metalness: 0.95, roughness: 0.22, emissive: 0xffc36a, emissiveIntensity: 0.12, envMapIntensity: 1.2 });

  // --- awnings / fabric ---
  M.awningRed = std({ map: makeStripes('#b7453a', '#f1e2c4'), roughness: 0.88, side: THREE.DoubleSide });
  M.awningTeal = std({ map: makeStripes('#216a70', '#f0e4c8'), roughness: 0.88, side: THREE.DoubleSide });
  M.awningOchre = std({ map: makeStripes('#cf9540', '#f7ecd3'), roughness: 0.88, side: THREE.DoubleSide });
  M.awningPlum = std({ map: makeStripes('#75445e', '#f1e4cf'), roughness: 0.88, side: THREE.DoubleSide });
  M.fabricCream = std({ color: 0xf0e4cc, roughness: 0.92, side: THREE.DoubleSide });
  M.fabricRed = std({ color: 0xb7453a, roughness: 0.92, side: THREE.DoubleSide });

  // --- sign materials ---
  const signDefs = [
    { bg: '#1d3034', en: ['THE MERIDIAN', 'Horologium Caeleste'], zh: ['子午线旅馆', '酒馆 · 茶室 · 驿宿'] },
    { bg: '#2a2320', en: ['AETHER & CO.', 'Fine Clockworks'], zh: ['以太铜器工坊', '精密钟表 · 机械制造'] },
    { bg: '#3a2420', en: ['THE WAYFARER', 'Inn & Tearoom'], zh: ['旅人装备铺', '云路行装 · 茶室'] },
    { bg: '#1e2a3a', en: ['MORROW BOOKS', 'Maps · Charts · Fables'], zh: ['莫罗书店', '海图 · 星图 · 传说'] },
    { bg: '#262b2c', en: ['BRASSWORKS', 'Gears & Instruments'], zh: ['黄铜工匠', '齿轮与仪器'] },
    { bg: '#1e333a', en: ['CLOUDLINE', 'Railway Station'], zh: ['云线车站', '齿轨铁路 · 天空港线'] },
    { bg: '#1f3328', en: ['BOTANICA', 'Glasshouse & Gardens'], zh: ['植物园温室', '玻璃花房与花园'] },
    { bg: '#1d243a', en: ['OBSERVATORY', 'Hall of Hours'], zh: ['时辰之殿', '天文台 · 太阳系仪'] },
    { bg: '#3a2a22', en: ['THE TIDY KETTLE', 'Tea & Provisions'], zh: ['整洁茶壶', '香茗与杂货'] },
    { bg: '#2c2c38', en: ['WINDWARD', 'Lamps & Lanterns'], zh: ['风向杂货', '灯具与提灯'] },
    { bg: '#243038', en: ['SKY HARBOR', 'Airship Landing'], zh: ['天空港', '飞艇停泊坞'] },
    { bg: '#1c3036', en: ['AURELIA', 'City Above the Clouds'], zh: ['奥蕾莉亚', '云上之城'] },
  ];
  // Both language sets are generated lazily; the first switch to 中文 builds and caches the Chinese boards.
  const signCache = { en: signDefs.map((d) => makeSignTexture(d.en[0], d.en[1], d.bg, '#f1d9a3', 'en')), zh: null };
  const dialCache = { en: dial, zh: null };
  M.signs = signCache.en.map((t) => std({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.08, roughness: 0.6, metalness: 0.1, side: THREE.DoubleSide }));
  // convenient individual keys for StaticBuilder (which looks up materials by key)
  M.signs.forEach((m, i) => { M['sign' + i] = m; });
  // flags textures
  M.flagTextures = {
    royal: makeFlagTexture('#1d4e63', '#d2a44e', 'clock'),
    crimson: makeFlagTexture('#8f3029', '#e9c36a', 'star'),
    teal: makeFlagTexture('#1f6d6b', '#f0dcc0', 'clock'),
  };

  const lib = {
    M,
    lang: 'en',
    textures: { stone, plaster, rock, tiles, cobble, wood, brushed, grass, smoke, dial },
    raw: { stone: stone.map, rock: rock.map, tiles: tiles.map, cobble: cobble.map, grass, smoke, dial, brushed },
    /**
     * Swap every piece of lettering painted into the world — the twelve shop signs and the
     * clock dials — to the requested language. Textures are cached per language so repeated
     * toggles are instantaneous and never leak canvases.
     */
    setLanguage(lang = 'en') {
      const code = lang === 'zh' ? 'zh' : 'en';
      if (!signCache[code]) {
        signCache[code] = signDefs.map((d) => makeSignTexture(d[code][0], d[code][1], d.bg, '#f1d9a3', code));
      }
      if (!dialCache[code]) dialCache[code] = makeDialTexture(code);
      for (let i = 0; i < M.signs.length; i++) {
        const tex = signCache[code][i];
        const mat = M.signs[i];
        if (mat.map !== tex) { mat.map = tex; mat.emissiveMap = tex; mat.needsUpdate = true; }
      }
      const dTex = dialCache[code];
      if (M.dial.map !== dTex) { M.dial.map = dTex; M.dial.emissiveMap = dTex; M.dial.needsUpdate = true; }
      lib.lang = code;
      lib.textures.dial = dTex;
      lib.raw.dial = dTex;
      return code;
    },
    getLanguage() { return lib.lang; },
    // Per-frame / per-weather material tuning.
    update({ night = 0, wetness = 0, snow = 0, lamp = 0 } = {}) {
      const li = 0.12 + lamp * 3.0 + night * 2.6;
      M.windowWarm.emissiveIntensity = 0.08 + lamp * 4.2 + night * 3.0;
      M.windowGold.emissiveIntensity = 0.06 + lamp * 3.4 + night * 2.6;
      M.windowCool.emissiveIntensity = 0.12 + night * 2.2 + lamp * 1.2;
      M.lampGlass.emissiveIntensity = 0.15 + lamp * 7.5;
      M.lampGlassCool.emissiveIntensity = 0.2 + lamp * 5.0;
      M.lampGlassRed.emissiveIntensity = 0.25 + lamp * 5.5;
      M.clockHand.emissiveIntensity = 0.10 + night * 0.9;
      M.dial.emissiveIntensity = 0.04 + lamp * 0.75 + night * 0.5;
      for (const s of M.signs) s.emissiveIntensity = 0.05 + lamp * 0.75;
      M.cobble.roughness = lerp(0.86, 0.36, wetness);
      M.cobbleDark.roughness = lerp(0.82, 0.34, wetness);
      M.stone.roughness = lerp(0.9, 0.62, wetness);
      M.stoneDark.roughness = lerp(0.86, 0.6, wetness);
      for (const k of ['roofRed', 'roofTerracotta', 'roofTeal', 'roofSlate', 'roofPlum', 'roofOchre', 'roofRedFlat', 'roofTerracottaFlat', 'roofTealFlat', 'roofSlateFlat', 'roofPlumFlat', 'roofOchreFlat']) {
        M[k].roughness = lerp(0.66, 0.3, wetness);
        M[k].color.copy(M[k].userData.baseColor || (M[k].userData.baseColor = M[k].color.clone()));
        if (snow > 0) M[k].color.lerp(new THREE.Color(0xdde6ef), snow * 0.55);
      }
      M.stone.color.set(0xffffff).lerp(new THREE.Color(0xe7edf5), snow * 0.35);
      M.grass.color.set(0xffffff).lerp(new THREE.Color(0xdfe9ee), snow * 0.22);
      M.wood.roughness = lerp(0.78, 0.5, wetness);
      M.brass.roughness = lerp(0.32, 0.26, wetness);
      M.iron.roughness = lerp(0.62, 0.4, wetness);
    },
  };
  return lib;
}

// Build a canvas sign texture on demand for creative labels.
export function makeTextTexture(text, { w = 512, h = 128, bg = '#1c2b2e', fg = '#f4dca8', font = '600 64px Georgia, serif', border = true } = {}) {
  const c = mkCanvas(w, h), ctx = c.getContext('2d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  if (border) { ctx.strokeStyle = fg; ctx.lineWidth = 4; ctx.strokeRect(7, 7, w - 14, h - 14); }
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = font;
  ctx.fillText(text, w / 2, h / 2 + 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
