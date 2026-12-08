import { useEffect, useState } from "react";
import {
  type Heightmap,
  type HeightmapSize,
  type TerrainArrays,
  terrainArrays,
} from "../heightmap.ts";
import { presetSettings } from "../presets.ts";
import type { WalkedRoute } from "../route-paths.ts";
import type { SceneProps } from "../scene-types.ts";
import { phoneWidth } from "../stage-choice.ts";
import { loadHeightmap, loadRoutes, yieldToMain } from "./load-data.ts";
import { SceneCanvas } from "./scene-canvas.tsx";
import { SceneWorld } from "./scene-world.tsx";

/** The loaded terrain and routes. */
export type SceneData = {
  readonly map: Heightmap;
  readonly arrays: TerrainArrays;
  readonly routes: readonly WalkedRoute[];
};

const terrains = new Map<string, Promise<SceneData>>();

/** Loads the data and builds the terrain grid in steps, so no step blocks the page for long. */
function loadScene(size: HeightmapSize, exaggeration: number): Promise<SceneData> {
  const key = `${size}:${exaggeration}`;
  const cached = terrains.get(key);
  if (cached !== undefined) {
    return cached;
  }
  const loading = Promise.all([loadHeightmap(size), loadRoutes()]).then(async ([map, routes]) => {
    await yieldToMain();
    const arrays = terrainArrays(map, 2, exaggeration);
    await yieldToMain();
    return { map, arrays, routes };
  });
  terrains.set(key, loading);
  loading.catch(() => terrains.delete(key));
  return loading;
}

/**
 * The 3D mountain: a React Three Fiber canvas that draws only on demand. Loaded on its own
 * chunk by MountainCanvas when the device qualifies; rejects through `onFail`.
 */
export function MountainScene(props: SceneProps & { readonly onFail: (error: unknown) => void }) {
  const { heightmap, preset, onFail } = props;
  const [data, setData] = useState<SceneData | null>(null);
  const [narrow] = useState(() => innerWidth < phoneWidth);
  useEffect(() => {
    let current = true;
    loadScene(heightmap, presetSettings[preset].exaggeration)
      .then((loaded) => current && setData(loaded))
      .catch(onFail);
    return () => {
      current = false;
    };
  }, [heightmap, preset, onFail]);
  if (data === null) {
    return null;
  }
  return (
    <SceneCanvas
      config={{
        camera: { fov: 26, near: 0.1, far: 200 },
        dpr: [1, narrow ? 1.5 : 2],
        flat: true,
        frameloop: "demand",
        gl: { alpha: true, antialias: true, powerPreference: "high-performance" },
      }}
      onError={onFail}
      className="touch-pan-y"
    >
      <SceneWorld {...props} data={data} narrow={narrow} />
    </SceneCanvas>
  );
}
