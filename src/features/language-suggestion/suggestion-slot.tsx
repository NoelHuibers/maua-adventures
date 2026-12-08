import { type ComponentType, useEffect, useState } from "react";
import { getLocale, type Locale } from "#/paraglide/runtime.js";
import { afterLoadWhenIdle, suggestedLocale } from "./suggestion.ts";

type Shown = {
  readonly target: Locale;
  readonly Suggestion: ComponentType<{ readonly target: Locale }>;
};

/**
 * Where the language suggestion appears. It decides only after the page has loaded and the
 * browser is idle, and downloads the suggestion only for visitors who get one, so it never
 * delays the page and never moves its content (the suggestion floats above it).
 */
export function LanguageSuggestionSlot() {
  const [shown, setShown] = useState<Shown>();
  useEffect(
    () =>
      afterLoadWhenIdle(() => {
        const target = suggestedLocale({
          current: getLocale(),
          languages: navigator.languages,
          cookie: document.cookie,
        });
        if (target !== undefined) {
          void import("./language-suggestion.tsx").then(({ LanguageSuggestion }) =>
            setShown({ target, Suggestion: LanguageSuggestion }),
          );
        }
      }),
    [],
  );
  return shown === undefined ? null : <shown.Suggestion target={shown.target} />;
}
