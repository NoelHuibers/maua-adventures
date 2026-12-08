import { type ReactNode, useId } from "react";
import type { MediaName } from "#/content/types.ts";
import { Breadcrumbs, type Crumb } from "./breadcrumbs.tsx";
import { container } from "./layout.ts";
import { Picture } from "./picture.tsx";
import { Pindo } from "./pindo.tsx";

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
    <header className="page-header relative pb-8 sm:pb-12">
      <div className={`${container} flex flex-col gap-6 pt-4 sm:pt-6`}>
        {trail === undefined ? null : <Breadcrumbs current={title} trail={trail} />}
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
          <div className="flex flex-col gap-4">
            <h1 className="heading text-[clamp(2rem,1.4rem+2.6vw,3.6rem)]">{title}</h1>
            {lead === undefined || lead === "" ? null : (
              <p className="max-w-[60ch] text-lg text-pretty opacity-85">{lead}</p>
            )}
            {children}
          </div>
          {image === undefined ? null : (
            <div className="print">
              <Picture
                className="aspect-[4/3] w-full rounded-[calc(var(--radius)-1px)]"
                name={image}
                priority={true}
                sizes="(min-width: 1152px) 552px, (min-width: 1024px) 48vw, calc(100vw - 2rem)"
              />
            </div>
          )}
        </div>
      </div>
      <Pindo edge="bottom" />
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
    <section
      aria-labelledby={id}
      className={`${container} render-near-view flex flex-col gap-5 py-8 sm:py-10`}
    >
      <h2 className="heading text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)]" id={id}>
        {title}
      </h2>
      {children}
    </section>
  );
}
