import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { useRouterState } from "@tanstack/react-router";
import { type MouseEvent, useId, useState } from "react";
import { designHref, useDesign } from "#/lib/design.ts";
import { rememberLocale } from "#/lib/locale-cookie.ts";
import { textDirection } from "#/lib/locales.ts";
import { isPlainClick } from "#/lib/utils.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale, type Locale } from "#/paraglide/runtime.js";

/**
 * A small note at the bottom of the screen, written in the visitor's own language, that offers
 * the same page in it. Following the link or closing the note keeps the choice in the language
 * cookie, so the note does not come back. It floats over the page and takes no focus.
 */
export function LanguageSuggestion({ target }: { readonly target: Locale }) {
  const textId = useId();
  const [open, setOpen] = useState(true);
  const location = useRouterState({ select: (state) => state.location });
  const { prefix } = useDesign();
  if (!open) {
    return null;
  }
  const options = { locale: target };
  const href = designHref(`${location.pathname}${location.searchStr}`, prefix, options);

  const follow = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainClick(event)) {
      return;
    }
    event.preventDefault();
    const destination = event.currentTarget.href;
    void rememberLocale(target).finally(() => globalThis.location.assign(destination));
  };

  const dismiss = () => {
    setOpen(false);
    void rememberLocale(getLocale());
  };

  return (
    <aside
      aria-labelledby={textId}
      className="bg-card text-card-foreground fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 flex items-center gap-3 rounded-lg border p-3 ps-4 shadow-lg sm:start-auto sm:end-4 sm:bottom-4 sm:w-[26rem]"
      dir={textDirection(target)}
      lang={target}
    >
      <p className="flex flex-1 flex-wrap items-center gap-x-1 text-sm text-pretty" id={textId}>
        <span>{m.language_suggestion_text({}, options)}</span>
        <a
          className="text-primary inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
          href={href}
          hrefLang={target}
          onClick={follow}
        >
          {m.language_suggestion_switch({}, options)}
        </a>
      </p>
      <button
        aria-label={m.close({}, options)}
        className="hover:bg-secondary grid size-11 shrink-0 place-items-center rounded-lg"
        onClick={dismiss}
        title={m.close({}, options)}
        type="button"
      >
        <XIcon aria-hidden="true" className="size-5" weight="bold" />
      </button>
    </aside>
  );
}
