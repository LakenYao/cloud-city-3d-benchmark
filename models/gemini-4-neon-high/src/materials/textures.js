import * as THREE from 'three';
import { SeededRNG } from '../utils/rng.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTexture(canvas, repeatX = 1, repeatY = 1, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates deterministic procedural textures for every material family in Aethelgard.
 */
export function createProceduralTextures(seed = 2026) {
  const rng = new SeededRNG(seed);
  const textures = {};

  // 1. Brushed Metal (Brass / Copper) bump & roughness streaks
  {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const v = Math.floor(110 + rng.range(-25, 25));
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, 256, 1);
      for (let k = 0; k < 6; k++) {
        const x = rng.range(0, 256);
        const len = rng.range(16, 90);
        const s = Math.floor(128 + rng.range(-45, 45));
        ctx.fillStyle = `rgba(${s},${s},${s},0.35)`;
        ctx.fillRect(x, y, len, 1);
      }
    }
    textures.brushedMetalBump = toTexture(c, 2, 2, false);
  }

  // 2. Aged Bronze / Verdigris Patina Color
  {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#6f5839';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 420; i++) {
      const x = rng.range(0, 256);
      const y = rng.range(0, 256);
      const r = rng.range(4, 24);
      const isPatina = rng.chance(0.42);
      ctx.fillStyle = isPatina
        ? `rgba(74, 130, 114, ${rng.range(0.06, 0.22)})`
        : `rgba(54, 41, 25, ${rng.range(0.08, 0.22)})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    textures.agedBronzeMap = toTexture(c, 2, 2, true);
  }

  // 3. Riveted Painted Steel Plate (Bump & subtle seam detail)
  {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#909090';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#404040';
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, 252, 252);
    ctx.beginPath();
    ctx.moveTo(0, 128);
    ctx.lineTo(256, 128);
    ctx.moveTo(128, 0);
    ctx.lineTo(128, 256);
    ctx.stroke();

    // Rivets along panel seams
    const drawRivet = (x, y) => {
      const g = ctx.createRadialGradient(x - 1, y - 1, 1, x, y, 5);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.6, '#b0b0b0');
      g.addColorStop(1, '#505050');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    };
    for (let i = 16; i < 256; i += 28) {
      drawRivet(i, 12);
      drawRivet(i, 116);
      drawRivet(i, 140);
      drawRivet(i, 244);
    }
    textures.rivetPlateBump = toTexture(c, 2, 2, false);
  }

  // 4. Natural Oak Wood Planks (Color + Bump)
  {
    const c = makeCanvas(256, 256);
    const b = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const btx = b.getContext('2d');
    const planks = 6;
    const ph = 256 / planks;
    for (let p = 0; p < planks; p++) {
      const y0 = p * ph;
      const tone = rng.range(-14, 14);
      ctx.fillStyle = `rgb(${124 + tone},${85 + tone * 0.7},${52 + tone * 0.45})`;
      ctx.fillRect(0, y0, 256, ph);
      btx.fillStyle = '#888888';
      btx.fillRect(0, y0, 256, ph);

      for (let g = 0; g < 36; g++) {
        const gy = y0 + rng.range(1, ph - 1);
        ctx.strokeStyle = rng.chance(0.5) ? 'rgba(65,40,22,0.22)' : 'rgba(165,122,78,0.16)';
        ctx.lineWidth = rng.range(0.7, 2.0);
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(85, gy + rng.range(-2, 2), 170, gy + rng.range(-2, 2), 256, gy);
        ctx.stroke();

        btx.strokeStyle = 'rgba(110,110,110,0.35)';
        btx.beginPath();
        btx.moveTo(0, gy);
        btx.lineTo(256, gy);
        btx.stroke();
      }
      // Plank seam
      ctx.fillStyle = 'rgba(35,20,10,0.65)';
      ctx.fillRect(0, y0, 256, 2);
      btx.fillStyle = '#252525';
      btx.fillRect(0, y0, 256, 2);
    }
    textures.woodMap = toTexture(c, 2, 2, true);
    textures.woodBump = toTexture(b, 2, 2, false);
  }

  // 5. Dressed Limestone Masonry & Cobblestone (Color + Bump)
  {
    const c = makeCanvas(256, 256);
    const b = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const btx = b.getContext('2d');
    ctx.fillStyle = '#8d8578';
    ctx.fillRect(0, 0, 256, 256);
    btx.fillStyle = '#303030';
    btx.fillRect(0, 0, 256, 256);

    const rows = 8;
    const rh = 256 / rows;
    for (let r = 0; r < rows; r++) {
      const cols = 4;
      const cw = 256 / cols;
      const offset = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const x = col * cw + offset + 2;
        const y = r * rh + 2;
        const w = cw - 4;
        const h = rh - 4;
        const v = rng.range(-14, 14);
        ctx.fillStyle = `rgb(${194 + v},${184 + v},${166 + v})`;
        ctx.fillRect(x, y, w, h);
        // Subtle stone speckle
        for (let s = 0; s < 14; s++) {
          ctx.fillStyle = rng.chance(0.5) ? 'rgba(90,80,70,0.12)' : 'rgba(240,235,220,0.12)';
          ctx.fillRect(x + rng.range(0, w), y + rng.range(0, h), rng.range(2, 6), rng.range(2, 5));
        }
        const bv = Math.floor(175 + rng.range(-20, 20));
        btx.fillStyle = `rgb(${bv},${bv},${bv})`;
        btx.fillRect(x, y, w, h);
      }
    }
    textures.stoneMap = toTexture(c, 3, 3, true);
    textures.stoneBump = toTexture(b, 3, 3, false);
  }

  // 6. Stratified Cliff Rock (Bump + Rough variation)
  {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#707070';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 3) {
      const band = Math.floor(115 + Math.sin(y * 0.14) * 35 + rng.range(-18, 18));
      ctx.fillStyle = `rgb(${band},${band},${band})`;
      ctx.fillRect(0, y, 256, 3);
    }
    for (let i = 0; i < 320; i++) {
      const v = Math.floor(rng.range(60, 190));
      ctx.fillStyle = `rgba(${v},${v},${v},0.25)`;
      ctx.fillRect(rng.range(0, 256), rng.range(0, 256), rng.range(8, 36), rng.range(2, 6));
    }
    textures.rockStrataBump = toTexture(c, 4, 4, false);
  }

  // 7. Glazed Scalloped Roof Tiles (Bump + 3 Color variants)
  const makeRoofTileColor = (baseR, baseG, baseB) => {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = `rgb(${baseR - 30},${baseG - 25},${baseB - 20})`;
    ctx.fillRect(0, 0, 256, 256);
    const rows = 10;
    const cols = 8;
    const rh = 256 / rows;
    const cw = 256 / cols;
    for (let r = 0; r < rows + 1; r++) {
      const ox = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const cx = col * cw + ox;
        const cy = r * rh;
        const d = rng.range(-16, 16);
        ctx.fillStyle = `rgb(${Math.max(0, Math.min(255, baseR + d))},${Math.max(0, Math.min(255, baseG + d * 0.8))},${Math.max(0, Math.min(255, baseB + d * 0.7))})`;
        ctx.beginPath();
        ctx.arc(cx + cw * 0.5, cy, cw * 0.52, 0, Math.PI, false);
        ctx.lineTo(cx, cy - rh * 0.5);
        ctx.lineTo(cx + cw, cy - rh * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(20,14,10,0.35)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }
    return toTexture(c, 2, 2, true);
  };
  textures.roofTerracottaMap = makeRoofTileColor(168, 76, 54);
  textures.roofSlateMap = makeRoofTileColor(62, 88, 112);
  textures.roofCopperMap = makeRoofTileColor(70, 124, 108);

  {
    const b = makeCanvas(256, 256);
    const btx = b.getContext('2d');
    btx.fillStyle = '#404040';
    btx.fillRect(0, 0, 256, 256);
    const rows = 10;
    const cols = 8;
    const rh = 256 / rows;
    const cw = 256 / cols;
    for (let r = 0; r < rows + 1; r++) {
      const ox = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const cx = col * cw + ox;
        const cy = r * rh;
        const grad = btx.createLinearGradient(cx, cy - rh, cx, cy + cw * 0.45);
        grad.addColorStop(0, '#707070');
        grad.addColorStop(0.85, '#dcdcdc');
        grad.addColorStop(1, '#303030');
        btx.fillStyle = grad;
        btx.beginPath();
        btx.arc(cx + cw * 0.5, cy, cw * 0.5, 0, Math.PI, false);
        btx.lineTo(cx, cy - rh * 0.5);
        btx.lineTo(cx + cw, cy - rh * 0.5);
        btx.closePath();
        btx.fill();
      }
    }
    textures.roofTileBump = toTexture(b, 2, 2, false);
  }

  // 8. Woven Striped Awning Fabric
  const makeStripedFabric = (c1, c2) => {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 === 0 ? c1 : c2;
      ctx.fillRect(i * 32, 0, 32, 256);
    }
    // Fine canvas weave crosshatch
    ctx.fillStyle = 'rgba(0,0,0,0.06)';
    for (let y = 0; y < 256; y += 4) ctx.fillRect(0, y, 256, 1);
    for (let x = 0; x < 256; x += 4) ctx.fillRect(x, 0, 1, 256);
    return toTexture(c, 1, 1, true);
  };
  textures.awningRedMap = makeStripedFabric('#b5493a', '#ede2cc');
  textures.awningBlueMap = makeStripedFabric('#355678', '#ede2cc');
  textures.awningOchreMap = makeStripedFabric('#c78d36', '#f2e8d4');

  // 9. Airship Envelope Panelled Fabric
  {
    const c = makeCanvas(512, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#e8dcc4';
    ctx.fillRect(0, 0, 512, 256);
    // Decorative Victorian livery bands
    ctx.fillStyle = '#a83c32';
    ctx.fillRect(0, 96, 512, 26);
    ctx.fillStyle = '#c89b44';
    ctx.fillRect(0, 122, 512, 10);
    ctx.fillStyle = '#2c4866';
    ctx.fillRect(0, 132, 512, 22);
    // Longitudinal rib seams
    ctx.strokeStyle = 'rgba(70, 50, 35, 0.28)';
    ctx.lineWidth = 2;
    for (let x = 0; x < 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
    for (let y = 0; y < 256; y += 42) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    textures.airshipEnvelopeMap = toTexture(c, 1, 1, true);
  }

  // 10. Mechanical Leather/Canvas Drive Belt (scrolling UVs show moving stitched segments & brass cleats!)
  {
    const c = makeCanvas(256, 64);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#3c2a1d';
    ctx.fillRect(0, 0, 256, 64);
    ctx.fillStyle = '#4e3726';
    ctx.fillRect(0, 8, 256, 48);
    // Brass cleats / lacing bars so belt motion is unmistakable!
    for (let x = 8; x < 256; x += 32) {
      ctx.fillStyle = '#c49646';
      ctx.fillRect(x, 10, 6, 44);
      ctx.fillStyle = '#22160d';
      ctx.fillRect(x + 6, 10, 3, 44);
    }
    // Edge stitching
    ctx.strokeStyle = '#9b7b4e';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.lineTo(256, 6);
    ctx.moveTo(0, 58);
    ctx.lineTo(256, 58);
    ctx.stroke();
    textures.driveBeltMap = toTexture(c, 1, 1, true);
  }

  // 11. Ornate Roman Numeral Clock Face Dial (512x512)
  {
    const c = makeCanvas(512, 512);
    const ctx = c.getContext('2d');
    const cx = 256;
    const cy = 256;

    // Warm ivory enamel dial with subtle aged radial vignette
    const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 250);
    grad.addColorStop(0, '#fdf6e4');
    grad.addColorStop(0.75, '#f2e3c0');
    grad.addColorStop(1, '#c8b080');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 250, 0, Math.PI * 2);
    ctx.fill();

    // Outer gilt rings & minute ticks
    ctx.strokeStyle = '#3a2b18';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, 236, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 214, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, 146, 0, Math.PI * 2);
    ctx.stroke();

    for (let m = 0; m < 60; m++) {
      const a = (m / 60) * Math.PI * 2 - Math.PI / 2;
      const isHr = m % 5 === 0;
      const r0 = isHr ? 214 : 222;
      const r1 = 236;
      ctx.strokeStyle = isHr ? '#2a1d0f' : '#5e4a30';
      ctx.lineWidth = isHr ? 5 : 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }

    // Inner filigree sunburst star
    ctx.strokeStyle = 'rgba(165, 118, 42, 0.48)';
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r = i % 2 === 0 ? 132 : 84;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.stroke();
    }

    // Roman numerals
    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx.fillStyle = '#23180c';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const x = cx + Math.cos(a) * 180;
      const y = cy + Math.sin(a) * 180;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a + Math.PI / 2);
      ctx.fillText(numerals[i], 0, 0);
      ctx.restore();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    textures.clockDialMap = tex;
  }

  // 12. Central Plaza Compass Rose Medallion (512x512)
  {
    const c = makeCanvas(512, 512);
    const ctx = c.getContext('2d');
    const cx = 256;
    const cy = 256;
    ctx.fillStyle = '#c8bfb0';
    ctx.fillRect(0, 0, 512, 512);

    // Concentric inlaid stone rings
    const rings = [245, 225, 190, 140, 80];
    rings.forEach((r, idx) => {
      ctx.strokeStyle = idx % 2 === 0 ? '#a8833e' : '#7b7468';
      ctx.lineWidth = idx === 0 ? 10 : 5;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    // 8-point brass compass star
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const len = i % 2 === 0 ? 215 : 155;
      ctx.fillStyle = i % 2 === 0 ? '#b78d3d' : '#6f6556';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a - 0.14) * 38, cy + Math.sin(a - 0.14) * 38);
      ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
      ctx.lineTo(cx + Math.cos(a + 0.14) * 38, cy + Math.sin(a + 0.14) * 38);
      ctx.closePath();
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    textures.plazaCompassMap = tex;
  }

  // 13. Soft radial puff texture for clouds, steam, chimney smoke, and waterfall mist
  {
    const c = makeCanvas(128, 128);
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    grad.addColorStop(0.0, 'rgba(255,255,255,1.0)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.75)');
    grad.addColorStop(0.7, 'rgba(255,255,255,0.22)');
    grad.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    textures.softPuffMap = tex;
  }

  // 14. Warm Plaster Stucco (Half-timbered house walls)
  {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#e5dac5';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 650; i++) {
      const s = rng.chance(0.5) ? 'rgba(190,175,150,0.18)' : 'rgba(255,250,240,0.18)';
      ctx.fillStyle = s;
      ctx.fillRect(rng.range(0, 256), rng.range(0, 256), rng.range(3, 14), rng.range(3, 14));
    }
    textures.plasterMap = toTexture(c, 2, 2, true);
  }

  return textures;
}
