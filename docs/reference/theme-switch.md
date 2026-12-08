<!-- Sources:
     /home/huibers/repos/field/packages/ui/src/components/theme-switch.tsx
     /home/huibers/repos/field/apps/field/src/shell/theme-switch.tsx
     /home/huibers/repos/field/packages/ui/src/lib/theme.ts
     /home/huibers/repos/field/packages/ui/src/styles/globals.css (excerpts)
     /home/huibers/repos/ai-simulation-harness/packages/ui/src/lib/theme.ts (SSR boot script, light/dark only)
     Verbatim. See docs/conventions.md "Theme switch" for what to change. -->

# Theme switch reference

## 1. The physical switch (field, `packages/ui/src/components/theme-switch.tsx`)

```tsx
import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import {
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactElement,
  useCallback,
  useRef,
} from "react";

/** How far a drag must travel before it toggles: half the thumb's travel. */
const DRAG_TOGGLE_PX = 16;

/**
 * Light or dark as a physical switch: a thumb slides along a track from the sun
 * side to the moon side. It is the one raised control in the theme; its elevation
 * comes from the --switch-* tokens (high contrast trades the shadow for an outline).
 * The visible control is 64×32 inside a 48px-high touch target. Tap, Space, Enter,
 * the arrow keys and a drag past the midpoint all switch it.
 *
 * `preview` shows a state statically, for the design-system page only.
 */
function ThemeSwitch({
  dark,
  onDarkChange,
  label,
  disabled = false,
  preview,
  className,
}: {
  readonly dark: boolean;
  readonly onDarkChange: (dark: boolean) => void;
  /** Names the switch; "on" means dark. */
  readonly label: string;
  readonly disabled?: boolean;
  readonly preview?: "hover" | "pressed" | "focus";
  readonly className?: string;
}): ReactElement {
  const dragStart = useRef<number | undefined>(undefined);
  const dragged = useRef<boolean>(false);

  const onClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>): void => {
      // A drag that toggled already; the click that ends it must not undo it.
      if (dragged.current) {
        dragged.current = false;
        event.preventDefault();
        return;
      }
      onDarkChange(!dark);
    },
    [dark, onDarkChange],
  );

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>): void => {
      const towards = { ArrowRight: true, ArrowLeft: false }[event.key];
      if (towards !== undefined) {
        event.preventDefault();
        if (towards !== dark) {
          onDarkChange(towards);
        }
      }
    },
    [dark, onDarkChange],
  );

  const onPointerDown = useCallback((event: PointerEvent<HTMLButtonElement>): void => {
    dragStart.current = event.clientX;
    dragged.current = false;
  }, []);

  const onPointerUp = useCallback(
    (event: PointerEvent<HTMLButtonElement>): void => {
      const start = dragStart.current;
      dragStart.current = undefined;
      if (start === undefined) {
        return;
      }
      const distance = event.clientX - start;
      if (Math.abs(distance) < DRAG_TOGGLE_PX) {
        return;
      }
      dragged.current = true;
      const towards = distance > 0;
      if (towards !== dark) {
        onDarkChange(towards);
      }
    },
    [dark, onDarkChange],
  );

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={label}
      title={label}
      disabled={disabled}
      data-slot="theme-switch"
      data-state={dark ? "dark" : "light"}
      data-preview={preview}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      className={cn(
        "group/theme-switch grid h-12.5 w-18 shrink-0 touch-pan-y cursor-pointer select-none place-items-center rounded-control outline-none focus-visible:focus-ring data-[preview=focus]:focus-ring disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      <span
        data-slot="theme-switch-track"
        className="relative h-8 w-16 rounded-(--switch-radius) border border-input bg-(--switch-track) shadow-(--switch-track-shadow) transition-colors group-hover/theme-switch:border-foreground group-data-[preview=hover]/theme-switch:border-foreground group-disabled/theme-switch:border-input"
      >
        <SunIcon
          weight="bold"
          aria-hidden="true"
          className="absolute top-1.75 left-1.75 size-4 text-muted-foreground opacity-60"
        />
        <MoonIcon
          weight="bold"
          aria-hidden="true"
          className="absolute top-1.75 right-1.75 size-4 text-muted-foreground opacity-60"
        />
        <span
          data-slot="theme-switch-thumb"
          className="absolute top-0.5 left-0.5 grid size-6.5 origin-center place-items-center rounded-(--switch-thumb-radius) border border-(--switch-thumb-edge) bg-(--switch-thumb) text-foreground shadow-(--switch-thumb-shadow) transition-[translate,scale] duration-(--switch-duration) ease-(--switch-ease) group-active/theme-switch:scale-x-115 group-active/theme-switch:scale-y-90 group-data-[preview=pressed]/theme-switch:scale-x-115 group-data-[preview=pressed]/theme-switch:scale-y-90 group-data-[state=dark]/theme-switch:translate-x-8 motion-reduce:transition-none"
        >
          <SunIcon
            weight="bold"
            aria-hidden="true"
            className="col-start-1 row-start-1 size-4 transition-[opacity,rotate] duration-(--switch-duration) group-data-[state=dark]/theme-switch:-rotate-90 group-data-[state=dark]/theme-switch:opacity-0 motion-reduce:transition-none"
          />
          <MoonIcon
            weight="bold"
            aria-hidden="true"
            className="col-start-1 row-start-1 size-4 rotate-90 opacity-0 transition-[opacity,rotate] duration-(--switch-duration) group-data-[state=dark]/theme-switch:rotate-0 group-data-[state=dark]/theme-switch:opacity-100 motion-reduce:transition-none"
          />
        </span>
      </span>
    </button>
  );
}

export { ThemeSwitch };
```

