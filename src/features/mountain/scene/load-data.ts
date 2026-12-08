import {
  decodeHeightmap,
  type Heightmap,
  type HeightmapSize,
  heightmapFiles,
} from "../heightmap.ts";
import { type RouteRecord, type WalkedRoute, walkedRoute } from "../route-paths.ts";

const heightmaps = new Map<HeightmapSize, Promise<Heightmap>>();
let routes: Promise<readonly WalkedRoute[]> | undefined;

/** Lets the browser paint between the heavy steps of loading, so none is a long task. */
export function yieldToMain(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

async function fetchHeightmap(size: HeightmapSize): Promise<Heightmap> {
  const file = heightmapFiles[size];
  const response = await fetch(file.url);
  if (!response.ok) {
    throw new Error(`${file.url} answered ${response.status}`);
  }
  // The bytes are elevations, not colours: no colour management, no premultiplied alpha.
  const bitmap = await createImageBitmap(await response.blob(), {
    colorSpaceConversion: "none",
    premultiplyAlpha: "none",
  });
  const canvas = new OffscreenCanvas(file.width, file.height);
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (context === null) {
    throw new Error("No 2D canvas to read the heightmap");
  }
  context.drawImage(bitmap, 0, 0);
  bitmap.close();
  await yieldToMain();
  const pixels = context.getImageData(0, 0, file.width, file.height).data;
  return decodeHeightmap(pixels, file.width, file.height, file.scale);
}

async function fetchRoutes(): Promise<readonly WalkedRoute[]> {
  const response = await fetch("/terrain/routes.json");
  if (!response.ok) {
    throw new Error(`routes.json answered ${response.status}`);
  }
  const data: { readonly routes: readonly RouteRecord[] } = await response.json();
  return data.routes.map(walkedRoute);
}

/** The decoded heightmap, fetched once per size and shared by every scene on the page. */
export function loadHeightmap(size: HeightmapSize): Promise<Heightmap> {
  const cached = heightmaps.get(size);
  if (cached !== undefined) {
    return cached;
  }
  const loading = fetchHeightmap(size);
  heightmaps.set(size, loading);
  loading.catch(() => heightmaps.delete(size));
  return loading;
}

/** Every route variant's walked line, fetched once. */
export function loadRoutes(): Promise<readonly WalkedRoute[]> {
  routes ??= fetchRoutes();
  routes.catch(() => {
    routes = undefined;
  });
  return routes;
}
