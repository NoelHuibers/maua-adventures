import { createIsomorphicFn } from "@tanstack/react-start";
import { twMerge } from "tailwind-merge";

/**
 * Merging Tailwind classes (`cn`) needs a large rule table, which the browser takes tens of
 * milliseconds to build on first use, in the middle of hydration. So the server writes every
 * merge it made for a page into the page, and the browser looks a class list up there first. It
 * builds the table only for a class list the page did not have, such as a menu opened later.
 */
const globalName = "mauaClasses";

/** A page's merges: the class lists that merge to themselves, and the others with their result. */
type PageMerges = {
  readonly same: readonly string[];
  readonly merged: Readonly<Record<string, string>>;
};

let pageRecord: () => Map<string, string> | undefined = () => undefined;

/** Lets the server entry say where the merges of the page it is rendering go. */
export function recordMergesIn(record: () => Map<string, string> | undefined): void {
  pageRecord = record;
}

function isPageMerges(value: unknown): value is PageMerges {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const same: unknown = Reflect.get(value, "same");
  const merged: unknown = Reflect.get(value, "merged");
  return (
    Array.isArray(same) &&
    same.every((classes) => typeof classes === "string") &&
    typeof merged === "object" &&
    merged !== null &&
    Object.values(merged).every((classes) => typeof classes === "string")
  );
}

let handed: ReadonlyMap<string, string> | undefined;

/** The merges the server handed this page, read once. */
function handedMerges(): ReadonlyMap<string, string> {
  if (handed === undefined) {
    const value: unknown = Reflect.get(globalThis, globalName);
    handed = isPageMerges(value)
      ? new Map([
          ...value.same.map((classes) => [classes, classes] as const),
          ...Object.entries(value.merged),
        ])
      : new Map();
  }
  return handed;
}

/** `twMerge`, answered from the page's own merges where it can be. */
export function mergeClasses(classes: string): string {
  const known = handedMerges().get(classes);
  if (known !== undefined) {
    return known;
  }
  const merged = twMerge(classes);
  pageRecord()?.set(classes, merged);
  return merged;
}

/**
 * The script that hands the page's merges to the browser. It goes after the page's content, which
 * is rendered by then, and before the app's scripts. The JSON escapes `<`, so no class can close
 * the script element.
 */
export const mergesScript = createIsomorphicFn()
  .server(() => {
    const same: string[] = [];
    const merged: Record<string, string> = {};
    for (const [classes, result] of pageRecord() ?? []) {
      if (classes === result) {
        same.push(classes);
      } else {
        merged[classes] = result;
      }
    }
    const json = JSON.stringify({ same, merged }).replaceAll("<", String.raw`\u003c`);
    return `self.${globalName}=${json}`;
  })
  .client(() => "");