## 2. How the app wires it (field, `apps/field/src/shell/theme-switch.tsx`)

"System" is the default but never shown as a choice: the switch shows what the OS resolves to,
and the first click pins light or dark.

```tsx
import { ThemeSwitch as PhysicalSwitch } from "@field/ui/components/theme-switch";
import { ToggleGroup, ToggleGroupItem } from "@field/ui/components/toggle-group";
import { cn } from "@field/ui/lib/utils";
import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { type ReactElement, useCallback } from "react";
import { m } from "../paraglide/messages.js";
import { type ColorScheme, usePreferences } from "../stores/preferences.ts";

const DARK_QUERY = "(prefers-color-scheme: dark)";

/** "System" is the default but not a choice; show what the system resolves to. */
function shownScheme(colorScheme: ColorScheme): "light" | "dark" {
  if (colorScheme !== "system") {
    return colorScheme;
  }
  return globalThis.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

/**
 * Light or dark. The top bar shows a physical switch (sun to moon); the settings
 * show two labelled segments, and "segments" is the same without labels. All read
 * the same preference, so they stay in step. High contrast overrides both modes,
 * so the control rests while it is on.
 */
function ThemeSwitch({
  variant = "switch",
  className,
}: {
  readonly variant?: "switch" | "segments" | "full";
  readonly className?: string;
}): ReactElement {
  const colorScheme = usePreferences((preferences) => preferences.colorScheme);
  const highContrast = usePreferences((preferences) => preferences.highContrast);
  const setColorScheme = usePreferences((preferences) => preferences.setColorScheme);
  const onValueChange = useCallback(
    (next: unknown[]): void => {
      const [picked] = next;
      if (picked === "light" || picked === "dark") {
        setColorScheme(picked);
      }
    },
    [setColorScheme],
  );
  const onDarkChange = useCallback(
    (dark: boolean): void => setColorScheme(dark ? "dark" : "light"),
    [setColorScheme],
  );
  const shown = shownScheme(colorScheme);
  if (variant === "switch") {
    return (
      <PhysicalSwitch
        dark={shown === "dark"}
        onDarkChange={onDarkChange}
        label={m.settings_theme_dark()}
        disabled={highContrast}
        {...(className === undefined ? {} : { className })}
      />
    );
  }
  const compact = variant === "segments";
  const segment = compact ? "w-12 flex-none px-0" : undefined;
  return (
    <ToggleGroup
      aria-label={m.settings_appearance()}
      className={cn(compact ? "h-12.5 shrink-0" : "w-full", className)}
      value={[shown]}
      disabled={highContrast}
      onValueChange={onValueChange}
    >
      <ToggleGroupItem
        value="light"
        aria-label={compact ? m.settings_theme_light() : undefined}
        title={compact ? m.settings_theme_light() : undefined}
        className={segment}
      >
        <SunIcon weight="bold" aria-hidden="true" />
        {compact ? null : m.settings_theme_light()}
      </ToggleGroupItem>
      <ToggleGroupItem
        value="dark"
        aria-label={compact ? m.settings_theme_dark() : undefined}
        title={compact ? m.settings_theme_dark() : undefined}
        className={segment}
      >
        <MoonIcon weight="bold" aria-hidden="true" />
        {compact ? null : m.settings_theme_dark()}
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

export { ThemeSwitch };
```

