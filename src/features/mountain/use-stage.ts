import { type ComponentType, useEffect, useState } from "react";
import type { HeightmapSize } from "./heightmap.ts";
import type { SceneProps } from "./scene-types.ts";
import { chooseStage, readStageEnvironment, type StillReason } from "./stage-choice.ts";

/** The lazily loaded scene component. */
export type SceneComponent = ComponentType<
  SceneProps & { readonly onFail: (error: unknown) => void }
>;

/** Where the stage stands: still waiting, the still for good, or the 3D scene. */
export type Stage =
  | { readonly kind: "waiting" }
  | { readonly kind: "still"; readonly reason: StillReason | "failed" }
  | {
      readonly kind: "3d";
      readonly heightmap: HeightmapSize;
      readonly Scene: SceneComponent | null;
    };

/** Runs `task` once the page has loaded and the browser is idle, so it never delays first paint. */
function whenIdle(task: () => void): () => void {
  let cancelTask: () => void = () => undefined;
  const schedule = () => {
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(task, { timeout: 1200 });
      cancelTask = () => cancelIdleCallback(id);
    } else {
      const id = setTimeout(task, 300);
      cancelTask = () => clearTimeout(id);
    }
  };
  if (document.readyState === "complete") {
    schedule();
  } else {
    addEventListener("load", schedule, { once: true });
  }
  return () => {
    removeEventListener("load", schedule);
    cancelTask();
  };
}

/**
 * Decides between the still and the 3D scene once the page is idle and the element comes near
 * the screen, and then loads the scene's chunk. The still stays on any failure.
 */
export function useStage(target: HTMLElement | null, allowSoftware: boolean) {
  const [stage, setStage] = useState<Stage>({ kind: "waiting" });
  useEffect(() => {
    if (target === null) {
      return;
    }
    let current = true;
    let observer: IntersectionObserver | undefined;
    const start = async () => {
      const choice = chooseStage(await readStageEnvironment(), allowSoftware);
      if (!current) {
        return;
      }
      if (choice.stage === "still") {
        setStage({ kind: "still", reason: choice.reason });
        return;
      }
      setStage({ kind: "3d", heightmap: choice.heightmap, Scene: null });
      import("./scene/mountain-scene.tsx")
        .then(({ MountainScene }) => {
          if (current) {
            setStage({ kind: "3d", heightmap: choice.heightmap, Scene: MountainScene });
          }
        })
        .catch(() => current && setStage({ kind: "still", reason: "failed" }));
    };
    const cancel = whenIdle(() => {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            void start();
          }
        },
        { rootMargin: "50% 0px" },
      );
      observer.observe(target);
    });
    return () => {
      current = false;
      cancel();
      observer?.disconnect();
    };
  }, [target, allowSoftware]);
  const fail = () => setStage({ kind: "still", reason: "failed" });
  return { stage, fail };
}
