import { GlobeIcon } from "@phosphor-icons/react/dist/ssr/Globe";
import { useRouterState } from "@tanstack/react-router";
import { type MouseEvent, useRef, useState } from "react";
import { rememberLocale } from "#/lib/locale-cookie.ts";
import { nativeNames, shortLabel } from "#/lib/locales.ts";
import { cn } from "#/lib/utils.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale, type Locale, locales, localizeHref } from "#/paraglide/runtime.js";
import { useDismiss } from "./use-dismiss.ts";

/** A click that should open the link somewhere else (new tab, window, download) is left alone. */
function isPlainClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

/**
 * The language switch in the header: a button with the language code that opens a panel with
 * every language in its own script. The entries are real links to the same page and query in
 * that language, so they work before hydration and crawlers can follow them. Picking one keeps
 * it in the language cookie.
 */
export function LanguageSwitch() {
  const current = getLocale();
  const location = useRouterState({ select: (state) => state.location });
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  useDismiss(open, close, root, button);

  const hrefOf = (locale: Locale) =>
    localizeHref(`${location.pathname}${location.searchStr}`, { locale });

  const pick = (event: MouseEvent<HTMLAnchorElement>, locale: Locale) => {
    if (!isPlainClick(event)) {
      return;
    }
    event.preventDefault();
    const { href } = event.currentTarget;
    setOpen(false);
    void rememberLocale(locale).finally(() => globalThis.location.assign(href));
  };

  return (
    <div className="relative shrink-0" ref={root}>
      <button
        aria-expanded={open}
        aria-haspopup="true"
        className={cn(
          "bg-card grid h-11 min-w-11 place-items-center rounded-lg border px-2 text-xs font-bold uppercase transition-transform hover:-translate-y-0.5 motion-reduce:transition-none lg:h-10 lg:min-w-10",
          open && "ring-primary ring-2",
        )}
        onClick={() => setOpen((value) => !value)}
        ref={button}
        title={m.language()}
        type="button"
      >
        <span className="flex items-center gap-1">
          <GlobeIcon aria-hidden="true" className="size-4" weight="bold" />
          <span className="sr-only">{m.language()}</span>
          <span className="hidden sm:inline">{shortLabel(current)}</span>
        </span>
      </button>
      {open ? (
        <div className="fade-in zoom-in-95 animate-in bg-card fixed inset-x-3 top-[calc(4.25rem+var(--safe-top))] z-50 rounded-xl border p-2 shadow-2xl sm:absolute sm:inset-x-auto sm:end-0 sm:top-full sm:mt-2 sm:w-[26rem]">
          <p className="text-muted-foreground px-2 pt-1 pb-2 text-xs">{m.language()}</p>
          <ul className="grid max-h-[min(70vh,28rem)] grid-cols-2 gap-1 overflow-y-auto">
            {locales.map((locale) => (
              <li key={locale}>
                <a
                  aria-current={locale === current ? "true" : undefined}
                  className={cn(
                    "flex min-h-10 items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                    locale === current
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary",
                  )}
                  href={hrefOf(locale)}
                  hrefLang={locale}
                  lang={locale}
                  onClick={(event) => pick(event, locale)}
                >
                  <span className="truncate">{nativeNames[locale]}</span>
                  <span className="shrink-0 text-[11px] uppercase opacity-70">
                    {shortLabel(locale)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
