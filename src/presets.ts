import type { EffectOptions } from "./types";

export interface Preset {
  name: string;
  description: string;
  options: EffectOptions;
}

/**
 * Curated, ready-to-use presets. Import a preset's `options` and pass them to
 * `new LumenFlow({ canvas, effect, options })` for an instant, polished scene.
 */
export const presets: Record<string, Preset> = {
  aurora: {
    name: "Aurora",
    description: "Flowing northern lights over a dark sky.",
    options: {
      colors: ["#22d3a6", "#6095ff", "#ba55ff", "#ff7abe"],
      opacity: 1,
    },
  },
  particles: {
    name: "Particles",
    description: "A constellation of twinkling, drifting glowing dots.",
    options: {
      colors: ["#ff7aa8", "#ffc55c", "#74ebd5", "#82aaff", "#ffffff"],
      opacity: 1,
    },
  },
  flowfield: {
    name: "Flow Field",
    description: "Organic ribbons traced along smooth noise streamlines.",
    options: {
      colors: ["#ff7aa8", "#ffc55c", "#74ebd5", "#82aaff"],
      opacity: 1,
    },
  },
  plasma: {
    name: "Plasma",
    description: "A smooth, dreamy, color-shifting plasma field.",
    options: {
      colors: [],
      opacity: 1,
    },
  },
  confetti: {
    name: "Confetti",
    description: "A celebratory shower of spinning confetti.",
    options: {
      colors: ["#ff7aa8", "#ffc55c", "#74ebd5", "#82aaff", "#ffffff"],
      opacity: 1,
    },
  },
};

/** Names of all built-in presets, in display order. */
export const presetNames: string[] = Object.keys(presets);