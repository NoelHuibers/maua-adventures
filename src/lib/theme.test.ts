// @vitest-environment happy-dom
import { describe, expect, it, vi } from "vitest";
import {
  applyTheme,
  type MatchMedia,
  readPinnedMode,
  storePinnedMode,
  systemMode,
  type ThemeStorage,
  themeBootScript,
  themeStorageKey,
} from "./theme.ts";

function memoryStorage(initial: Record<string, string> = {}): ThemeStorage {
  const values = new Map(Object.entries(initial));
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => {
      values.set(key, value);
    },
  };
}

const blocked: ThemeStorage = {
  getItem: () => {
    throw new Error("blocked");
  },
  setItem: () => {
    throw new Error("blocked");
  },
};

/** A fake system setting that can change while a test runs. */
function fakeSystem(startDark: boolean) {
  let dark = startDark;
  const listeners = new Set<() => void>();
  const query = {
    get matches() {
      return dark;
    },
    addEventListener: (_: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
  };
  const matchMedia = (() => query) as unknown as MatchMedia;
  return {
    matchMedia,
    listeners,
    flip(next: boolean) {
      dark = next;
      for (const listener of listeners) {
        listener();
      }
    },
  };
}

describe("readPinnedMode", () => {
  it("reads a pinned light or dark mode", () => {
    expect(readPinnedMode(() => memoryStorage({ [themeStorageKey]: "dark" }))).toBe("dark");
  });

  it("follows the system for unknown values, nothing stored and blocked storage", () => {
    expect(readPinnedMode(() => memoryStorage({ [themeStorageKey]: "sepia" }))).toBeUndefined();
    expect(readPinnedMode(() => memoryStorage())).toBeUndefined();
    expect(readPinnedMode(() => blocked)).toBeUndefined();
  });
});

describe("storePinnedMode", () => {
  it("stores under maua-theme", () => {
    const storage = memoryStorage();
    storePinnedMode("light", () => storage);
    expect(storage.getItem("maua-theme")).toBe("light");
  });

  it("does not throw when storage is blocked", () => {
    expect(() => storePinnedMode("dark", () => blocked)).not.toThrow();
  });
});

describe("applyTheme", () => {
  it("follows the system live while nothing is pinned", () => {
    const system = fakeSystem(false);
    const root = document.createElement("html");
    const onMode = vi.fn();
    const stop = applyTheme(undefined, root, system.matchMedia, onMode);
    expect(root.getAttribute("data-theme")).toBe("light");
    system.flip(true);
    expect(root.getAttribute("data-theme")).toBe("dark");
    expect(onMode).toHaveBeenLastCalledWith("dark");
    stop();
    expect(system.listeners.size).toBe(0);
  });

  it("keeps a pinned mode whatever the system does", () => {
    const system = fakeSystem(true);
    const root = document.createElement("html");
    applyTheme("light", root, system.matchMedia, () => undefined);
    expect(system.listeners.size).toBe(0);
    expect(root.getAttribute("data-theme")).toBe("light");
  });
});

describe("systemMode", () => {
  it("reads prefers-color-scheme", () => {
    expect(systemMode(fakeSystem(true).matchMedia)).toBe("dark");
    expect(systemMode(fakeSystem(false).matchMedia)).toBe("light");
  });
});

describe("themeBootScript", () => {
  function boot(stored: string | null, systemDark: boolean): string | null {
    const storage = memoryStorage(stored === null ? {} : { [themeStorageKey]: stored });
    vi.stubGlobal("localStorage", storage);
    vi.stubGlobal("matchMedia", () => ({ matches: systemDark }));
    document.documentElement.removeAttribute("data-theme");
    new Function(themeBootScript)();
    return document.documentElement.getAttribute("data-theme");
  }

  it("uses the pinned mode", () => {
    expect(boot("light", true)).toBe("light");
  });

  it("falls back to the system without a valid pin", () => {
    expect(boot(null, true)).toBe("dark");
    expect(boot("blue", false)).toBe("light");
  });
});
