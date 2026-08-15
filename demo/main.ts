import { LumenFlow } from "../src";
import { presets, presetNames, type Preset } from "../src/presets";

/** The full-bleed hero canvas. */
const stage = document.getElementById("stage") as HTMLCanvasElement;

/** Build or rebuild the hero with a given effect preset. */
let hero: LumenFlow;
function mountHero(name: keyof typeof presets) {
  hero?.destroy();
  hero = new LumenFlow({
    canvas: stage,
    effect: name,
    options: presets[name].options,
    resizeTiming: "observe",
  });
}
mountHero("aurora");

/** Build the gallery tiles, each with its own live canvas. */
const grid = document.getElementById("grid") as HTMLDivElement;
const tiles: { flow: LumenFlow; name: string }[] = [];

function setActive(name: string) {
  grid.querySelectorAll(".tile").forEach((tile, i) => {
    tile.classList.toggle("is-active", tiles[i]?.name === name);
  });
}

for (const name of presetNames) {
  const preset: Preset = presets[name];

  const tile = document.createElement("button");
  tile.className = "tile";
  tile.type = "button";
  tile.setAttribute("aria-label", `Show ${preset.name} in hero`);

  const canvas = document.createElement("canvas");
  const body = document.createElement("div");
  body.className = "tile-body";

  const title = document.createElement("h3");
  title.textContent = preset.name;
  const desc = document.createElement("p");
  desc.textContent = preset.description;

  body.appendChild(title);
  body.appendChild(desc);
  tile.appendChild(canvas);
  tile.appendChild(body);
  grid.appendChild(tile);

  const flow = new LumenFlow({
    canvas,
    effect: name,
    options: { ...preset.options, opacity: 0.9 },
    resizeTiming: "observe",
  });
  tiles.push({ flow, name });

  tile.addEventListener("click", () => {
    setActive(name);
    mountHero(name as keyof typeof presets);
  });
}

setActive("aurora");