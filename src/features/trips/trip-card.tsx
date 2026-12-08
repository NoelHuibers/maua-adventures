import type { ReactNode } from "react";
import { Picture } from "#/components/picture.tsx";
import type { MediaName } from "#/content/types.ts";

type Props = {
  readonly image: MediaName;
  /** The title, a link with `cardLink`, so the whole card is one tap target. */
  readonly title: ReactNode;
  readonly summary?: string;
  /** Short facts such as days and the price from. */
  readonly facts?: readonly string[];
};

/** A trip in a grid of trips: photo, title, a sentence and its key facts. */
export function TripCard({ image, title, summary, facts = [] }: Props) {
  return (
    <article className="bg-card has-[a:focus-visible]:ring-ring relative flex flex-col overflow-hidden rounded-lg border has-[a:focus-visible]:ring-2">
      <Picture
        className="aspect-[3/2] w-full"
        name={image}
        sizes="(min-width: 1152px) 360px, (min-width: 640px) 45vw, calc(100vw - 2rem)"
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-lg font-semibold text-balance">{title}</h3>
        {summary === undefined || summary === "" ? null : (
          <p className="text-muted-foreground text-sm text-pretty">{summary}</p>
        )}
        {facts.length === 0 ? null : (
          <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-2 text-sm font-medium">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

/** A responsive grid of cards. */
export function CardGrid({ children }: { readonly children: ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}
