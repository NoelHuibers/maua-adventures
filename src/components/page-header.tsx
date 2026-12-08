import { type ReactNode, useId } from "react";
import type { MediaName } from "#/content/types.ts";
import { Breadcrumbs, type Crumb } from "./breadcrumbs.tsx";
import { container } from "./layout.ts";
import { Picture } from "./picture.tsx";

type Props = {
  readonly title: string;
  readonly lead?: string;
  /** Parents of the page; omitted on top-level pages, which get no breadcrumbs. */
  readonly trail?: readonly Crumb[];
  readonly image?: MediaName;
  /** Facts or actions under the lead, such as key numbers and the booking button. */
  readonly children?: ReactNode;
};

/**
 * The top of a page: breadcrumbs, the title, a lead and, if given, the page's photo. The photo
 * is the page's largest image above the fold, so it loads first.
 */
export function PageHeader({ title, lead, trail, image, children }: Props) {
  return (
    <header className={`${container} flex flex-col gap-6 pt-4 pb-8 sm:pt-6 sm:pb-12`}>
      {trail === undefined ? null : <Breadcrumbs current={title} trail={trail} />}
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {lead === undefined || lead === "" ? null : (
            <p className="text-muted-foreground max-w-[60ch] text-lg text-pretty">{lead}</p>
          )}
          {children}
        </div>
        {image === undefined ? null : (
          <Picture
            className="aspect-[4/3] w-full rounded-lg"
            name={image}
            priority={true}
            sizes="(min-width: 1152px) 552px, (min-width: 1024px) 48vw, calc(100vw - 2rem)"
          />
        )}
      </div>
    </header>
  );
}

/** A titled block of a page. */
export function PageSection({
  title,
  children,
}: {
  readonly title: string;
  readonly children: ReactNode;
}) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={`${container} flex flex-col gap-5 py-8 sm:py-10`}>
      <h2 className="text-2xl font-semibold tracking-tight text-balance" id={id}>
        {title}
      </h2>
      {children}
    </section>
  );
}
