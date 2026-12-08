/**
 * Runs in a worker: names the WebGL 2 renderer of an offscreen context, "" when the browser
 * hides it, or posts nothing usable (undefined) without WebGL 2. Starting a software renderer
 * takes hundreds of milliseconds, which here never block the page.
 */
const gl = new OffscreenCanvas(1, 1).getContext("webgl2");
if (gl === null) {
  postMessage(undefined);
} else {
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name: unknown =
    info === null ? gl.getParameter(gl.RENDERER) : gl.getParameter(info.UNMASKED_RENDERER_WEBGL);
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  postMessage(typeof name === "string" ? name : "");
}
