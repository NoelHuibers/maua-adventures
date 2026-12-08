import { Link } from "@tanstack/react-router";
import { m } from "#/paraglide/messages.js";

const linkClass =
  "decoration-primary/50 hover:text-foreground inline-flex min-h-11 items-center underline underline-offset-4";

const separator = "before:content-['·']";

/**
 * The footer on every page: the copyright and the legal pages, in the page's language. On phones
 * the links get their own line, so a separator never ends a line.
 */
export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="text-muted-foreground mx-auto flex max-w-6xl flex-col gap-x-1.5 px-4 py-4 text-sm sm:flex-row sm:items-center">
        <span>{m.footer_copyright({ year: String(new Date().getFullYear()) })}</span>
        <span aria-hidden="true" className={`hidden sm:inline ${separator}`} />
        <span className="flex items-center gap-x-1.5">
          <Link className={linkClass} to="/impressum">
            {m.legal_imprint()}
          </Link>
          <span aria-hidden="true" className={separator} />
          <Link className={linkClass} to="/datenschutz">
            {m.legal_privacy()}
          </Link>
        </span>
      </div>
    </footer>
  );
}
