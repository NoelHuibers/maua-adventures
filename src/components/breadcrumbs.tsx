import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { Link } from "@tanstack/react-router";
import { m } from "#/paraglide/messages.js";

/** The overview pages a detail page can sit under. */
export type SectionPath =
  | "/"
  | "/kilimanjaro"
  | "/kilimanjaro/preparation"
  | "/treks"
  | "/safaris"
  | "/day-trips";

export type Crumb = { readonly label: string; readonly to: SectionPath };

/** Where a page sits: Home › section › … › this page (not a link). */
export function Breadcrumbs({
  trail,
  current,
}: {
  readonly trail: readonly Crumb[];
  readonly current: string;
}) {
  const all: readonly Crumb[] = [{ label: m.nav_home(), to: "/" }, ...trail];
  return (
    <nav aria-label={m.breadcrumbs_label()} className="text-muted-foreground text-sm">
      <ol className="flex flex-wrap items-center gap-x-1">
        {all.map((crumb) => (
          <li className="flex items-center gap-x-1" key={crumb.to}>
            <Link
              className="hover:text-foreground inline-flex min-h-11 items-center underline-offset-4 hover:underline"
              to={crumb.to}
            >
              {crumb.label}
            </Link>
            <CaretRightIcon aria-hidden="true" className="size-3.5 shrink-0 rtl:-scale-x-100" />
          </li>
        ))}
        <li aria-current="page" className="text-foreground inline-flex min-h-11 items-center">
          {current}
        </li>
      </ol>
    </nav>
  );
}
