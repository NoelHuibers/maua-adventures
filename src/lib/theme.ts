import { useCallback, useEffect, useState } from "react";

/** The modes a visitor can pin. Without a pinned mode the page follows the operating system. */
export const themeModes = ["light", "dark"] as const;

/** The mode the page is drawn in, set as data-theme on the root element. */
export type ThemeMode = (typeof themeModes)[number];

/** The part of local storage the theme needs. Access may throw when the browser blocks storage. */
export type ThemeStorage = Pick<Storage, "getItem" | "setItem">;

type MediaQuery = Pick<MediaQueryList, "matches" | "addEventListener" | "removeEventListener">;

/** The signature of `matchMedia`, narrowed to what the theme uses. */
export type MatchMedia = (query: string) => MediaQuery;

/** The local storage key for a pinned mode. */
export const themeStorageKey = "maua-theme";

const darkQuery = "(prefers-color-scheme: dark)";

function isMode(value: unknown): value is ThemeMode {
  return themeModes.some((mode) => mode === value);
}

/** Reads the pinned mode. An unknown value or blocked storage means "follow the system". */
export function readPinnedMode(storage: () => ThemeStorage): ThemeMode | undefined {
  try {
    const value = storage().getItem(themeStorageKey);
    return isMode(value) ? value : undefined;
  } catch {
    return undefined;
  }
}

/** Stores the pinned mode. With blocked storage the pin lasts for this page only. */
export function storePinnedMode(mode: ThemeMode, storage: () => ThemeStorage): void {
  try {
    storage().setItem(themeStorageKey, mode);
  } catch {
    // Blocked storage: the mode still applies until the page is left.
  }
}

/** The mode of the operating system right now. */
export function systemMode(matchMedia: MatchMedia): ThemeMode {
  return matchMedia(darkQuery).matches ? "dark" : "light";
}

/**
 * Sets data-theme on the root element and reports each mode to onMode. Without a pinned mode it
 * keeps following the operating system until the returned cleanup runs.
 */
export function applyTheme(
  pinned: ThemeMode | undefined,
  root: HTMLElement,
  matchMedia: MatchMedia,
  onMode: (mode: ThemeMode) => void,
): () => void {
  const show = (mode: ThemeMode): void => {
    root.setAttribute("data-theme", mode);
    onMode(mode);
  };
  if (pinned !== undefined) {
    show(pinned);
    return () => undefined;
  }
  const query = matchMedia(darkQuery);
  const follow = (): void => show(systemMode(matchMedia));
  follow();
  query.addEventListener("change", follow);
  return () => query.removeEventListener("change", follow);
}

/**
 * Sets data-theme from the pinned mode or the system setting. It is inlined into the document
 * head, so it must not use anything outside its own body.
 */
function showFirstTheme(key: string, query: string): void {
  let mode: string | null = null;
  try {
    mode = globalThis.localStorage.getItem(key);
  } catch {
    mode = null;
  }
  if (mode !== "light" && mode !== "dark") {
    mode = globalThis.matchMedia(query).matches ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", mode);
}

/** A script for the document head that sets data-theme before the first paint. */
export const themeBootScript = `try{(${showFirstTheme.toString()})(${JSON.stringify(themeStorageKey)},${JSON.stringify(darkQuery)})}catch{}`;

/**
 * The mode on screen and a setter that pins one. The mode is undefined until the client has read
 * storage and the system setting, so the server and the first client render agree.
 */
export function useThemeMode(): readonly [ThemeMode | undefined, (mode: ThemeMode) => void] {
  const [pinned, setPinned] = useState<ThemeMode>();
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<ThemeMode>();
  useEffect(() => {
    setPinned(readPinnedMode(() => globalThis.localStorage));
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) {
      return;
    }
    return applyTheme(
      pinned,
      document.documentElement,
      (query) => globalThis.matchMedia(query),
      setMode,
    );
  }, [pinned, ready]);
  const choose = useCallback((next: ThemeMode) => {
    storePinnedMode(next, () => globalThis.localStorage);
    setPinned(next);
  }, []);
  return [mode, choose] as const;
}
