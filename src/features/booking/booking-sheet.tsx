import { CalendarBlankIcon } from "@phosphor-icons/react/dist/ssr/CalendarBlank";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { type Ref, useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import { formatDate, formatUsd } from "#/lib/format.ts";
import { company } from "#/lib/site.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { BookingFields } from "./booking-fields.tsx";
import { bookingLabels } from "./booking-labels.ts";
import type { BookingHandle, BookingOption, BookingPreset, BookingState } from "./booking-types.ts";
import { bookingMessage, mailtoUrl, priceForGroup, whatsappUrl } from "./message.ts";

type Props = {
  readonly options: readonly BookingOption[];
  /** Open on load: the page was opened with `?book=1`. */
  readonly openOnLoad?: boolean;
  readonly ref?: Ref<BookingHandle>;
  /** Hide the page's own button when another button opens the sheet. */
  readonly hideButton?: boolean;
};

/** The page the sheet is on, without `?book=1`, for the message. */
function currentPage(): string {
  const url = new URL(globalThis.location.href);
  url.searchParams.delete("book");
  return url.href;
}

const actionClass =
  "inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg px-4 font-semibold";

/**
 * The booking sheet: the visitor picks a trip, a start date and a group size, sees the price
 * for that group and sends the request through WhatsApp or e-mail, with the message typed in.
 * Nothing goes through our server. It is a modal dialog, a bottom sheet on phones.
 */
export function BookingSheet({ options, openOnLoad = false, ref, hideButton = false }: Props) {
  const locale = getLocale();
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [pageUrl, setPageUrl] = useState("");
  const [state, setState] = useState<BookingState>({
    option: options[0]?.id ?? "",
    date: "",
    group: 2,
    name: "",
    note: "",
  });

  const open = (preset: BookingPreset = {}) => {
    setState((s) => ({ ...s, option: preset.option ?? s.option, date: preset.date ?? s.date }));
    setPageUrl(currentPage());
    dialog.current?.showModal();
  };
  useImperativeHandle(ref, () => ({ open }));

  // `?book=1` opens the sheet once the page has hydrated.
  useEffect(() => {
    if (openOnLoad) {
      setPageUrl(currentPage());
      dialog.current?.showModal();
    }
  }, [openOnLoad]);

  const option = options.find((o) => o.id === state.option) ?? options[0];
  const usd =
    option?.tiers === null || option === undefined
      ? undefined
      : priceForGroup(option.tiers, state.group);
  const price = usd === undefined ? "" : formatUsd(locale, usd);
  const labels = bookingLabels();
  const message = bookingMessage(
    {
      trip: option?.label ?? "",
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
    <>
      {hideButton ? null : (
        <button
          className="bg-primary text-primary-foreground inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 font-semibold hover:opacity-90"
          onClick={() => open()}
          type="button"
        >
          <CalendarBlankIcon aria-hidden="true" className="size-5" weight="bold" />
          {m.booking_open()}
        </button>
      )}
      <dialog
        aria-labelledby={titleId}
        className="bg-card text-foreground backdrop:bg-foreground/40 m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-xl border p-0 shadow-2xl sm:m-auto sm:max-w-lg sm:rounded-xl"
        ref={dialog}
      >
        <div className="flex flex-col gap-5 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="text-xl font-semibold" id={titleId}>
                {m.booking_title()}
              </h2>
              <p className="text-muted-foreground text-sm">{m.booking_intro()}</p>
            </div>
            <button
              aria-label={m.booking_close()}
              className="hover:bg-secondary grid size-11 shrink-0 place-items-center rounded-lg"
              onClick={() => dialog.current?.close()}
              type="button"
            >
              <XIcon aria-hidden="true" className="size-5" weight="bold" />
            </button>
          </div>
          <BookingFields options={options} setState={setState} state={state} />
          <p aria-live="polite" className="bg-muted rounded-lg px-3 py-2 text-sm font-medium">
            {price === ""
              ? m.booking_price_unknown()
              : m.booking_price({ price, group: String(state.group) })}
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <a
              className={`bg-primary text-primary-foreground ${actionClass}`}
              href={whatsappUrl(company.whatsapp, message)}
              rel="noopener"
              target="_blank"
            >
              {m.booking_whatsapp()}
            </a>
            <a
              className={`bg-secondary text-secondary-foreground border ${actionClass}`}
              href={mailtoUrl(company.email, labels.subject(option?.label ?? ""), message)}
            >
              {m.booking_email()}
            </a>
          </div>
          <p className="text-muted-foreground text-xs">{m.booking_privacy()}</p>
        </div>
      </dialog>
    </>
  );
}
