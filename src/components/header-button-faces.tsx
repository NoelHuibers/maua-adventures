import { GlobeIcon } from "@phosphor-icons/react/dist/ssr/Globe";
import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import type { ReactNode } from "react";
import { shortLabel } from "#/lib/locales.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

/** What the language button shows: a globe and, from `sm`, the language's code. */
export function LanguageButtonFace() {
  return (
    <span className="flex items-center gap-1">
      <GlobeIcon aria-hidden="true" className="size-4" weight="bold" />
      <span className="sr-only">{m.language()}</span>
      <span className="hidden sm:inline">{shortLabel(getLocale())}</span>
    </span>
  );
}

/** What the menu button shows: a list icon and, from `sm`, the word. */
export function MenuButtonFace() {
  return (
    <span className="flex items-center gap-1.5 text-sm font-semibold">
      <ListIcon aria-hidden="true" className="size-5" weight="bold" />
      <span className="hidden sm:inline">{m.menu()}</span>
      <span className="sr-only sm:hidden">{m.menu()}</span>
    </span>
  );
}

/**
 * A header button whose popup's code has not loaded yet: it looks and reads like the real
 * trigger, and a press asks for the popup, which then opens. It reports whether it has focus,
 * so the real trigger can take the focus over.
 */
export function StandInTrigger({
  className,
  title,
  onPress,
  onFocusChange,
  children,
}: {
  readonly className: string;
  readonly title?: string;
  readonly onPress: () => void;
  readonly onFocusChange: (focused: boolean) => void;
  readonly children: ReactNode;
}) {
  return (
    <button
      aria-expanded={false}
      aria-haspopup="dialog"
      className={className}
      onBlur={() => onFocusChange(false)}
      onClick={onPress}
      onFocus={() => onFocusChange(true)}
      title={title}
      type="button"
    >
      {children}
    </button>
  );
}
