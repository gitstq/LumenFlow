import type { EffectOptions, FrameCallback, RGB } from "../types";
import { Noise, createRandom, lerp, rgbToCss } from "../math";
import { normalizeColors, resolvePalette } from "./_utils";

const DEFAULT_PALETTE: RGB[] = [
  { r: 255, g: 122, b: 168 },
  { r: 255, g: 197, b: 92 },
  { r: 116, g: 235, b: 213 },
  { r: 130, g: 170, b: 255 },
];

interface FlowParticle {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  color: RGB;
  size: number;
}

export interface FlowFieldOptions extends EffectOptions {
  quantity?: number;
  speed?: number;
  scale?: number;
  lineWidth?: number;
  fade?: number;
}

/**
 * Create a flow-field effect: thousands of particles tracing Perlin-noise
 * streamlines to reveal elegant, organic ribbon patterns.
 */
export function createFlowField(
  options: Required<EffectOptions>,
): FrameCallback {
  const opts = options as Required<FlowFieldOptions>;
  const palette = resolvePalette(normalizeColors(options.colors), DEFAULT_PALETTE);
  const quantity = opts.quantity ?? 900;
  const speed = opts.speed ?? 60;
  const scale = opts.scale ?? 0.004;
  const lineWidth = opts.lineWidth ?? 1.2;
  const fade = opts.fade ?? 0.06;

  const noise = new Noise();
  let particles: FlowParticle[] = [];
  let width = 0;
  let height = 0;

  const spawn = (rand: () => number): FlowParticle => ({
    x: rand() * width,
    y: rand() * height,
    prevX: 0,
    prevY: 0,
    color: palette[Math.floor(rand() * palette.length)],
    size: lerp(0.8, 2, rand()),
  });

  return (t, delta, ctx, w, h) => {
    width = w;
    height = h;
    if (particles.length !== quantity) {
      const rand = createRandom();
      particles = Array.from({ length: quantity }, () => spawn(rand));
    }

    ctx.fillStyle = `rgba(6, 8, 18, ${fade})`;
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = lineWidth;

    const time = t * 0.06;
    for (const p of particles) {
      const nx = noise.at(p.x * scale + time, p.y * scale + time);
      const ny = noise.at(p.x * scale - time + 100, p.y * scale + time + 100);
      const angle = nx * Math.PI * 2 + ny;
      const vx = Math.cos(angle) * speed * delta;
      const vy = Math.sin(angle) * speed * delta;

      p.prevX = p.x;
      p.prevY = p.y;
      p.x += vx;
      p.y += vy;

      // fade & respawn at edges
      if (
        p.x < -20 || p.x > w + 20 || p.y < -20 || p.y > h + 20
      ) {
        p.x = Math.random() * w;
        p.y = Math.random() * h;
        p.prevX = p.x;
        p.prevY = p.y;
      }

      const alpha = 0.9;
      ctx.strokeStyle = rgbToCss(p.color, alpha);
      ctx.beginPath();
      ctx.moveTo(p.prevX, p.prevY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }
  };
}