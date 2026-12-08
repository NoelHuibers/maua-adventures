import { m } from "#/paraglide/messages.js";

/** The footer on every page. */
export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="text-muted-foreground mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-6 text-sm">
        <span>{m.footer_copyright({ year: String(new Date().getFullYear()) })}</span>
      </div>
    </footer>
  );
}
