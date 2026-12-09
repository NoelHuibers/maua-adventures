import { rendererName } from "./webgl-renderer.ts";

/**
 * Runs in a worker: names the WebGL 2 renderer of an offscreen context, "" when the browser
 * hides it, or posts nothing usable (undefined) without WebGL 2. Starting a software renderer
 * takes hundreds of milliseconds, which here never block the page.
 */
const gl = new OffscreenCanvas(1, 1).getContext("webgl2");
postMessage(gl === null ? undefined : rendererName(gl));
