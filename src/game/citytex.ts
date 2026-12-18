// The city's textures, painted in code when the game starts: lit window grids,
// wet tar roofs with puddles, neon sign panels and the rain-streaked glass.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { fbmField, makeRng } from './textures';

function ctxOf(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2d context unavailable');
  return ctx;
}

function texture(canvas: HTMLCanvasElement, color: boolean): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

export interface Facade { map: THREE.CanvasTexture; glow: THREE.CanvasTexture }

/**
 * One tile of a facade, 4 m wide and 4 m tall: concrete with two storeys of
 * windows. `warm` picks the colour of the lit rooms.
 */
export function facadeTexture(kit: Kit, seed: number, tone: [number, number, number], warm: string[]): Facade {
  const W = 256;
  const H = 512;
  const rng = makeRng(seed);
  const base = kit.canvas2d(W, H);
  const glow = kit.canvas2d(W, H);
  const b = ctxOf(base);
  const g = ctxOf(glow);
  const noise = fbmField(128, 32, 4, seed);
  const img = b.createImageData(W, H);
  for (let y = 0; y < H; y += 1) {
    for (let x = 0; x < W; x += 1) {
      const n = noise[((y >> 2) % 128) * 128 + ((x >> 1) % 128)];
      const streak = 0.85 + 0.15 * Math.sin(x * 0.7 + n * 6);
      const i = (y * W + x) * 4;
      img.data[i] = tone[0] * (0.7 + n * 0.5) * streak;
      img.data[i + 1] = tone[1] * (0.7 + n * 0.5) * streak;
      img.data[i + 2] = tone[2] * (0.7 + n * 0.5) * streak;
      img.data[i + 3] = 255;
    }
  }
  b.putImageData(img, 0, 0);
  g.fillStyle = '#000';
  g.fillRect(0, 0, W, H);
  // Eight storeys of four windows in this tile (each storey 0.5 of the 4 m tile's height is drawn as 64 px).
  const rows = 8;
  const cols = 4;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x = c * 64 + 10;
      const y = r * 64 + 14;
      const w = 44;
      const h = 36;
      b.fillStyle = '#07090e';
      b.fillRect(x - 2, y - 2, w + 4, h + 4);
      const lit = rng() < 0.36;
      if (lit) {
        const col = warm[Math.floor(rng() * warm.length)];
        b.fillStyle = col;
        b.fillRect(x, y, w, h);
        g.fillStyle = col;
        g.globalAlpha = 0.55 + rng() * 0.45;
        g.fillRect(x, y, w, h);
        g.globalAlpha = 1;
        // A blind or a figure in some rooms.
        if (rng() < 0.4) {
          b.fillStyle = 'rgba(0,0,0,0.45)';
          g.fillStyle = 'rgba(0,0,0,0.6)';
          const bh = h * (0.3 + rng() * 0.5);
          b.fillRect(x, y, w, bh);
          g.fillRect(x, y, w, bh);
        }
      } else {
        b.fillStyle = rng() < 0.5 ? '#10151f' : '#0b0f17';
        b.fillRect(x, y, w, h);
        b.fillStyle = 'rgba(120,150,200,0.08)';
        b.fillRect(x, y, w, h * 0.35);
      }
    }
    b.fillStyle = 'rgba(0,0,0,0.35)';
    b.fillRect(0, r * 64 + 56, W, 4);
  }
  return { map: texture(base, true), glow: texture(glow, true) };
}

export interface RoofTex { map: THREE.CanvasTexture; rough: THREE.CanvasTexture }

/** Wet tar paper with seams, grit and standing water. 8 m to a tile. */
export function roofTexture(kit: Kit, seed: number): RoofTex {
  const S = 256;
  const map = kit.canvas2d(S, S);
  const rough = kit.canvas2d(S, S);
  const m = ctxOf(map);
  const r = ctxOf(rough);
  const field = fbmField(S, 64, 5, seed);
  const puddles = fbmField(S, 96, 3, seed + 7);
  const a = m.createImageData(S, S);
  const b = r.createImageData(S, S);
  for (let i = 0; i < S * S; i += 1) {
    const n = field[i];
    const wet = Math.max(0, Math.min(1, (puddles[i] - 0.56) * 7));
    const seam = (i % S) % 64 < 2 || Math.floor(i / S) % 96 < 2 ? 0.6 : 1;
    const v = (28 + n * 34) * seam * (1 - wet * 0.45);
    a.data[i * 4] = v * 0.92;
    a.data[i * 4 + 1] = v * 0.95;
    a.data[i * 4 + 2] = v * 1.08;
    a.data[i * 4 + 3] = 255;
    const ro = (0.62 + n * 0.3) * (1 - wet * 0.85);
    b.data[i * 4] = ro * 255;
    b.data[i * 4 + 1] = ro * 255;
    b.data[i * 4 + 2] = ro * 255;
    b.data[i * 4 + 3] = 255;
  }
  m.putImageData(a, 0, 0);
  r.putImageData(b, 0, 0);
  return { map: texture(map, true), rough: texture(rough, false) };
}

