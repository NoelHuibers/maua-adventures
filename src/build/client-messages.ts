import type { Plugin } from "vite";

/**
 * The modules behind `#/paraglide/messages.js` that the Paraglide Vite plugin generates: one per
 * message, which it imports directly, and `_index` with all of them.
 */
const paraglideMessage = /^\0virtual:paraglide\/[\da-f]+\/messages\/(?<name>[^/]+)\.js$/u;

const identifier = /^[A-Za-z_$][\w$]*$/u;

function exportOf(key: string): string {
  if (!identifier.test(key)) {
    throw new Error(`Message key ${key} is not a JavaScript name`);
  }
  return `export const ${key} = /* @__PURE__ */ clientMessage(${JSON.stringify(key)});`;
}

/**
 * The browser's version of a Paraglide message module (`name` is a message key or `_index`):
 * functions that read their text from the catalog of the page's language
 * (`src/lib/message-catalog.ts`). Paraglide's own modules hold every message's text in all 20
 * languages, which put about 200 KB of other languages' words into the pages' scripts.
 */
export function clientMessageModule(
  name: string,
  keys: readonly string[],
  catalogPath: string,
): string {
  if (name !== "_index" && !keys.includes(name)) {
    throw new Error(`Paraglide message module ${name} is not a message key`);
  }
  return [
    `import { clientMessage } from ${JSON.stringify(catalogPath)};`,
    ...(name === "_index" ? keys : [name]).map(exportOf),
    "",
  ].join("\n");
}

/**
 * Replaces Paraglide's message modules in the browser build with `clientMessageModule`. The
 * server keeps Paraglide's, so the prerendered pages and the catalog come from the same files.
 * Must come before the Paraglide plugin.
 */
export function clientMessages(keys: readonly string[], catalogPath: string): Plugin {
  return {
    name: "maua:client-messages",
    enforce: "pre",
    applyToEnvironment: (environment) => environment.name === "client",
    load(id) {
      const name = paraglideMessage.exec(id)?.groups?.["name"];
      return name === undefined ? undefined : clientMessageModule(name, keys, catalogPath);
    },
  };
}
