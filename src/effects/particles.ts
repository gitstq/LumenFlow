import type { EffectOptions, FrameCallback, RGB } from "../types";
import { createRandom, lerp, rgbToCss, wrap } from "../math";
import { normalizeColors, resolvePalette } from "./_utils";

const DEFAULT_PALETTE: RGB[] = [
  { r: 255, g: 122, b: 168 },
  { r: 255, g: 197, b: 92 },
  { r: 116, g: 235, b: 213 },
  { r: 130, g: 170, b: 255 },
  { r: 255, g: 255, b: 255 },
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: RGB;
}

export interface ParticlesOptions extends EffectOptions {
  quantity?: number;
  speed?: number;
  sizeMin?: number;
  sizeMax?: number;
  trail?: number;
}

/**
 * Create a twinkling particle-field effect: drifting glowing dots with soft
 * additive blending and gentle trails.
 */
export function createParticles(options: Required<EffectOptions>): FrameCallback {
  const opts = options as Required<ParticlesOptions>;
  const palette = resolvePalette(normalizeColors(options.colors), DEFAULT_PALETTE);
  const quantity = opts.quantity ?? 120;
  const speed = opts.speed ?? 40;
  const sizeMin = opts.sizeMin ?? 1.5;
  const sizeMax = opts.sizeMax ?? 4.5;
  const trail = opts.trail ?? 0.12;

  let particles: Particle[] = [];
  let width = 0;
  let height = 0;

  const spawn = (rand: () => number): Particle => ({
    x: rand() * width,
    y: rand() * height,
    vx: (rand() - 0.5) * speed,
    vy: (rand() - 0.5) * speed,
    size: lerp(sizeMin, sizeMax, rand()),
    life: 0,
    maxLife: 1 + rand() * 2,
    color: palette[Math.floor(rand() * palette.length)],
  });

  return (t, delta, ctx, w, h) => {
    width = w;
    height = h;
    if (particles.length !== quantity) {
      const rand = createRandom();
      particles = Array.from({ length: quantity }, () =>
        spawn(rand),
      );
    }

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = `rgba(0,0,0,${trail})`;
    ctx.fillRect(0, 0, w, h);

    for (const p of particles) {
      p.life += delta;
      // gentle drift with a sine sway
      p.x += p.vx * delta + Math.sin(t + p.life * 2) * 10 * delta;
      p.y += p.vy * delta + Math.cos(t + p.life) * 10 * delta;
      p.x = wrap(p.x, 0, w);
      p.y = wrap(p.y, 0, h);

      const fade = Math.max(0, 1 - p.life / p.maxLife);
      const alpha = 0.25 + 0.75 * fade;
      const glow = p.size * (1.5 + 0.5 * Math.sin(t * 3 + p.life * 5));

      ctx.fillStyle = rgbToCss(p.color, alpha);
      ctx.beginPath();
      ctx.arc(p.x, p.y, glow, 0, Math.PI * 2);
      ctx.fill();
    }
  };
}