/** Asphalt for the street far below, with lane paint. */
export function streetTexture(kit: Kit, seed: number): RoofTex {
  const S = 256;
  const map = kit.canvas2d(S, S);
  const rough = kit.canvas2d(S, S);
  const m = ctxOf(map);
  const r = ctxOf(rough);
  const field = fbmField(S, 32, 4, seed);
  const a = m.createImageData(S, S);
  const b = r.createImageData(S, S);
  for (let i = 0; i < S * S; i += 1) {
    const v = 14 + field[i] * 22;
    a.data[i * 4] = v; a.data[i * 4 + 1] = v; a.data[i * 4 + 2] = v * 1.15; a.data[i * 4 + 3] = 255;
    const ro = 0.25 + field[i] * 0.4;
    b.data[i * 4] = ro * 255; b.data[i * 4 + 1] = ro * 255; b.data[i * 4 + 2] = ro * 255; b.data[i * 4 + 3] = 255;
  }
  m.putImageData(a, 0, 0);
  r.putImageData(b, 0, 0);
  m.fillStyle = 'rgba(220,200,120,0.55)';
  for (let y = 0; y < S; y += 32) m.fillRect(S / 2 - 2, y, 4, 18);
  return { map: texture(map, true), rough: texture(rough, false) };
}

const SIGN_WORDS = ['NOODLE', 'HOTEL', 'KARAOKE', 'BAR 24', 'PHARMACY', 'RAMEN', 'ARCADE', 'TAILOR', 'DINER', 'PAWN', 'DUMPLING', 'LAUNDRY'];

/** A neon sign: a word in glowing tubes on a dark panel. */
export function signTexture(kit: Kit, index: number, color: string): THREE.CanvasTexture {
  const W = 256;
  const H = 64;
  const canvas = kit.canvas2d(W, H);
  const c = ctxOf(canvas);
  c.fillStyle = '#050507';
  c.fillRect(0, 0, W, H);
  const word = SIGN_WORDS[index % SIGN_WORDS.length];
  c.font = '700 40px system-ui, sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.shadowColor = color;
  c.shadowBlur = 14;
  c.fillStyle = color;
  c.fillText(word, W / 2, H / 2 + 2);
  c.shadowBlur = 0;
  c.fillStyle = 'rgba(255,255,255,0.7)';
  c.fillText(word, W / 2, H / 2 + 2);
  c.strokeStyle = color;
  c.lineWidth = 3;
  c.strokeRect(4, 4, W - 8, H - 8);
  return texture(canvas, true);
}

/** Rain-streaked, cracked skylight glass. `cracks` adds fracture lines. */
export function glassTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const S = 256;
  const canvas = kit.canvas2d(S, S);
  const c = ctxOf(canvas);
  const rng = makeRng(seed);
  c.fillStyle = 'rgba(150,190,230,0.55)';
  c.fillRect(0, 0, S, S);
  c.strokeStyle = 'rgba(20,26,34,1)';
  c.lineWidth = 6;
  for (let i = 0; i <= 4; i += 1) {
    c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, S); c.stroke();
    c.beginPath(); c.moveTo(0, i * 64); c.lineTo(S, i * 64); c.stroke();
  }
  c.strokeStyle = 'rgba(230,240,255,0.35)';
  c.lineWidth = 1;
  for (let i = 0; i < 70; i += 1) {
    const x = rng() * S;
    const y = rng() * S;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rng() - 0.5) * 4, y + 6 + rng() * 18); c.stroke();
  }
  return texture(canvas, true);
}

/** Soft round spot for searchlight pools and glows. */
export function spotTexture(kit: Kit): THREE.CanvasTexture {
  const S = 128;
  const canvas = kit.canvas2d(S, S);
  const c = ctxOf(canvas);
  const g = c.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.55, 'rgba(255,255,255,0.65)');
  g.addColorStop(0.85, 'rgba(255,255,255,0.25)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g;
  c.fillRect(0, 0, S, S);
  return texture(canvas, false);
}

/** A vertical fade for light beams: bright at the source, gone at the far end. */
export function beamTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(8, 128);
  const c = ctxOf(canvas);
  const g = c.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.7, 'rgba(255,255,255,0.35)');
  g.addColorStop(1, 'rgba(255,255,255,0.9)');
  c.fillStyle = g;
  c.fillRect(0, 0, 8, 128);
  return texture(canvas, false);
}
