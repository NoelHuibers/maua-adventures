import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "#/components/ui/sheet.tsx";
import { cn } from "#/lib/utils.ts";
import { m } from "#/paraglide/messages.js";
import { type NavLink, planLinks, primaryLinks } from "./nav-links.ts";

const itemClass =
  "hover:bg-secondary aria-[current=page]:bg-secondary flex min-h-12 items-center rounded-lg px-3 text-base font-medium";

function Group({ title, links }: { readonly title: string; readonly links: readonly NavLink[] }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-muted-foreground px-3 pt-2 text-xs font-semibold tracking-wider uppercase">
        {title}
      </p>
      <ul className="grid gap-1">
        {links.map((link) => (
          <li key={link.to}>
            <Link className={itemClass} to={link.to}>
              {link.label()}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The navigation below the `xl` breakpoint: a menu button that opens a Base UI sheet from the
 * inline end with the main sections and the planning pages. It closes on navigation, Escape,
 * the close button and a tap on the backdrop.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (state) => state.location.pathname });
  // Close whenever the page changes: adjusted while rendering, as React advises over an effect.
  const [shownPath, setShownPath] = useState(path);
  if (path !== shownPath) {
    setShownPath(path);
    setOpen(false);
  }
  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger
        className={cn(
          "bg-card grid h-11 min-w-11 place-items-center rounded-lg border px-2 xl:hidden",
          open && "ring-primary ring-2",
        )}
      >
        <span className="flex items-center gap-1.5 text-sm font-semibold">
          <ListIcon aria-hidden="true" className="size-5" weight="bold" />
          <span className="hidden sm:inline">{m.menu()}</span>
          <span className="sr-only sm:hidden">{m.menu()}</span>
        </span>
      </SheetTrigger>
      <SheetContent
        className="w-[min(22rem,88vw)] gap-0 overflow-y-auto pt-(--safe-top)"
        closeLabel={m.close()}
        side="right"
      >
        <SheetTitle className="px-6 pt-5 pb-2 text-lg font-semibold">{m.menu()}</SheetTitle>
        <nav aria-label={m.nav_label()} className="flex flex-col gap-3 px-3 pb-6">
          <Group links={primaryLinks} title={m.nav_sections()} />
          <Group links={planLinks} title={m.nav_plan()} />
        </nav>
      </SheetContent>
    </Sheet>
  );
}
