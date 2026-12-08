import { cn } from "#/lib/utils.ts";

/** The look of the language button, ringed while its popover is open. */
export function languageButtonClass(open: boolean): string {
  return cn(
    "bg-card grid h-11 min-w-11 shrink-0 place-items-center rounded-lg border px-2 text-xs font-bold uppercase transition-transform hover:-translate-y-0.5 motion-reduce:transition-none lg:h-10 lg:min-w-10",
    open && "ring-primary ring-2",
  );
}

/** The look of the menu button, ringed while the menu is open. */
export function menuButtonClass(open: boolean): string {
  return cn(
    "bg-card grid h-11 min-w-11 place-items-center rounded-lg border px-2",
    open && "ring-primary ring-2",
  );
}
