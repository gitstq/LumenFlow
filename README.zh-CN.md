<div align="center">

<img src="assets/logo.svg" width="120" alt="LumenFlow 图标" />

# LumenFlow

**一个零依赖、可 tree-shaking 的 Web 生成式视觉特效引擎。**

让任意 `<canvas>` 呈现惊艳的极光、粒子、流场、等离子与彩带场景——无需任何依赖、无需 GPU 着色器、无复杂构建。

[![stars](https://img.shields.io/github/stars/gitstq/LumenFlow?style=flat-square&color=6ea8ff)](https://github.com/gitstq/LumenFlow)
[![forks](https://img.shields.io/github/forks/gitstq/LumenFlow?style=flat-square&color=74ebd5)](https://github.com/gitstq/LumenFlow)
[![license](https://img.shields.io/github/license/gitstq/LumenFlow?style=flat-square&color=ffc55c)](https://github.com/gitstq/LumenFlow/blob/main/LICENSE)
[![npm](https://img.shields.io/badge/npm-lumenflow-ff7abe?style=flat-square)](https://www.npmjs.com/package/lumenflow)
[![CI](https://img.shields.io/github/actions/workflow/status/gitstq/LumenFlow/ci.yml?style=flat-square&label=CI)](https://github.com/gitstq/LumenFlow/actions)
[![release](https://img.shields.io/github/v/release/gitstq/LumenFlow?style=flat-square&color=82aaff)](https://github.com/gitstq/LumenFlow/releases)

**简体中文** · [English](README.md) · [繁體中文](README.zh-TW.md)

</div>

---

## 🎉 项目介绍

LumenFlow 能将单个 `<canvas>` 元素变成栩栩如生的动态场景。内置 **极光（Aurora）**、**粒子（Particles）**、
**流场（Flow Field）**、**等离子（Plasma）** 与 **彩带（Confetti）** 五种特效，封装成小巧、类型完善的 API。
非常适合用在 Hero 区域、落地页、登录页、启动屏背景、庆祝状态或氛围型创意编程场景。

所有特效均可 **tree-shaking**，引擎本身 **零运行时依赖**，无论放在哪里都足够轻量。

## ✨ 核心特性

- 🧩 **零依赖** —— 纯 Canvas 2D + TypeScript，可 tree-shaking。
- 🎨 **五种内置特效** —— 极光、粒子、流场、等离子、彩带。
- 🎛️ **预设系统** —— 内置精选 `presets`，一键获得精致场景。
- ⚡ **小巧快速** —— 未压缩 ESM 约 17KB，无着色器，HiDPI 高清。
- 🧩 **自定义特效 API** —— 通过 `registerEffect()` 注册自己的特效工厂。
- 📦 **双模块** —— 同时提供 ESM + CJS，并附带完整 TypeScript 类型。
- 🛠️ **工具齐全** —— Vite demo、Vitest 测试、tsup 构建、GitHub Actions CI。

## 🚀 快速开始

### 安装

```bash
npm install lumenflow
```

### 使用

```ts
import { LumenFlow } from "lumenflow";

const flow = new LumenFlow({
  canvas: document.querySelector("#c"),
  effect: "aurora", // "particles" | "flowfield" | "plasma" | "confetti"
});
```

就这么简单 —— 画布会立刻开始动画。

### 使用预设

```ts
import { LumenFlow } from "lumenflow";
import { presets } from "lumenflow/presets";

new LumenFlow({
  canvas: document.querySelector("#c"),
  effect: "flowfield",
  options: presets.flowfield.options,
});
```

## 📖 详细使用指南

### 配置项

```ts
interface LumenFlowOptions {
  canvas: HTMLCanvasElement;            // 必填
  effect?: string;                      // 默认 "aurora"
  options?: EffectOptions;              // 特效参数
  autostart?: boolean;                  // 默认 true
  pauseOnHidden?: boolean;              // 默认 true
  pixelRatio?: number;                  // 默认 devicePixelRatio（上限 2）
  clear?: boolean;                      // 初始化时清空，默认 true
  resizeTiming?: "observe" | "resize";  // 默认 "resize"
}
```

### 特效参数

| 参数 | 适用范围 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `colors` | 全部 | 预设调色板 | 场景颜色 |
| `opacity` | 全部 | `1` | 全局不透明度 `0..1` |
| `blendMode` | 全部 | `source-over` | 画布混合模式 |
| `quantity` | particles/flowfield/confetti | `120/900/150` | 元素数量 |
| `speed` | particles/flowfield/plasma | `40/60/0.6` | 运动速度 |
| `gravity` | confetti | `900` | 向下的重力 |
| `wind` | confetti | `40` | 水平风力 |
| `bands` | aurora | `4` | 极光束数量 |
| `cellSize` | plasma | `6` | 渲染分辨率（越小越清晰） |

### 生命周期

```ts
flow.start();     // 开始 / 恢复
flow.stop();      // 暂停
flow.toggle();    // 切换运行状态
flow.setOptions({ opacity: 0.5 });  // 实时更新参数
flow.resize();    // 手动调整后备画布尺寸
flow.destroy();   // 销毁并释放监听器
```

### 自定义特效

```ts
import { LumenFlow, registerEffect } from "lumenflow";

registerEffect("ripple", (options) => (t, delta, ctx, w, h) => {
  // 在这里编写你的绘制逻辑
});

new LumenFlow({ canvas: el, effect: "ripple" });
```

## 💡 设计思路与迭代规划

LumenFlow 建立在三大理念之上：

1. **一个画布，一个引擎** —— 单一循环驱动所有特效，扩展新场景非常轻松。
2. **零依赖设计** —— 数学、噪声、颜色等全部自包含，可移植到任意框架或原生项目。
3. **预设优先于配置** —— 精选预设开箱即得精致效果，同时保留每个特效的灵活参数。

**迭代规划：** 更多特效（波浪、画布着色器、萤火虫、群集）、React/Vue/Svelte 组件封装、
`useLumenFlow` 组合式函数、SSR 安全静态渲染、可视化预设编辑器。

## 📦 打包与部署指南

```bash
npm install
npm run build       # 构建 dist/（库）+ dist-demo/（站点）
npm test            # 运行单元测试
npm run typecheck   # 类型检查
```

库使用 TypeScript 编写，通过 [tsup](https://tsup.egoist.dev/) 构建为 **ESM + CJS + `.d.ts`**，
demo 站点使用 [Vite](https://vitejs.dev/) 打包。GitHub Actions 工作流会在每次推送时执行类型检查、
测试与构建。

## 🤝 贡献指南

欢迎贡献代码！请参阅 [CONTRIBUTING.md](./CONTRIBUTING.md) 了解环境准备、代码规范与提交流程。

## 📄 开源协议说明

LumenFlow 采用 [MIT 协议](./LICENSE) 发布，可在个人与商业项目中自由使用。

---

<p align="center">为开放 Web 而造 💙 —— 作者 <a href="https://github.com/gitstq">琦琦 (gitstq)</a></p>