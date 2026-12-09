import { Link } from "@tanstack/react-router";
import { m } from "#/paraglide/messages.js";
import { LanguageSwitch } from "./language-switch.tsx";
import { MobileMenu } from "./mobile-menu.tsx";
import { primaryLinks } from "./nav-links.ts";
import { Pindo } from "./pindo.tsx";
import { ThemeSwitch } from "./theme-switch.tsx";
import { Wordmark, WordmarkPlace } from "./wordmark.tsx";

/**
 * The sticky header on every page: wordmark, navigation, then the language and theme switches and
 * the menu button last, in that order at every width (mirrored in Arabic). From `xl` the main
 * sections are also inline links; the menu holds every page and the design directions. In Kanga the header is the cloth's printed top border and its parts
 * sit on cloth-white plates (`header-plate`).
 */
export function SiteHeader() {
  return (
    <header className="site-header bg-background/95 sticky top-0 z-40 border-b pt-(--safe-top)">
      <Pindo edge="top" />
      <div className="relative mx-auto flex h-17 max-w-6xl items-center gap-1 px-2 sm:gap-3 sm:px-4">
        <Link
          aria-label={m.logo_alt()}
          className="header-plate focus-visible:focus-ring design-a:ps-1.5 design-a:pe-3 flex h-11 shrink-0 items-center px-2"
          to="/"
        >
          <Wordmark />
        </Link>
        <WordmarkPlace />
        <div className="flex min-w-0 flex-1 justify-end xl:justify-center">
          <nav aria-label={m.nav_label()} className="header-plate hidden min-w-0 xl:block">
            <ul className="flex items-center">
              {primaryLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    className="hover:bg-muted flex min-h-11 items-center rounded-lg px-3 text-center text-sm leading-tight text-balance aria-[current=page]:font-semibold"
                    to={link.to}
                  >
                    {link.label()}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="header-plate design-a:ps-1 flex shrink-0 items-center gap-1">
          <LanguageSwitch />
          <ThemeSwitch />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
