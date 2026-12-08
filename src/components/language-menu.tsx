import { useRouterState } from "@tanstack/react-router";
import { type MouseEvent, useEffect, useRef } from "react";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "#/components/ui/popover.tsx";
import { useDesign, withDesign } from "#/lib/design.ts";
import { rememberLocale } from "#/lib/locale-cookie.ts";
import { nativeNames, shortLabel } from "#/lib/locales.ts";
import { cn, isPlainClick } from "#/lib/utils.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale, type Locale, locales, localizeHref } from "#/paraglide/runtime.js";
import { LanguageButtonFace } from "./header-button-faces.tsx";
import { languageButtonClass } from "./header-buttons.ts";

type Props = {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  /** The stand-in button had focus; the real one takes it over. */
  readonly focusTrigger: boolean;
};

/**
 * The language switch's Base UI popover with every language in its own script. The entries are
 * real links to the same page and query in that language, so crawlers can follow them. Picking
 * one keeps it in the language cookie. The popover closes on Escape (focus returns to the
 * button) and on a click outside.
 */
export function LanguageMenu({ open, onOpenChange, focusTrigger }: Props) {
  const current = getLocale();
  const location = useRouterState({ select: (state) => state.location });
  const { prefix } = useDesign();
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (focusTrigger) {
      trigger.current?.focus();
    }
  }, [focusTrigger]);

  const hrefOf = (locale: Locale) =>
    localizeHref(withDesign(`${location.pathname}${location.searchStr}`, prefix), { locale });

  const pick = (event: MouseEvent<HTMLAnchorElement>, locale: Locale) => {
    if (!isPlainClick(event)) {
      return;
    }
    event.preventDefault();
    const { href } = event.currentTarget;
    onOpenChange(false);
    void rememberLocale(locale).finally(() => globalThis.location.assign(href));
  };

  return (
    <Popover onOpenChange={onOpenChange} open={open}>
      <PopoverTrigger className={languageButtonClass(open)} ref={trigger} title={m.language()}>
        <LanguageButtonFace />
      </PopoverTrigger>
      {/* Phones: nearly the screen's width under the header. From sm: a dropdown at the end. */}
      <PopoverContent
        align="end"
        className="bg-card w-[calc(100vw-1.5rem)] rounded-xl border p-2 shadow-2xl ring-0 sm:w-[26rem]"
        collisionPadding={12}
        sideOffset={8}
      >
        <PopoverTitle className="text-muted-foreground px-2 pt-1 text-xs font-normal">
          {m.language()}
        </PopoverTitle>
        <ul className="grid max-h-[min(70vh,28rem)] grid-cols-2 gap-1 overflow-y-auto">
          {locales.map((locale) => (
            <li key={locale}>
              <a
                aria-current={locale === current ? "true" : undefined}
                className={cn(
                  "flex min-h-11 items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                  locale === current ? "bg-primary text-primary-foreground" : "hover:bg-secondary",
                )}
                href={hrefOf(locale)}
                hrefLang={locale}
                lang={locale}
                onClick={(event) => pick(event, locale)}
              >
                <span className="truncate">{nativeNames[locale]}</span>
                <span
                  className={cn(
                    "shrink-0 text-[11px] uppercase",
                    locale !== current && "opacity-70",
                  )}
                >
                  {shortLabel(locale)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
