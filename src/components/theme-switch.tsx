import { MoonIcon } from "@phosphor-icons/react/dist/ssr/Moon";
import { SunIcon } from "@phosphor-icons/react/dist/ssr/Sun";
import { type KeyboardEvent, type MouseEvent, type PointerEvent, useRef } from "react";
import { useThemeMode } from "#/lib/theme.ts";
import { m } from "#/paraglide/messages.js";

/** How far a drag must travel before it toggles: half the thumb's travel. */
const dragTogglePx = 16;

/** Whether the page is dark right now, from the attribute the head script set. */
function pageIsDark(): boolean {
  return document.documentElement.getAttribute("data-theme") === "dark";
}

/**
 * Light or dark as a physical switch: a thumb slides along a track from the sun side to the moon
 * side. "On" means dark. The page follows the operating system until the first click pins a mode.
 *
 * The thumb takes its position from data-theme on <html> (the dark: variant), not from React
 * state, so a page that loads dark shows the thumb on the moon side before hydration. The track
 * stays physical in right-to-left pages: sun left, moon right, and the arrow keys match.
 */
export function ThemeSwitch() {
  const [mode, choose] = useThemeMode();
  const dragStart = useRef<number | undefined>(undefined);
  const dragged = useRef(false);
  const dark = mode === undefined ? undefined : mode === "dark";
  const label = m.theme_dark();

  function setDark(next: boolean): void {
    if (next !== (dark ?? pageIsDark())) {
      choose(next ? "dark" : "light");
    }
  }

  function onClick(event: MouseEvent<HTMLButtonElement>): void {
    // A drag that toggled already; the click that ends it must not undo it.
    if (dragged.current) {
      dragged.current = false;
      event.preventDefault();
      return;
    }
    setDark(!(dark ?? pageIsDark()));
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>): void {
    const towards = { ArrowRight: true, ArrowLeft: false }[event.key];
    if (towards !== undefined) {
      event.preventDefault();
      setDark(towards);
    }
  }

  function onPointerDown(event: PointerEvent<HTMLButtonElement>): void {
    dragStart.current = event.clientX;
    dragged.current = false;
  }

  function onPointerUp(event: PointerEvent<HTMLButtonElement>): void {
    const start = dragStart.current;
    dragStart.current = undefined;
    if (start === undefined) {
      return;
    }
    const distance = event.clientX - start;
    if (Math.abs(distance) < dragTogglePx) {
      return;
    }
    dragged.current = true;
    setDark(distance > 0);
  }

  return (
    <button
      aria-checked={dark ?? false}
      aria-label={label}
      className="group/theme-switch rounded-control focus-visible:focus-ring grid h-12.5 w-18 shrink-0 cursor-pointer touch-pan-y place-items-center outline-none select-none"
      data-slot="theme-switch"
      data-state={mode}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      role="switch"
      title={label}
      type="button"
    >
      <span
        className="border-input group-hover/theme-switch:border-foreground relative h-8 w-16 rounded-(--switch-radius) border bg-(--switch-track) shadow-(--switch-track-shadow) transition-colors"
        data-slot="theme-switch-track"
      >
        <SunIcon
          aria-hidden="true"
          className="text-muted-foreground absolute top-1.75 left-1.75 size-4 opacity-60"
          weight="bold"
        />
        <MoonIcon
          aria-hidden="true"
          className="text-muted-foreground absolute top-1.75 right-1.75 size-4 opacity-60"
          weight="bold"
        />
        <span
          className="text-foreground absolute top-0.5 left-0.5 grid size-6.5 origin-center place-items-center rounded-(--switch-thumb-radius) border border-(--switch-thumb-edge) bg-(--switch-thumb) shadow-(--switch-thumb-shadow) transition-[translate,scale] duration-(--switch-duration) ease-(--switch-ease) group-active/theme-switch:scale-x-115 group-active/theme-switch:scale-y-90 motion-reduce:transition-none dark:translate-x-8"
          data-slot="theme-switch-thumb"
        >
          <SunIcon
            aria-hidden="true"
            className="col-start-1 row-start-1 size-4 transition-[opacity,rotate] duration-(--switch-duration) motion-reduce:transition-none dark:-rotate-90 dark:opacity-0"
            weight="bold"
          />
          <MoonIcon
            aria-hidden="true"
            className="col-start-1 row-start-1 size-4 rotate-90 opacity-0 transition-[opacity,rotate] duration-(--switch-duration) motion-reduce:transition-none dark:rotate-0 dark:opacity-100"
            weight="bold"
          />
        </span>
      </span>
    </button>
  );
}
