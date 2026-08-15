import type { EffectOptions, FrameCallback } from "../types";
import { hslToRgb } from "../math";

export interface PlasmaOptions extends EffectOptions {
  speed?: number;
  cellSize?: number;
  hueShift?: boolean;
}

/**
 * Create a classic plasma effect: a smooth, colorful swirling field computed
 * per-pixel on ImageData. Renders into a low-res buffer and scales it up for
 * a soft, dreamy look.
 */
export function createPlasma(options: Required<EffectOptions>): FrameCallback {
  const opts = options as Required<PlasmaOptions>;
  const speed = opts.speed ?? 0.6;
  const cellSize = opts.cellSize ?? 6;
  const hueShift = opts.hueShift ?? true;

  let buffer: HTMLCanvasElement | null = null;
  let bufCtx: CanvasRenderingContext2D | null = null;
  let imageData: ImageData | null = null;
  let bw = 0;
  let bh = 0;

  const ensureBuffer = (w: number, h: number) => {
    const targetW = Math.max(1, Math.ceil(w / cellSize));
    const targetH = Math.max(1, Math.ceil(h / cellSize));
    if (buffer && bw === targetW && bh === targetH) return;
    bw = targetW;
    bh = targetH;
    buffer = document.createElement("canvas");
    buffer.width = bw;
    buffer.height = bh;
    bufCtx = buffer.getContext("2d");
    imageData = bufCtx!.createImageData(bw, bh);
  };

  return (t, _delta, ctx, w, h) => {
    ensureBuffer(w, h);
    const data = imageData!.data;
    const time = t * speed;

    for (let y = 0; y < bh; y++) {
      for (let x = 0; x < bw; x++) {
        const cx = x / bw;
        const cy = y / bh;
        const v =
          Math.sin(cx * 12 + time) +
          Math.sin(cy * 10 + time * 0.8) +
          Math.sin((cx + cy) * 9 + time * 0.6) +
          Math.sin(Math.hypot(cx - 0.5, cy - 0.5) * 18 - time);
        const value = v / 4; // ~[-1, 1]
        const hue = (value * 180 + 180 + (hueShift ? time * 40 : 0)) % 360;
        const sat = 0.85;
        const light = 0.5 + value * 0.25;
        const rgb = hslToRgb(hue, sat, Math.max(0, Math.min(1, light)));
        const idx = (y * bw + x) * 4;
        data[idx] = rgb.r;
        data[idx + 1] = rgb.g;
        data[idx + 2] = rgb.b;
        data[idx + 3] = 255;
      }
    }

    bufCtx!.putImageData(imageData!, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(buffer!, 0, 0, w, h);
  };
}