<div align="center">

<img src="assets/logo.svg" width="120" alt="LumenFlow logo" />

# LumenFlow

**A zero-dependency, tree-shakeable generative visual-effects engine for the web.**

Animate stunning aurora, particles, flow-field, plasma and confetti scenes on any `<canvas>` —
no dependencies, no GPU shaders, no build complexity.

[![stars](https://img.shields.io/github/stars/gitstq/LumenFlow?style=flat-square&color=6ea8ff)](https://github.com/gitstq/LumenFlow)
[![forks](https://img.shields.io/github/forks/gitstq/LumenFlow?style=flat-square&color=74ebd5)](https://github.com/gitstq/LumenFlow)
[![license](https://img.shields.io/github/license/gitstq/LumenFlow?style=flat-square&color=ffc55c)](https://github.com/gitstq/LumenFlow/blob/main/LICENSE)
[![npm](https://img.shields.io/badge/npm-lumenflow-ff7abe?style=flat-square)](https://www.npmjs.com/package/lumenflow)
[![CI](https://img.shields.io/github/actions/workflow/status/gitstq/LumenFlow/ci.yml?style=flat-square&label=CI)](https://github.com/gitstq/LumenFlow/actions)
[![release](https://img.shields.io/github/v/release/gitstq/LumenFlow?style=flat-square&color=82aaff)](https://github.com/gitstq/LumenFlow/releases)

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

</div>

---

## 🎉 Introduction

LumenFlow turns a single `<canvas>` element into a living, breathing animated scene.
It ships with five built-in effects — **Aurora**, **Particles**, **Flow Field**, **Plasma** and
**Confetti** — wrapped in a tiny, well-typed API. Perfect for hero sections, landing pages,
login screens, splash backgrounds, celebratory states, or ambient creative-coding.

Every effect is **tree-shakeable** and the engine has **zero runtime dependencies**, so it stays
light no matter where you drop it.

## ✨ Core Features

- 🧩 **Zero dependencies** — pure Canvas 2D + TypeScript, tree-shakeable.
- 🎨 **Five built-in effects** — aurora, particles, flow field, plasma, confetti.
- 🎛️ **Preset system** — ready-to-use curated `presets` for instant scenes.
- ⚡ **Tiny & fast** — ~17 KB unminified ESM bundle, no shaders, HiDPI crisp.
- 🧩 **Custom effect API** — `registerEffect()` to add your own factories.
- 📦 **Dual module** — ships ESM + CJS with full TypeScript definitions.
- 🛠️ **Tooling included** — Vite demo, Vitest tests, tsup build, GitHub Actions CI.

## 🚀 Quick Start

### Install

```bash
npm install lumenflow
```

### Use it

```ts
import { LumenFlow } from "lumenflow";

const flow = new LumenFlow({
  canvas: document.querySelector("#c"),
  effect: "aurora", // "particles" | "flowfield" | "plasma" | "confetti"
});
```

That's it — the canvas starts animating immediately.

### Use a preset

```ts
import { LumenFlow } from "lumenflow";
import { presets } from "lumenflow/presets";

new LumenFlow({
  canvas: document.querySelector("#c"),
  effect: "flowfield",
  options: presets.flowfield.options,
});
```

## 📖 Detailed Usage Guide

### Options

```ts
interface LumenFlowOptions {
  canvas: HTMLCanvasElement;   // required
  effect?: string;             // default "aurora"
  options?: EffectOptions;     // per-effect options
  autostart?: boolean;         // default true
  pauseOnHidden?: boolean;     // default true
  pixelRatio?: number;         // default devicePixelRatio (capped at 2)
  clear?: boolean;             // clear on init, default true
  resizeTiming?: "observe" | "resize"; // default "resize"
}
```

### Effect options

| Option | Scope | Default | Description |
| --- | --- | --- | --- |
| `colors` | all | preset palette | Color palette for the scene |
| `opacity` | all | `1` | Global opacity `0..1` |
| `blendMode` | all | `source-over` | Canvas blend mode |
| `quantity` | particles/flowfield/confetti | `120/900/150` | Number of elements |
| `speed` | particles/flowfield/plasma | `40/60/0.6` | Motion speed |
| `gravity` | confetti | `900` | Downward pull |
| `wind` | confetti | `40` | Horizontal wind |
| `bands` | aurora | `4` | Number of aurora ribbons |
| `cellSize` | plasma | `6` | Render resolution (smaller = sharper) |

### Lifecycle

```ts
flow.start();   // start / resume
flow.stop();    // pause
flow.toggle();  // toggle running
flow.setOptions({ opacity: 0.5 }); // update options live
flow.resize();  // manually resize backing store
flow.destroy(); // tear down and release listeners
```

### Custom effects

```ts
import { LumenFlow, registerEffect } from "lumenflow";

registerEffect("ripple", (options) => (t, delta, ctx, w, h) => {
  // your draw logic here
});

new LumenFlow({ canvas: el, effect: "ripple" });
```

## 💡 Design & Iteration

LumenFlow is built around three ideas:

1. **One canvas, one engine** — a single loop drives every effect, so adding a scene is trivial.
2. **Zero-dependency by design** — everything (math, noise, color) is self-contained, making the
   library portable to any framework or vanilla project.
3. **Presets over config soup** — curated presets give great results out of the box, while per-effect
   options stay flexible for fine-grained control.

**Roadmap ideas:** more effects (waves, canvas shaders, fireflies, flocking), React/Vue/Svelte
components, a `useLumenFlow` composable, SSR-safe static rendering, and a visual preset editor.

## 📦 Packaging & Deployment

```bash
npm install
npm run build       # builds dist/ (library) + dist-demo/ (site)
npm test            # run unit tests
npm run typecheck   # type-check
```

The library is authored in TypeScript, built with [tsup](https://tsup.egoist.dev/) into
**ESM + CJS + `.d.ts`**, and bundled with [Vite](https://vitejs.dev/) for the demo site.
A GitHub Actions workflow runs type-check, tests and builds on every push.

## 🤝 Contributing

We welcome contributions! See [CONTRIBUTING.md](./CONTRIBUTING.md) for setup, conventions and
the contribution workflow.

## 📄 License

LumenFlow is released under the [MIT License](./LICENSE). Use it freely in personal and commercial
projects.

---

<p align="center">Made with 💙 for the open web — by <a href="https://github.com/gitstq">琦琦 (gitstq)</a></p>