## 3. Resolving and applying the theme (field, `packages/ui/src/lib/theme.ts`)

Field also has a high-contrast theme; Maua does not need it.

```ts
/** A theme the stylesheet defines. "contrast" is the high-contrast theme. */
type Theme = "light" | "dark" | "contrast";

/** What the user chose. "system" follows the operating system. */
type ThemePreference = Theme | "system";

type MatchMedia = (query: string) => MediaQueryList;

const themePreferences: readonly ThemePreference[] = ["system", "light", "dark", "contrast"];

const CONTRAST_QUERY = "(prefers-contrast: more)";
const DARK_QUERY = "(prefers-color-scheme: dark)";

const systemMatchMedia: MatchMedia = (query) => globalThis.matchMedia(query);

/** Resolves a preference to a concrete theme. High contrast wins over dark. */
function resolveTheme(
  preference: ThemePreference,
  matchMedia: MatchMedia = systemMatchMedia,
): Theme {
  if (preference !== "system") {
    return preference;
  }
  if (matchMedia(CONTRAST_QUERY).matches) {
    return "contrast";
  }
  return matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

/**
 * Sets data-theme on the root element. With "system" it keeps following the
 * operating system until the returned cleanup function is called.
 */
function applyTheme(
  preference: ThemePreference,
  root: HTMLElement = document.documentElement,
  matchMedia: MatchMedia = systemMatchMedia,
): () => void {
  const update = (): void => {
    root.dataset["theme"] = resolveTheme(preference, matchMedia);
  };
  update();

  if (preference !== "system") {
    return (): void => {
      // A fixed theme has no listeners to remove.
    };
  }

  const queries = [matchMedia(CONTRAST_QUERY), matchMedia(DARK_QUERY)];
  for (const query of queries) {
    query.addEventListener("change", update);
  }
  return (): void => {
    for (const query of queries) {
      query.removeEventListener("change", update);
    }
  };
}

export type { Theme, ThemePreference };
export { applyTheme, resolveTheme, themePreferences };
```

## 4. Server-rendered version with a no-flash head script (Entwirren, `packages/ui/src/lib/theme.ts`)

Same model (light/dark, follow the OS until pinned, `data-theme` on `<html>`), made for TanStack
Start: `themeBootScript` goes into the root route's `head().scripts`, so the theme is set before
first paint. Drop the "look" / token-set parts for Maua.

