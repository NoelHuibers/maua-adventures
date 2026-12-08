// Builds the elevation profile of Kilimanjaro the Survey sheet home draws: `section`, a
// west-to-east cross-section through Uhuru Peak, under its climate zones.
//
//   node scripts/mountain/build-profiles.ts
//
// Output: src/features/home/profiles.json, elevations in metres, `samples` points west to east.
import { readFile, writeFile } from "node:fs/promises";
import { item } from "../terrain/indexing.ts";
import { decodePng } from "../terrain/png.ts";

const root = new URL("../../", import.meta.url);
const samples = 240;
/** The row of Uhuru Peak in the 1024 px heightmap, north at 0. */
const uhuruRow = 332;

const image = decodePng(await readFile(new URL("public/terrain/kilimanjaro-1024.png", root)));
const { width, channels, data } = image;

function elevation(x: number, y: number): number {
  const at = (y * width + x) * channels;
  return item(data, at) * 256 + item(data, at + 1);
}

/** The ground along the row through the summit, averaged over five rows. */
function crossSection(): number[] {
  return Array.from({ length: samples }, (_, index) => {
    const x = Math.round((index / (samples - 1)) * (width - 1));
    let sum = 0;
    for (let dy = -2; dy <= 2; dy += 1) {
      sum += elevation(x, uhuruRow + dy);
    }
    return Math.round(sum / 5);
  });
}

const output = {
  source: "scripts/mountain/build-profiles.ts",
  widthKm: 53.2,
  section: crossSection(),
};
await writeFile(new URL("src/features/home/profiles.json", root), `${JSON.stringify(output)}\n`);
