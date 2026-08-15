import { describe, it, expect } from "vitest";
import {
  lerp,
  clamp,
  mapRange,
  wrap,
  smoothstep,
  createRandom,
  mix,
  hslToRgb,
  Noise,
} from "../src/math";

describe("math", () => {
  it("lerp interpolates between two values", () => {
    expect(lerp(0, 10, 0.5)).toBeCloseTo(5);
    expect(lerp(0, 10, 0)).toBeCloseTo(0);
    expect(lerp(0, 10, 1)).toBeCloseTo(10);
  });

  it("clamp bounds a value", () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(-3, 0, 10)).toBe(0);
    expect(clamp(99, 0, 10)).toBe(10);
  });

  it("mapRange remaps across ranges", () => {
    expect(mapRange(0.5, 0, 1, 0, 100)).toBeCloseTo(50);
    expect(mapRange(0, 0, 1, 0, 100)).toBeCloseTo(0);
  });

  it("wrap keeps values within [min, max)", () => {
    expect(wrap(12, 0, 10)).toBeCloseTo(2);
    expect(wrap(-1, 0, 10)).toBeCloseTo(9);
    expect(wrap(5, 0, 10)).toBeCloseTo(5);
  });

  it("smoothstep is monotonic and bounded", () => {
    expect(smoothstep(0)).toBe(0);
    expect(smoothstep(1)).toBe(1);
    expect(smoothstep(0.5)).toBeCloseTo(0.5);
    expect(smoothstep(-1)).toBe(0);
    expect(smoothstep(2)).toBe(1);
  });

  it("mix blends two colors", () => {
    const c = mix({ r: 0, g: 0, b: 0 }, { r: 100, g: 100, b: 100 }, 0.5);
    expect(c.r).toBeCloseTo(50);
    expect(c.g).toBeCloseTo(50);
    expect(c.b).toBeCloseTo(50);
  });

  it("hslToRgb returns 0..255 channels", () => {
    const r = hslToRgb(0, 1, 0.5); // pure red
    expect(r.r).toBeCloseTo(255);
    expect(r.g).toBeCloseTo(0);
    expect(r.b).toBeCloseTo(0);
  });

  it("createRandom is deterministic and returns [0, 1)", () => {
    const a = createRandom(42);
    const b = createRandom(42);
    for (let i = 0; i < 20; i++) {
      const va = a();
      const vb = b();
      expect(va).toBe(vb);
      expect(va).toBeGreaterThanOrEqual(0);
      expect(va).toBeLessThan(1);
    }
  });

  it("noise is finite and roughly in [-1, 1]", () => {
    const n = new Noise();
    for (let i = 0; i < 100; i++) {
      const v = n.at(Math.random() * 100, Math.random() * 100);
      expect(Number.isFinite(v)).toBe(true);
      expect(Math.abs(v)).toBeLessThanOrEqual(1.5);
    }
  });
});