```ts
import { useCallback, useEffect, useState } from "react";
import type { TokenSet } from "./token-sets.ts";
import { defaultTokenSet, tokenSets } from "./token-sets.ts";

/** The modes a user can pin. Without a pinned mode the page follows the operating system. */
const themeModes = ["light", "dark"] as const;

/** The mode the page is drawn in, set as data-theme on the root element. */
type ThemeMode = (typeof themeModes)[number];

/** The translated names of the theme control and of each mode. */
type ThemeSwitchLabels = Readonly<Record<ThemeMode | "group", string>>;

/** The part of local storage the theme needs. Access may throw when the browser blocks storage. */
type ThemeStorage = Pick<Storage, "getItem" | "setItem">;

type MediaQuery = Pick<MediaQueryList, "matches" | "addEventListener" | "removeEventListener">;

/** The signature of `matchMedia`, narrowed to what the theme uses. */
type MatchMedia = (query: string) => MediaQuery;

/** The local storage key for a pinned mode. */
const themeStorageKey = "harness-theme";

/** The local storage key for the chosen look, one of the token sets. */
const lookStorageKey = "harness-look";

const darkQuery = "(prefers-color-scheme: dark)";

function isMode(value: unknown): value is ThemeMode {
  return themeModes.some((mode) => mode === value);
}

/**
 * Reads the pinned mode. An unknown value or blocked storage means the page
 * follows the operating system.
 */
function readPinnedMode(storage: () => ThemeStorage): ThemeMode | undefined {
  try {
    const value = storage().getItem(themeStorageKey);
    if (isMode(value)) {
      return value;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

/** Stores the pinned mode and reports whether the browser kept it. With blocked storage the mode holds for this page only. */
function storePinnedMode(mode: ThemeMode, storage: () => ThemeStorage): boolean {
  try {
    storage().setItem(themeStorageKey, mode);
    return true;
  } catch {
    return false;
  }
}

/** The mode of the operating system right now. */
function systemMode(matchMedia: MatchMedia): ThemeMode {
  if (matchMedia(darkQuery).matches) {
    return "dark";
  }
  return "light";
}

/**
 * Sets data-theme on the root element and reports each mode to onMode. Without
 * a pinned mode it keeps following the operating system until the returned
 * cleanup runs.
 */
function applyTheme(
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
    return (): void => undefined;
  }
  const query = matchMedia(darkQuery);
  const follow = (): void => {
    show(systemMode(matchMedia));
  };
  follow();
  query.addEventListener("change", follow);
  return (): void => {
    query.removeEventListener("change", follow);
  };
}

function isLook(value: unknown): value is TokenSet {
  return tokenSets.some((set) => set === value);
}

/** Reads the chosen look. An unknown value or blocked storage means the default look. */
function readStoredLook(storage: () => ThemeStorage): TokenSet {
  try {
    const value = storage().getItem(lookStorageKey);
    if (isLook(value)) {
      return value;
    }
  } catch {
    return defaultTokenSet;
  }
  return defaultTokenSet;
}

/** Stores the chosen look and reports whether the browser kept it. */
function storeLook(look: TokenSet, storage: () => ThemeStorage): boolean {
  try {
    storage().setItem(lookStorageKey, look);
    return true;
  } catch {
    return false;
  }
}

/** Puts the whole page in a look by setting data-token-set on the root element. */
function applyLook(look: TokenSet, root: HTMLElement): void {
  root.setAttribute("data-token-set", look);
}

/** What the head script needs to know: the storage keys, the system query and the looks. */
interface AppearanceBoot {
  readonly modeKey: string;
  readonly query: string;
  readonly lookKey: string;
  readonly looks: readonly string[];
  readonly fallbackLook: string;
}

/**
 * Sets data-theme from the pinned mode or the system setting, and data-token-set
 * from the stored look or the fallback. It is inlined into the document head, so
 * it must not use anything outside its own body.
 */
function showFirstAppearance(boot: AppearanceBoot): void {
  let mode: string | null = null;
  let look: string | null = null;
  try {
    mode = globalThis.localStorage.getItem(boot.modeKey);
    look = globalThis.localStorage.getItem(boot.lookKey);
  } catch {
    mode = null;
    look = null;
  }
  if (mode !== "light" && mode !== "dark") {
    mode = "light";
    if (globalThis.matchMedia(boot.query).matches) {
      mode = "dark";
    }
  }
  if (look === null || !boot.looks.includes(look)) {
    look = boot.fallbackLook;
  }
  document.documentElement.setAttribute("data-theme", mode);
  document.documentElement.setAttribute("data-token-set", look);
}

const appearanceBoot: AppearanceBoot = {
  modeKey: themeStorageKey,
  query: darkQuery,
  lookKey: lookStorageKey,
  looks: tokenSets,
  fallbackLook: defaultTokenSet,
};

/** A script for the document head that sets data-theme and data-token-set before the first paint. */
const themeBootScript = `try{(${showFirstAppearance.toString()})(${JSON.stringify(appearanceBoot)})}catch{}`;

/**
 * The mode on screen and a setter that pins one. The mode is undefined until
 * the client has read storage and the system setting.
 */
function useThemeMode(): readonly [ThemeMode | undefined, (mode: ThemeMode) => void] {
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

/**
 * The look on screen and a setter that stores and shows another one. The look
 * is undefined until the client has read storage.
 */
function useLook(): readonly [TokenSet | undefined, (look: TokenSet) => void] {
  const [look, setLook] = useState<TokenSet>();
  useEffect(() => {
    setLook(readStoredLook(() => globalThis.localStorage));
  }, []);
  const choose = useCallback((next: TokenSet) => {
    storeLook(next, () => globalThis.localStorage);
    applyLook(next, document.documentElement);
    setLook(next);
  }, []);
  return [look, choose] as const;
}

export type { MatchMedia, ThemeMode, ThemeStorage, ThemeSwitchLabels };
export {
  applyLook,
  applyTheme,
  lookStorageKey,
  readPinnedMode,
  readStoredLook,
  storeLook,
  storePinnedMode,
  systemMode,
  themeBootScript,
  themeModes,
  themeStorageKey,
  useLook,
  useThemeMode,
};
```

