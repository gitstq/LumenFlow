import type {
  LumenFlowOptions,
  EffectOptions,
  EffectFactory,
  FrameCallback,
} from "./types";
import { clamp } from "./math";

/** Default options merged into every effect. */
export const DEFAULT_EFFECT_OPTIONS: Required<EffectOptions> = {
  colors: [],
  opacity: 1,
  blendMode: "source-over",
  responsive: true,
};

/**
 * LumenFlow — a tiny, zero-dependency generative visual-effects engine.
 *
 * Attach it to a canvas, pick an effect preset, and it draws an animated
 * scene for you. Works everywhere a `<canvas>` does.
 */
export class LumenFlow {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private factory: EffectFactory;
  private options: Required<EffectOptions>;
  private draw: FrameCallback;
  private rafId = 0;
  private startTime = 0;
  private lastTime = 0;
  private running = false;
  private pixelRatio: number;
  private pauseOnHidden: boolean;
  private onVisibility: () => void;
  private resizeObserver: ResizeObserver | null = null;

  /** The effect name currently in use. */
  readonly effectName: string;

  constructor(opts: LumenFlowOptions) {
    this.canvas = opts.canvas;
    const context = this.canvas.getContext("2d");
    if (!context) {
      throw new Error("LumenFlow: unable to obtain a 2D rendering context.");
    }
    this.ctx = context;

    this.effectName = opts.effect ?? "aurora";
    const factory = registry[this.effectName];
    if (!factory) {
      throw new Error(
        `LumenFlow: unknown effect "${this.effectName}". Available: ${Object.keys(
          registry,
        ).join(", ")}`,
      );
    }
    this.factory = factory;
    this.pixelRatio = opts.pixelRatio ?? Math.min(window.devicePixelRatio || 1, 2);
    this.pauseOnHidden = opts.pauseOnHidden ?? true;

    this.options = {
      ...DEFAULT_EFFECT_OPTIONS,
      ...(opts.options ?? {}),
    };
    this.draw = this.factory(this.options);

    this.onVisibility = () => {
      if (document.hidden) {
        this.stop();
      } else if (this.running === false && this.pauseOnHidden) {
        this.start();
      }
    };

    this.resize();
    if (opts.clear !== false) this.clear();

    if (opts.resizeTiming === "observe") {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.canvas);
    } else {
      window.addEventListener("resize", this.resizeBound);
    }

    if (opts.autostart ?? true) this.start();
  }

  private resizeBound = () => this.resize();

  /** Resize the backing store to match the canvas CSS size × pixel ratio. */
  resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width * this.pixelRatio));
    const h = Math.max(1, Math.round(rect.height * this.pixelRatio));
    if (this.canvas.width !== w) this.canvas.width = w;
    if (this.canvas.height !== h) this.canvas.height = h;
    this.ctx.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
  }

  /** Fill the canvas with a transparent frame (erases the previous frame). */
  clear(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  /** Update the effect with a fresh options object (colors, opacity, etc.). */
  setOptions(options: EffectOptions): void {
    this.options = { ...this.options, ...options };
    this.draw = this.factory(this.options);
  }

  /** Start the animation loop. Safe to call repeatedly. */
  start(): void {
    if (this.running) return;
    document.addEventListener("visibilitychange", this.onVisibility);
    this.running = true;
    this.startTime = performance.now() / 1000;
    this.lastTime = this.startTime;
    const tick = () => {
      if (!this.running) return;
      const now = performance.now() / 1000;
      const delta = Math.min(now - this.lastTime, 0.05);
      this.lastTime = now;
      const w = this.canvas.width / this.pixelRatio;
      const h = this.canvas.height / this.pixelRatio;
      const ctx = this.ctx;
      ctx.globalCompositeOperation = this.options.blendMode;
      ctx.globalAlpha = clamp(this.options.opacity, 0, 1);
      this.draw(now - this.startTime, delta, ctx, w, h);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  /** Pause the animation loop. */
  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.rafId);
    document.removeEventListener("visibilitychange", this.onVisibility);
  }

  /** Pause if running, resume if paused. */
  toggle(): boolean {
    if (this.running) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  /** Tear down the engine and release all listeners. */
  destroy(): void {
    this.stop();
    window.removeEventListener("resize", this.resizeBound);
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
  }
}

/** Registry of built-in effect factories by name. */
export const registry: Record<string, EffectFactory> = {};

/**
 * Register a custom effect factory under a given name.
 * @returns the LumenFlow namespace for chaining.
 */
export function registerEffect(name: string, factory: EffectFactory): void {
  registry[name] = factory;
}