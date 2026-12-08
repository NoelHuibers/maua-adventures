import { Link } from "@tanstack/react-router";
import { m } from "#/paraglide/messages.js";
import { LanguageSwitch } from "./language-switch.tsx";
import { MobileMenu } from "./mobile-menu.tsx";
import { primaryLinks } from "./nav-links.ts";
import { ThemeSwitch } from "./theme-switch.tsx";

/**
 * The sticky header on every page: logo, navigation, then the language and theme switches, in
 * that order at every width. From `xl` the main sections are inline links; below, the menu
 * button takes their place.
 */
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
        <div className="flex min-w-0 flex-1 justify-end xl:justify-start">
          <MobileMenu />
          <nav aria-label={m.nav_label()} className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {primaryLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    className="hover:bg-secondary flex min-h-11 items-center rounded-lg px-3 text-sm whitespace-nowrap aria-[current=page]:font-semibold"
                    to={link.to}
                  >
                    {link.label()}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <LanguageSwitch />
        <ThemeSwitch />
      </div>
    </header>
  );
}
