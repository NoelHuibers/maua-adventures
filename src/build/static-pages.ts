/** How Vercel's Build Output API maps a static file to the path it is served at. */
export type VercelOverride = { readonly path: string };

/**
 * The file the prerenderer writes for a page path, relative to the static output directory.
 * With `autoSubfolderIndex: false` it writes `/` to `index.html` and `/de/impressum` to
 * `de/impressum.html`.
 */
export function prerenderedFile(path: string): string {
  if (path === "/") {
    return "index.html";
  }
  return `${path.replace(/^\/+|\/+$/gu, "")}.html`;
}

/**
 * Vercel overrides that serve each prerendered `.html` file at its clean path, so
 * `de/impressum.html` answers `/de/impressum` (and not `/de/impressum.html`). `index.html`
 * already answers `/` and needs none.
 */
export function vercelOverrides(paths: readonly string[]): Record<string, VercelOverride> {
  const overrides: Record<string, VercelOverride> = {};
  for (const path of paths) {
    const file = prerenderedFile(path);
    if (file !== "index.html") {
      overrides[file] = { path: file.slice(0, -".html".length) };
    }
  }
  return overrides;
}
