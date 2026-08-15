import type { RGB } from "../types";
import { toRgb } from "../math";

/** Resolve a palette; falls back to a default palette when empty. */
export function resolvePalette(colors: RGB[], fallback: RGB[]): RGB[] {
  return colors.length > 0 ? colors : fallback;
}

/** Convert a loosely-typed color array into RGB channel objects. */
export function normalizeColors(colors: unknown[]): RGB[] {
  return colors.map((c) => toRgb(c as never));
}

/** Pick a random element from a palette uniformly. */
export function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}