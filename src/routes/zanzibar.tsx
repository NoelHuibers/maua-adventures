import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { PageHeader, PageSection } from "#/components/page-header.tsx";
import { Picture } from "#/components/picture.tsx";
import { Prose } from "#/components/prose.tsx";
import { loadZanzibar } from "#/content/load.ts";
import type { MediaName } from "#/content/types.ts";
import { BookingCta } from "#/features/booking/booking-cta.tsx";
import { BookingSheet } from "#/features/booking/booking-sheet.tsx";
import type { BookingHandle } from "#/features/booking/booking-types.ts";
import { IncludeLists } from "#/features/trips/include-lists.tsx";
import { bookSearch, pageHead } from "#/lib/page-head.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/zanzibar")({
  validateSearch: bookSearch,
  loader: () => loadZanzibar(getLocale()),
  head: ({ loaderData }) =>
    loaderData === undefined ? {} : pageHead(loaderData.title, loaderData.summary),
  component: ZanzibarPage,
});

/** Partner photos by partner name (names are not translated). */
const partnerImages: Readonly<Record<string, MediaName>> = {
  "Deluxe Zanzibar": "deluxe-apartment",
  BKite: "kitesurfer",
};

/** Zanzibar after the mountain or safari: places and things to do, partners, and booking. */
function ZanzibarPage() {
  const text = Route.useLoaderData();
  const { book } = Route.useSearch();
  const sheet = useRef<BookingHandle>(null);
  return (
    <>
      <PageHeader image="zanzibar-beach" lead={text.summary} title={text.title}>
        <div>
          <BookingSheet
            openOnLoad={book === 1}
            options={[{ id: "zanzibar", label: text.title, tiers: null }]}
            ref={sheet}
          />
        </div>
      </PageHeader>
      <PageSection title={m.zanzibar_places()}>
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {text.sections.map((section) => (
            <section className="flex flex-col gap-2" key={section.title}>
              <h3 className="text-lg font-semibold">{section.title}</h3>
              <Prose text={section.text} />
            </section>
          ))}
        </div>
      </PageSection>
      <PageSection title={m.included_section()}>
        <IncludeLists exclusions={text.exclusions} inclusions={text.inclusions} />
      </PageSection>
      <PageSection title={m.zanzibar_partners()}>
        <ul className="grid gap-4 md:grid-cols-2">
          {text.partners.map((partner) => {
            const image = partnerImages[partner.name];
            return (
              <li
                className="bg-card flex flex-col overflow-hidden rounded-lg border"
                key={partner.name}
              >
                {image === undefined ? null : (
                  <Picture
                    className="aspect-[3/2] w-full"
                    name={image}
                    sizes="(min-width: 768px) 540px, calc(100vw - 2rem)"
                  />
                )}
                <div className="flex flex-col gap-2 p-4">
                  <h3 className="text-lg font-semibold">{partner.name}</h3>
                  <p className="text-muted-foreground text-sm">{partner.text}</p>
                  <a
                    className="text-primary inline-flex min-h-11 items-center font-medium underline underline-offset-4"
                    href={partner.url}
                    rel="noopener"
                  >
                    {m.partner_visit({ name: partner.name })}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </PageSection>
      <BookingCta onBook={() => sheet.current?.open()} />
    </>
  );
}
