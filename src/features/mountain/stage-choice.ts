import type { HeightmapSize } from "./heightmap.ts";

/** What the browser tells us about the visitor's preferences and device. */
export type StageEnvironment = {
  readonly reducedMotion: boolean;
  readonly saveData: boolean;
  /** `navigator.connection.effectiveType`, when the browser reports it. */
  readonly connection: string | undefined;
  /** `navigator.deviceMemory` in GB, when the browser reports it. */
  readonly deviceMemory: number | undefined;
  /** The WebGL 2 renderer's name, "" when it hides it, undefined without WebGL 2. */
  readonly renderer: string | undefined;
  readonly viewportWidth: number;
};

/** Why the still stays instead of the 3D scene. */
export type StillReason =
  | "reduced-motion"
  | "save-data"
  | "slow-connection"
  | "weak-device"
  | "no-webgl"
  | "software-webgl";

/** Either the 3D scene, with the heightmap to load, or the still with the reason. */
export type StageChoice =
  | { readonly stage: "3d"; readonly heightmap: HeightmapSize }
  | { readonly stage: "still"; readonly reason: StillReason };

const softwareRenderer = /swiftshader|llvmpipe|softpipe|basic render|software/iu;

/** Screens narrower than this count as phones and get the 512 heightmap. */
export const phoneWidth = 768;

/**
 * Decides between the 3D scene and the still (Entwirren's stage choice): no 3D with reduced
 * motion, Save-Data or a 2G connection, on a device with 2 GB of memory or less, without
 * WebGL 2, or when WebGL runs in software, unless `allowSoftware` is set (tests and the lab;
 * headless browsers have no GPU). Phones and devices with 4 GB or less get the 512 heightmap.
 */
export function chooseStage(environment: StageEnvironment, allowSoftware = false): StageChoice {
  const reason = stillReason(environment, allowSoftware);
  if (reason !== undefined) {
    return { stage: "still", reason };
  }
  const small =
    environment.viewportWidth < phoneWidth ||
    (environment.deviceMemory !== undefined && environment.deviceMemory <= 4);
  return { stage: "3d", heightmap: small ? 512 : 1024 };
}

function stillReason(
  environment: StageEnvironment,
  allowSoftware: boolean,
): StillReason | undefined {
  if (environment.reducedMotion) {
    return "reduced-motion";
  }
  if (environment.saveData) {
    return "save-data";
  }
  if (environment.connection === "slow-2g" || environment.connection === "2g") {
    return "slow-connection";
  }
  if (environment.deviceMemory !== undefined && environment.deviceMemory <= 2) {
    return "weak-device";
  }
  if (environment.renderer === undefined) {
    return "no-webgl";
  }
  if (!allowSoftware && softwareRenderer.test(environment.renderer)) {
    return "software-webgl";
  }
  return undefined;
}

type NavigatorHints = Navigator & {
  readonly connection?: { readonly saveData?: boolean; readonly effectiveType?: string };
  readonly deviceMemory?: number;
};

/** The WebGL 2 renderer name from a throwaway context on the page, released right away. */
function webglRendererHere(): string | undefined {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false });
  if (gl === null) {
    return;
  }
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name: unknown =
    info === null ? gl.getParameter(gl.RENDERER) : gl.getParameter(info.UNMASKED_RENDERER_WEBGL);
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return typeof name === "string" ? name : "";
}

/**
 * The WebGL 2 renderer name, read in a worker where the browser can draw offscreen: creating a
 * context starts the GPU or software renderer, which can block the page for hundreds of
 * milliseconds. Browsers without OffscreenCanvas read it on the page.
 */
function webglRenderer(): Promise<string | undefined> {
  if (typeof OffscreenCanvas === "undefined") {
    return Promise.resolve(webglRendererHere());
  }
  return new Promise((resolve) => {
    const worker = new Worker(new URL("./webgl-probe.ts", import.meta.url), { type: "module" });
    const done = (name: string | undefined) => {
      worker.terminate();
      resolve(name);
    };
    worker.addEventListener("message", ({ data }: MessageEvent<unknown>) =>
      done(typeof data === "string" ? data : undefined),
    );
    worker.addEventListener("error", () => done(webglRendererHere()));
  });
}

/** Reads the environment in the browser. Creates a WebGL context, so call it once, when idle. */
export async function readStageEnvironment(): Promise<StageEnvironment> {
  const hints: NavigatorHints = navigator;
  return {
    reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
    saveData: hints.connection?.saveData === true,
    connection: hints.connection?.effectiveType,
    deviceMemory: hints.deviceMemory,
    renderer: await webglRenderer(),
    viewportWidth: innerWidth,
  };
}
