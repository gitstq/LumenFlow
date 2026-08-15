<div align="center">

<img src="assets/logo.svg" width="120" alt="LumenFlow 圖示" />

# LumenFlow

**一個零依賴、可 tree-shaking 的 Web 生成式視覺特效引擎。**

讓任意 `<canvas>` 呈現驚豔的極光、粒子、流場、電漿與彩帶場景——無需任何依賴、無需 GPU 著色器、無複雜建置。

[![stars](https://img.shields.io/github/stars/gitstq/LumenFlow?style=flat-square&color=6ea8ff)](https://github.com/gitstq/LumenFlow)
[![forks](https://img.shields.io/github/forks/gitstq/LumenFlow?style=flat-square&color=74ebd5)](https://github.com/gitstq/LumenFlow)
[![license](https://img.shields.io/github/license/gitstq/LumenFlow?style=flat-square&color=ffc55c)](https://github.com/gitstq/LumenFlow/blob/main/LICENSE)
[![npm](https://img.shields.io/badge/npm-lumenflow-ff7abe?style=flat-square)](https://www.npmjs.com/package/lumenflow)
[![CI](https://img.shields.io/github/actions/workflow/status/gitstq/LumenFlow/ci.yml?style=flat-square&label=CI)](https://github.com/gitstq/LumenFlow/actions)
[![release](https://img.shields.io/github/v/release/gitstq/LumenFlow?style=flat-square&color=82aaff)](https://github.com/gitstq/LumenFlow/releases)

**繁體中文** · [English](README.md) · [简体中文](README.zh-CN.md)

</div>

---

## 🎉 專案介紹

LumenFlow 能將單一 `<canvas>` 元素變成栩栩如生的動態場景。內建 **極光（Aurora）**、**粒子（Particles）**、
**流場（Flow Field）**、**電漿（Plasma）** 與 **彩帶（Confetti）** 五種特效，封裝成小巧、型別完善的 API。
非常適合用在 Hero 區域、登陸頁、登入頁、啟動畫面背景、慶祝狀態或氛圍型創意程式開發。

所有特效均可 **tree-shaking**，引擎本身 **零執行期依賴**，無論放在哪裡都足夠輕量。

## ✨ 核心特性

- 🧩 **零依賴** —— 純 Canvas 2D + TypeScript，可 tree-shaking。
- 🎨 **五種內建特效** —— 極光、粒子、流場、電漿、彩帶。
- 🎛️ **預設系統** —— 內建精選 `presets`，一鍵獲得精緻場景。
- ⚡ **小巧快速** —— 未壓縮 ESM 約 17KB，無著色器，HiDPI 高清。
- 🧩 **自訂特效 API** —— 透過 `registerEffect()` 註冊自己的特效工廠。
- 📦 **雙模組** —— 同時提供 ESM + CJS，並附帶完整 TypeScript 型別。
- 🛠️ **工具齊全** —— Vite demo、Vitest 測試、tsup 建置、GitHub Actions CI。

## 🚀 快速開始

### 安裝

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

就這麼簡單 —— 畫布會立刻開始動畫。

### 使用預設

```ts
import { LumenFlow } from "lumenflow";
import { presets } from "lumenflow/presets";

new LumenFlow({
  canvas: document.querySelector("#c"),
  effect: "flowfield",
  options: presets.flowfield.options,
});
```

## 📖 詳細使用指南

### 設定項目

```ts
interface LumenFlowOptions {
  canvas: HTMLCanvasElement;            // 必填
  effect?: string;                      // 預設 "aurora"
  options?: EffectOptions;              // 特效參數
  autostart?: boolean;                  // 預設 true
  pauseOnHidden?: boolean;              // 預設 true
  pixelRatio?: number;                  // 預設 devicePixelRatio（上限 2）
  clear?: boolean;                      // 初始化時清空，預設 true
  resizeTiming?: "observe" | "resize";  // 預設 "resize"
}
```

### 特效參數

| 參數 | 適用範圍 | 預設值 | 說明 |
| --- | --- | --- | --- |
| `colors` | 全部 | 預設調色板 | 場景顏色 |
| `opacity` | 全部 | `1` | 全域不透明度 `0..1` |
| `blendMode` | 全部 | `source-over` | 畫布混合模式 |
| `quantity` | particles/flowfield/confetti | `120/900/150` | 元素數量 |
| `speed` | particles/flowfield/plasma | `40/60/0.6` | 移動速度 |
| `gravity` | confetti | `900` | 向下的重力 |
| `wind` | confetti | `40` | 水平風力 |
| `bands` | aurora | `4` | 極光束數量 |
| `cellSize` | plasma | `6` | 渲染解析度（越小越清晰） |

### 生命週期

```ts
flow.start();     // 開始 / 恢復
flow.stop();      // 暫停
flow.toggle();    // 切換執行狀態
flow.setOptions({ opacity: 0.5 });  // 即時更新參數
flow.resize();    // 手動調整後備畫布尺寸
flow.destroy();   // 銷毀並釋放監聽器
```

### 自訂特效

```ts
import { LumenFlow, registerEffect } from "lumenflow";

registerEffect("ripple", (options) => (t, delta, ctx, w, h) => {
  // 在這裡編寫你的繪製邏輯
});

new LumenFlow({ canvas: el, effect: "ripple" });
```

## 💡 設計思路與迭代規劃

LumenFlow 建立在三大理念之上：

1. **一個畫布，一個引擎** —— 單一迴圈驅動所有特效，擴充新場景非常輕鬆。
2. **零依賴設計** —— 數學、雜訊、顏色等全部自包含，可移植到任意框架或原生專案。
3. **預設優先於設定** —— 精選預設開箱即得精緻效果，同時保留每個特效的靈活參數。

**迭代規劃：** 更多特效（波浪、畫布著色器、螢火蟲、群集）、React/Vue/Svelte 元件封裝、
`useLumenFlow` 組合式函式、SSR 安全靜態渲染、視覺化預設編輯器。

## 📦 打包與部署指南

```bash
npm install
npm run build       # 建置 dist/（函式庫）+ dist-demo/（站點）
npm test            # 執行單元測試
npm run typecheck   # 型別檢查
```

函式庫使用 TypeScript 撰寫，透過 [tsup](https://tsup.egoist.dev/) 建置為 **ESM + CJS + `.d.ts`**，
demo 站點使用 [Vite](https://vitejs.dev/) 打包。GitHub Actions 工作流會在每次推送時執行型別檢查、
測試與建置。

## 🤝 貢獻指南

歡迎貢獻程式碼！請參閱 [CONTRIBUTING.md](./CONTRIBUTING.md) 了解環境準備、程式碼規範與提交流程。

## 📄 開源授權說明

LumenFlow 採用 [MIT 授權](./LICENSE) 發布，可在個人與商業專案中自由使用。

---

<p align="center">為開放 Web 而造 💙 —— 作者 <a href="https://github.com/gitstq">琦琦 (gitstq)</a></p>