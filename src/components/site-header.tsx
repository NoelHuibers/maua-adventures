import { Link } from "@tanstack/react-router";
import { m } from "#/paraglide/messages.js";
import { LanguageSwitch } from "./language-switch.tsx";
import { ThemeSwitch } from "./theme-switch.tsx";

/** The sticky header on every page: logo, main navigation, then the language and theme switches. */
export function SiteHeader() {
  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/80 sticky top-0 z-40 border-b pt-(--safe-top) backdrop-blur">
      <div className="mx-auto flex h-17 max-w-6xl items-center gap-2 px-3 sm:gap-4 sm:px-4">
        <Link
          aria-label={m.logo_alt()}
          className="bg-logo-plate flex shrink-0 items-center rounded-md px-1 py-0.5"
          to="/"
        >
          <img
            alt=""
            className="h-10 w-auto sm:h-11"
            decoding="async"
            height={112}
            src="/brand/maua-logo.webp"
            width={275}
          />
        </Link>
        <nav aria-label={m.nav_label()} className="min-w-0 flex-1">
          <ul className="flex items-center gap-1 overflow-x-auto">
            <li>
              <Link
                activeOptions={{ exact: true }}
                className="hover:bg-secondary flex min-h-11 items-center rounded-lg px-3 text-sm aria-[current=page]:font-semibold"
                to="/"
              >
                {m.nav_home()}
              </Link>
            </li>
          </ul>
        </nav>
        <LanguageSwitch />
        <ThemeSwitch />
      </div>
    </header>
  );
}
