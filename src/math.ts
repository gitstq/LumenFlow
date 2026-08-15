import type { RGB, ColorInput } from "./types";

/** Linear interpolation between two numbers. */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Clamp a number to the inclusive range [min, max]. */
export function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

/** Map a value from one range to another. */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
): number {
  if (inMax === inMin) return outMin;
  const t = (value - inMin) / (inMax - inMin);
  return lerp(outMin, outMax, t);
}

/** Wrap a value so it always falls in [min, max). */
export function wrap(value: number, min: number, max: number): number {
  const range = max - min;
  return ((value - min) % range + range) % range + min;
}

/** Smoothstep easing: 0 at t<=0, 1 at t>=1. */
export function smoothstep(t: number): number {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

/** A tiny deterministic PRNG (mulberry32). */
export function createRandom(seed = 0x9e3779b9): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Parse a CSS color string into 0..255 RGB channels. Falls back to white. */
export function parseColor(input: string): RGB {
  const el = document.createElement("canvas");
  el.width = 1;
  el.height = 1;
  const ctx = el.getContext("2d");
  if (!ctx) return { r: 255, g: 255, b: 255 };
  ctx.fillStyle = input;
  ctx.fillRect(0, 0, 1, 1);
  const data = ctx.getImageData(0, 0, 1, 1).data;
  return { r: data[0], g: data[1], b: data[2] };
}

/** Normalize any supported color input into an RGB object. */
export function toRgb(color: ColorInput): RGB {
  if (typeof color === "string") return parseColor(color);
  if (Array.isArray(color)) return { r: color[0], g: color[1], b: color[2] };
  return color;
}

/** Convert an RGB object into a CSS rgb() string. */
export function rgbToCss(rgb: RGB, alpha = 1): string {
  return `rgba(${Math.round(rgb.r)}, ${Math.round(rgb.g)}, ${Math.round(
    rgb.b,
  )}, ${alpha})`;
}

/** Blend two RGB colors by factor t (0 = a, 1 = b). */
export function mix(a: RGB, b: RGB, t: number): RGB {
  return {
    r: lerp(a.r, b.r, t),
    g: lerp(a.g, b.g, t),
    b: lerp(a.b, b.b, t),
  };
}

/** Convert a hue (degrees) + saturation + lightness to RGB. */
export function hslToRgb(h: number, s: number, l: number): RGB {
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) =>
    l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return { r: f(0) * 255, g: f(8) * 255, b: f(4) * 255 };
}

/** A simple Perlin-like smooth noise based on an LCG lattice. */
export class Noise {
  private p: Uint8Array;
  private static readonly perm = (() => {
    const arr = new Uint8Array(512);
    const base = new Uint8Array(256);
    for (let i = 0; i < 256; i++) base[i] = i;
    // deterministic shuffle
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(((i * 1103515245 + 12345) % 65536) / 65536 * (i + 1));
      [base[i], base[j]] = [base[j], base[i]];
    }
    for (let i = 0; i < 512; i++) arr[i] = base[i & 255];
    return arr;
  })();

  constructor() {
    this.p = Noise.perm;
  }

  private fade(t: number): number {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  private grad(hash: number, x: number, y: number): number {
    const h = hash & 7;
    const u = h < 4 ? x : y;
    const v = h < 4 ? y : x;
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
  }

  /** 2D value at (x, y) in the range roughly [-1, 1]. */
  at(x: number, y: number): number {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    x -= Math.floor(x);
    y -= Math.floor(y);
    const u = this.fade(x);
    const v = this.fade(y);
    const p = this.p;
    const A = p[X] + Y;
    const B = p[X + 1] + Y;
    return lerp(
      lerp(this.grad(p[A], x, y), this.grad(p[B], x - 1, y), u),
      lerp(
        this.grad(p[A + 1], x, y - 1),
        this.grad(p[B + 1], x - 1, y - 1),
        u,
      ),
      v,
    );
  }
}