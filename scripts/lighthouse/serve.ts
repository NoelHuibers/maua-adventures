/**
 * Serves the prerendered site in .output/public the way Vercel serves it, so Lighthouse on a
 * CI runner sees what a visitor gets: HTTP/2, clean URLs (`/kilimanjaro` is kilimanjaro.html),
 * brotli for text, and a year of caching for the hashed files in /assets. HTTP/2 matters:
 * Lighthouse simulates HTTP/1.1 with a connection per request, which makes every extra file on
 * the way to the first paint cost round trips it does not cost on Vercel. Browsers speak
 * HTTP/2 only over TLS, so the server takes a (self-signed) key and certificate.
 *
 *   node scripts/lighthouse/serve.ts .output/public 3000 key.pem cert.pem
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { createSecureServer } from "node:http2";
import { extname, join, resolve } from "node:path";
import process from "node:process";
import { brotliCompressSync, constants } from "node:zlib";

const types: Readonly<Record<string, string>> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".woff2": "font/woff2",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".bin": "application/octet-stream",
};
const compressible = new Set([".html", ".js", ".css", ".json", ".svg", ".xml", ".txt", ".bin"]);

/** The file a path is served from, as Vercel's clean URLs find it. */
function fileFor(root: string, path: string): string | undefined {
  const clean = decodeURIComponent(path.split("?")[0] ?? "/");
  const candidates =
    clean === "/" ? ["/index.html"] : [clean, `${clean}.html`, `${clean}/index.html`];
  return candidates
    .map((candidate) => join(root, candidate))
    .find((file) => file.startsWith(root) && existsSync(file) && statSync(file).isFile());
}

const compressed = new Map<string, Buffer>();

/** A file's brotli bytes, compressed once. */
function compressedFile(file: string): Buffer {
  const cached =
    compressed.get(file) ??
    brotliCompressSync(readFileSync(file), { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } });
  compressed.set(file, cached);
  return cached;
}

type Options = { root: string; port: number; key: Buffer; cert: Buffer };

/**
 * Compresses the scripts and stylesheets before the server starts: compressing a large script
 * on its first request would slow the first Lighthouse run, as a CDN serving it does not.
 */
function compressAssets(root: string): void {
  const assets = join(root, "assets");
  for (const name of readdirSync(assets)) {
    if (compressible.has(extname(name))) {
      compressedFile(join(assets, name));
    }
  }
}

function serve({ root, port, key, cert }: Options): void {
  compressAssets(root);
  createSecureServer({ key, cert, allowHTTP1: true }, (request, response) => {
    const path = request.url ?? "/";
    const file = fileFor(root, path);
    if (file === undefined) {
      response.writeHead(404).end();
      return;
    }
    const extension = extname(file);
    const headers: Record<string, string | number> = {
      "Content-Type": types[extension] ?? "application/octet-stream",
      "Cache-Control": path.startsWith("/assets/")
        ? "public, max-age=31536000, immutable"
        : "public, max-age=0, must-revalidate",
    };
    const brotli =
      compressible.has(extension) && (request.headers["accept-encoding"] ?? "").includes("br");
    const body = brotli ? compressedFile(file) : readFileSync(file);
    if (brotli) {
      headers["Content-Encoding"] = "br";
      headers["Vary"] = "Accept-Encoding";
    }
    headers["Content-Length"] = body.length;
    response.writeHead(200, headers);
    if (request.method === "HEAD") {
      response.end();
    } else {
      response.end(body);
    }
  }).listen(port, "127.0.0.1", () => {
    console.log(`Serving ${root} on https://127.0.0.1:${port}`);
  });
}

const [
  publicDir = ".output/public",
  portArgument = "3000",
  keyFile = "key.pem",
  certFile = "cert.pem",
] = process.argv.slice(2);
serve({
  root: resolve(publicDir),
  port: Number(portArgument),
  key: readFileSync(keyFile),
  cert: readFileSync(certFile),
});