Root route usage (Entwirren, `apps/web/src/routes/__root.tsx`, excerpt):

```tsx
<html lang={getLocale()} suppressHydrationWarning={true}>
// …
head: () => ({
  meta: [
    // …
    { name: "color-scheme", content: "light dark" },
  ],
  scripts: [{ children: themeBootScript } /* , … */],
}),
// plus one <meta name="theme-color"> per colour scheme, written in the document itself:
{themeColors.map(({ media, content }) => (
  <meta content={content} key={media} media={media} name="theme-color" />
))}
```

## 5. Tokens (field, `packages/ui/src/styles/globals.css`, excerpts)

```css
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

:root {
  color-scheme: light;

  /* … */
  /*
   * The one exception: the light/dark switch is a physical control and sits a little
   * raised, with an inset track and a thumb on a tight contact shadow. Its elevation
   * lives only in the --switch-* tokens; set the shadows to none to switch it off.
   * The slide overshoots slightly, like a detent.
   */
  --switch-radius: 4px;
  --switch-thumb-radius: 3px;
  --switch-duration: 200ms;
  --switch-ease: cubic-bezier(0.34, 1.45, 0.64, 1);
  /* … colours … */
  --switch-track: oklch(0.955 0.01 300);
  --switch-thumb: oklch(1 0 0);
  --switch-thumb-edge: oklch(0.86 0.02 295);
  --switch-track-shadow: inset 0 1px 2px oklch(0.24 0.07 290 / 0.16);
  --switch-thumb-shadow:
    0 1px 1px oklch(0.24 0.07 290 / 0.22), 0 2px 4px -1px oklch(0.24 0.07 290 / 0.2),
    inset 0 1px 0 oklch(1 0 0);
}

[data-theme="dark"] {
  color-scheme: dark;

  /* … colours … */
  --switch-track: oklch(0.17 0.03 290);
  --switch-thumb: oklch(0.4 0.05 295);
  --switch-thumb-edge: oklch(0.5 0.05 295);
  --switch-track-shadow: inset 0 1px 3px oklch(0 0 0 / 0.5);
  --switch-thumb-shadow:
    0 1px 1px oklch(0 0 0 / 0.5), 0 2px 4px -1px oklch(0 0 0 / 0.45),
    inset 0 1px 0 oklch(1 0 0 / 0.14);
}


/* Focus: a solid ring outside the control, or inside it where there is no room. */
@utility focus-ring {
  outline: var(--focus-width) solid var(--ring);
  outline-offset: var(--focus-offset);
}

@utility focus-ring-inset {
  outline: var(--focus-width) solid var(--ring);
  outline-offset: calc(var(--focus-width) * -2);
}
```

Theme utilities used by the switch that come from field's `@theme inline` block:
`rounded-control` (`--radius-control: var(--control-radius)`, 2px in field) and the
`focus-ring` utility above. Define equivalents in `src/styles.css`.
