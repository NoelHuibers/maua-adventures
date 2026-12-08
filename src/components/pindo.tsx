import { cn } from "#/lib/utils.ts";

type Props = {
  /** Which edge of the cloth: the unit runs along it, turned a quarter on the sides. */
  readonly edge: "top" | "bottom" | "start" | "end";
  readonly className?: string;
};

/**
 * The printed border of a kanga cloth: a Kibo with its snow and a maua flower, repeated in whole
 * units. Only the Kanga direction shows it; the others hide it in CSS (styles/designs/a-skin.css).
 */
export function Pindo({ edge, className }: Props) {
  return (
    <span aria-hidden="true" className={cn("pindo", className)} data-edge={edge}>
      <span className="pindo-ink" />
      <span className="pindo-light" />
      <span className="pindo-leaf" />
    </span>
  );
}
