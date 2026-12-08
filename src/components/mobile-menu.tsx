import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "#/lib/utils.ts";
import { m } from "#/paraglide/messages.js";
import { type NavLink, planLinks, primaryLinks } from "./nav-links.ts";
import { useDismiss } from "./use-dismiss.ts";

const itemClass =
  "hover:bg-secondary aria-[current=page]:bg-secondary flex min-h-12 items-center rounded-lg px-3 font-medium";

function Group({ title, links }: { readonly title: string; readonly links: readonly NavLink[] }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-muted-foreground px-3 pt-2 text-xs font-semibold tracking-wider uppercase">
        {title}
      </p>
      <ul className="grid gap-1 sm:grid-cols-2">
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
 * The navigation below the `xl` breakpoint: a menu button that opens a panel under the header
 * with the main sections and the planning pages. It closes on navigation, Escape and a tap
 * outside.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  useDismiss(open, close, root, button);
  const path = useRouterState({ select: (state) => state.location.pathname });
  // biome-ignore lint/correctness/useExhaustiveDependencies: close whenever the page changes
  useEffect(() => setOpen(false), [path]);
  return (
    <div className="xl:hidden" ref={root}>
      <button
        aria-controls={menuId}
        aria-expanded={open}
        className={cn(
          "bg-card grid h-11 min-w-11 place-items-center rounded-lg border px-2",
          open && "ring-primary ring-2",
        )}
        onClick={() => setOpen((value) => !value)}
        ref={button}
        type="button"
      >
        <span className="flex items-center gap-1.5 text-sm font-semibold">
          {open ? (
            <XIcon aria-hidden="true" className="size-5" weight="bold" />
          ) : (
            <ListIcon aria-hidden="true" className="size-5" weight="bold" />
          )}
          <span className="hidden sm:inline">{m.menu()}</span>
          <span className="sr-only sm:hidden">{m.menu()}</span>
        </span>
      </button>
      <div
        className={cn(
          "bg-card fixed inset-x-0 top-[calc(4.25rem+var(--safe-top))] z-50 max-h-[calc(100dvh-4.25rem-var(--safe-top))] overflow-y-auto border-b p-3 shadow-2xl",
          !open && "hidden",
        )}
        id={menuId}
      >
        <nav aria-label={m.nav_label()} className="mx-auto flex max-w-6xl flex-col gap-3">
          <Group links={primaryLinks} title={m.nav_sections()} />
          <Group links={planLinks} title={m.nav_plan()} />
        </nav>
      </div>
    </div>
  );
}
