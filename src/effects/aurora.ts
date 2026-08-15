import type { EffectOptions, FrameCallback, RGB } from "../types";
import { Noise, rgbToCss } from "../math";
import { normalizeColors, resolvePalette } from "./_utils";

const DEFAULT_PALETTE: RGB[] = [
  { r: 34, g: 211, b: 166 },
  { r: 96, g: 149, b: 255 },
  { r: 186, g: 85, b: 255 },
  { r: 255, g: 122, b: 190 },
];

export interface AuroraOptions extends EffectOptions {
  bands?: number;
  speed?: number;
  intensity?: number;
}

/**
 * Create a flowing aurora effect: layered translucent ribbons that drift and
 * blend like northern lights above a dark sky.
 */
export function createAurora(options: Required<EffectOptions>): FrameCallback {
  const opts = options as Required<AuroraOptions>;
  const palette = resolvePalette(normalizeColors(options.colors), DEFAULT_PALETTE);
  const bands = opts.bands ?? 4;
  const speed = opts.speed ?? 0.35;
  const intensity = opts.intensity ?? 0.5;

  const noise = new Noise();

  return (t, _delta, ctx, w, h) => {
    // dark sky base
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "rgb(6, 8, 18)";
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = "lighter";

    const time = t * speed;
    for (let b = 0; b < bands; b++) {
      const color = palette[b % palette.length];
      const bandHeight = h * (0.28 + 0.14 * Math.sin(t * 0.2 + b * 1.7));
      const offset = b * 40;

      // build a vertical gradient for the band
      const grad = ctx.createLinearGradient(0, h * 0.15, 0, h * 0.75);
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(0.5, rgbToCss(color, 0.5 * intensity));
      grad.addColorStop(1, "rgba(0,0,0,0)");

      ctx.fillStyle = grad;
      ctx.beginPath();
      const step = 24;
      for (let x = 0; x <= w; x += step) {
        const n1 = noise.at(x * 0.004 + offset, time);
        const n2 = noise.at(x * 0.01 - time * 0.5 + offset, time * 0.7);
        const y = h * 0.4 + n1 * bandHeight * 0.5 + n2 * bandHeight * 0.15;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let x = w; x >= 0; x -= step) {
        const n1 = noise.at(x * 0.004 + offset, time + 3);
        const y = h * 0.4 + n1 * bandHeight * 0.5 + bandHeight * 0.25;
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    }

    ctx.globalCompositeOperation = "source-over";
  };
}