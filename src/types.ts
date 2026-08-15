/**
 * Shared type definitions for LumenFlow.
 */

/** A single animation step. Receives time, delta and the drawing context. */
export type FrameCallback = (
  t: number,
  delta: number,
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
) => void;

/** A 3-component color, each channel in the range 0..255 (or 0..1 when `unit` is true). */
export interface RGB {
  r: number;
  g: number;
  b: number;
}

/** A color expressed as a CSS color string or an RGB tuple/channel object. */
export type ColorInput = string | RGB | [number, number, number];

/** Options passed to an effect's `update`/`draw` lifecycle. */
export interface EffectContext {
  /** Canvas 2D rendering context. */
  ctx: CanvasRenderingContext2D;
  /** Current canvas pixel width. */
  width: number;
  /** Current canvas pixel height. */
  height: number;
  /** Elapsed time in seconds since the effect started. */
  time: number;
  /** Time since the previous frame in seconds. */
  delta: number;
  /** Global blend mode to apply, if any. */
  blendMode?: GlobalCompositeOperation;
}

/** Rendering options common to every effect. */
export interface EffectOptions {
  /** Color palette used by the effect. */
  colors?: ColorInput[];
  /** Global opacity multiplier in the range 0..1. */
  opacity?: number;
  /** Blend mode applied to the drawing layers. */
  blendMode?: GlobalCompositeOperation;
  /** Whether the effect should auto-fit to the canvas on resize. */
  responsive?: boolean;
}

/** User-facing configuration for the LumenFlow engine. */
export interface LumenFlowOptions {
  /** Canvas element to attach to. Required. */
  canvas: HTMLCanvasElement;
  /** The effect preset to run. */
  effect?: string;
  /** Custom effect options merged on top of the preset defaults. */
  options?: EffectOptions;
  /** Whether to automatically start the animation loop. Default: true. */
  autostart?: boolean;
  /** Whether to pause the loop when the tab is hidden. Default: true. */
  pauseOnHidden?: boolean;
  /** Pixel ratio used for crisp rendering on HiDPI screens. Default: device pixel ratio. */
  pixelRatio?: number;
  /** Keep the canvas visually empty until the first frame is drawn. */
  clear?: boolean;
  /** How CSS-size changes are tracked. Default: window resize events. */
  resizeTiming?: "observe" | "resize";
}

/** A factory that produces a draw callback for a given set of options. */
export type EffectFactory = (options: Required<EffectOptions>) => FrameCallback;