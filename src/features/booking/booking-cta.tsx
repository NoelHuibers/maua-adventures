import { container } from "#/components/layout.ts";
import { company } from "#/lib/site.ts";
import { m } from "#/paraglide/messages.js";

/** The closing call to action of a bookable page; the button opens the page's booking sheet. */
export function BookingCta({ onBook }: { readonly onBook: () => void }) {
  return (
    <section className={`${container} py-10`}>
      <div className="bg-card flex flex-col gap-4 rounded-lg border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold tracking-tight">{m.cta_title()}</h2>
          <p className="text-muted-foreground">{m.cta_body({ email: company.email })}</p>
        </div>
        <button
          className="bg-primary text-primary-foreground inline-flex min-h-12 shrink-0 items-center justify-center rounded-lg px-5 font-semibold hover:opacity-90"
          onClick={onBook}
          type="button"
        >
          {m.booking_open()}
        </button>
      </div>
    </section>
  );
}
