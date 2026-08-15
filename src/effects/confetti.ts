import type { EffectOptions, FrameCallback, RGB } from "../types";
import { createRandom, lerp, rgbToCss } from "../math";
import { normalizeColors, resolvePalette } from "./_utils";

const DEFAULT_PALETTE: RGB[] = [
  { r: 255, g: 122, b: 168 },
  { r: 255, g: 197, b: 92 },
  { r: 116, g: 235, b: 213 },
  { r: 130, g: 170, b: 255 },
  { r: 255, g: 255, b: 255 },
];

interface Confetto {
  x: number;
  y: number;
  vx: number;
  vy: number;
  g: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  color: RGB;
  shape: "rect" | "circle";
}

export interface ConfettiOptions extends EffectOptions {
  quantity?: number;
  gravity?: number;
  wind?: number;
  intensity?: number;
}

/**
 * Create a confetti burst effect: celebratory pieces that fall, flutter and
 * spin across the canvas. Perfect for success states and happy moments.
 */
export function createConfetti(options: Required<EffectOptions>): FrameCallback {
  const opts = options as Required<ConfettiOptions>;
  const palette = resolvePalette(normalizeColors(options.colors), DEFAULT_PALETTE);
  const quantity = opts.quantity ?? 150;
  const gravity = opts.gravity ?? 900;
  const wind = opts.wind ?? 40;
  const intensity = opts.intensity ?? 1;

  let pieces: Confetto[] = [];
  let width = 0;
  let height = 0;

  const spawn = (rand: () => number): Confetto => ({
    x: rand() * width,
    y: -20 - rand() * height * 0.3,
    vx: (rand() - 0.5) * 120,
    vy: (20 + rand() * 60) * intensity,
    g: gravity * (0.8 + rand() * 0.4),
    size: lerp(4, 9, rand()),
    rotation: rand() * Math.PI * 2,
    rotSpeed: (rand() - 0.5) * 12,
    color: palette[Math.floor(rand() * palette.length)],
    shape: rand() > 0.5 ? "rect" : "circle",
  });

  return (t, delta, ctx, w, h) => {
    width = w;
    height = h;
    if (pieces.length !== quantity) {
      const rand = createRandom();
      pieces = Array.from({ length: quantity }, () => spawn(rand));
    }

    ctx.clearRect(0, 0, w, h);

    for (const p of pieces) {
      p.vy += p.g * delta;
      p.vx += Math.sin(t + p.rotation) * wind * delta;
      p.x += p.vx * delta;
      p.y += p.vy * delta;
      p.rotation += p.rotSpeed * delta;

      // respawn once it leaves the bottom
      if (p.y > h + 30) {
        p.x = Math.random() * w;
        p.y = -20;
        p.vy = (20 + Math.random() * 60) * intensity;
      }

      const alpha = 1;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = rgbToCss(p.color, alpha);
      if (p.shape === "rect") {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  };
}