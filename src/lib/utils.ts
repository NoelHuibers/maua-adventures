import { type ClassValue, clsx } from "clsx";
import type { MouseEvent } from "react";
import { mergeClasses } from "./class-merge.ts";

/** Joins class names and lets later Tailwind utilities override earlier ones. */
export function cn(...inputs: ClassValue[]): string {
  return mergeClasses(clsx(inputs));
}

/** A click that should open the link somewhere else (new tab, window, download) is left alone. */
export function isPlainClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}
