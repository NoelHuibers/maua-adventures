import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "#/components/ui/dialog.tsx";
import { formatDate, formatUsd } from "#/lib/format.ts";
import { company } from "#/lib/site.ts";
import { cn } from "#/lib/utils.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { BookingFields } from "./booking-fields.tsx";
import { bookingLabels } from "./booking-labels.ts";
import type { BookingOption, BookingRequest, BookingState } from "./booking-types.ts";
import { bookingMessage, mailtoUrl, priceForGroup, whatsappUrl } from "./message.ts";

type Props = {
  readonly options: readonly BookingOption[];
  /** The latest request to open the sheet; each new one opens it with its preset. */
  readonly request: BookingRequest;
};

/** The page the sheet is on, without `?book=1`, for the message. */
function currentPage(): string {
  const url = new URL(globalThis.location.href);
  url.searchParams.delete("book");
  return url.href;
}

const actionClass =
  "inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg px-4 font-semibold focus-visible:focus-ring";

/** The `Dialog` as a bottom sheet on phones and a centred dialog from `sm`. */
const sheetClass =
  "top-auto bottom-0 left-0 max-h-[92dvh] max-w-none translate-x-0 translate-y-0 gap-5 overflow-y-auto rounded-none rounded-t-xl border p-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-base sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-xl sm:p-6";

/**
 * The booking sheet's dialog: the visitor picks a trip, a start date and a group size, sees the
 * price for that group and sends the request through WhatsApp or e-mail, with the message typed
 * in. Nothing goes through our server. A Base UI dialog, a bottom sheet on phones.
 */
export function BookingDialog({ options, request }: Props) {
  const locale = getLocale();
  const [open, setOpen] = useState(false);
  const [pageUrl, setPageUrl] = useState("");
  const [state, setState] = useState<BookingState>({
    option: options[0]?.id ?? "",
    date: "",
    group: 2,
    name: "",
    note: "",
  });
  // Each request opens the sheet: adjusted while rendering, as React advises over an effect.
  const [shown, setShown] = useState<BookingRequest>();
  if (request !== shown) {
    const { preset } = request;
    setShown(request);
    setState((s) => ({ ...s, option: preset.option ?? s.option, date: preset.date ?? s.date }));
    setPageUrl(currentPage());
    setOpen(true);
  }
  const option = options.find((o) => o.id === state.option) ?? options[0];
  const tiers = option?.tiers ?? null;
  const usd = tiers === null ? undefined : priceForGroup(tiers, state.group);
  const price = usd === undefined ? "" : formatUsd(locale, usd);
  const labels = bookingLabels();
  const trip = option?.trip ?? option?.label ?? "";
  const message = bookingMessage(
    {
      trip,
      date: state.date === "" ? "" : formatDate(locale, state.date),
      groupSize: state.group,
      price,
      name: state.name,
      message: state.note,
      pageUrl,
    },
    labels,
  );

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogContent className={sheetClass} closeLabel={m.close()}>
        <DialogHeader className="pe-10">
          <DialogTitle className="text-xl font-semibold">{m.booking_title()}</DialogTitle>
          <DialogDescription>{m.booking_intro()}</DialogDescription>
        </DialogHeader>
        <BookingFields options={options} setState={setState} state={state} />
        <p aria-live="polite" className="bg-muted rounded-lg px-3 py-2 text-sm font-medium">
          {price === ""
            ? m.booking_price_unknown()
            : m.booking_price({ price, group: String(state.group) })}
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <a
            className={cn("bg-primary text-primary-foreground", actionClass)}
            href={whatsappUrl(company.whatsapp, message)}
            rel="noopener"
            target="_blank"
          >
            {m.booking_whatsapp()}
          </a>
          <a
            className={cn("bg-secondary text-secondary-foreground border", actionClass)}
            href={mailtoUrl(company.email, labels.subject(trip), message)}
          >
            {m.booking_email()}
          </a>
        </div>
        <p className="text-muted-foreground text-xs">{m.booking_privacy()}</p>
      </DialogContent>
    </Dialog>
  );
}
