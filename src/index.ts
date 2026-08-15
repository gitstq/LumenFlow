/**
 * LumenFlow — a zero-dependency, tree-shakeable generative visual-effects
 * engine for the web.
 *
 * @packageDocumentation
 */

export { LumenFlow, registerEffect, registry } from "./engine";
export type { LumenFlowOptions } from "./types";
export {
  DEFAULT_EFFECT_OPTIONS,
} from "./engine";

// effects
export { createParticles } from "./effects/particles";
export type { ParticlesOptions } from "./effects/particles";
export { createFlowField } from "./effects/flowfield";
export type { FlowFieldOptions } from "./effects/flowfield";
export { createAurora } from "./effects/aurora";
export type { AuroraOptions } from "./effects/aurora";
export { createPlasma } from "./effects/plasma";
export type { PlasmaOptions } from "./effects/plasma";
export { createConfetti } from "./effects/confetti";
export type { ConfettiOptions } from "./effects/confetti";

// math
export {
  lerp,
  clamp,
  mapRange,
  wrap,
  smoothstep,
  createRandom,
  parseColor,
  toRgb,
  rgbToCss,
  mix,
  hslToRgb,
  Noise,
} from "./math";

// types
export type {
  FrameCallback,
  RGB,
  ColorInput,
  EffectContext,
  EffectOptions,
  EffectFactory,
} from "./types";

// register built-in effects so `effect` presets resolve by name
import { registerEffect } from "./engine";
import { createParticles } from "./effects/particles";
import { createFlowField } from "./effects/flowfield";
import { createAurora } from "./effects/aurora";
import { createPlasma } from "./effects/plasma";
import { createConfetti } from "./effects/confetti";

registerEffect("particles", createParticles);
registerEffect("flowfield", createFlowField);
registerEffect("aurora", createAurora);
registerEffect("plasma", createPlasma);
registerEffect("confetti", createConfetti);