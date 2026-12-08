import { CalendarBlankIcon } from "@phosphor-icons/react/dist/ssr/CalendarBlank";
import { type Ref, useEffect, useImperativeHandle, useState } from "react";
import { Button } from "#/components/ui/button.tsx";
import { m } from "#/paraglide/messages.js";
import type {
  BookingHandle,
  BookingOption,
  BookingPreset,
  BookingRequest,
} from "./booking-types.ts";

type Props = {
  readonly options: readonly BookingOption[];
  /** Open on load: the page was opened with `?book=1`. */
  readonly openOnLoad?: boolean;
  readonly ref?: Ref<BookingHandle>;
  /** Hide the page's own button when another button opens the sheet. */
  readonly hideButton?: boolean;
};

const loadDialog = () => import("./booking-dialog.tsx");

/**
 * The booking sheet: a button that opens the booking dialog (`booking-dialog.tsx`). The
 * dialog's code loads when the visitor points at the button or first asks for the sheet, so
 * pages do not carry it on their first load.
 */
export function BookingSheet({ options, openOnLoad = false, ref, hideButton = false }: Props) {
  const [request, setRequest] = useState<BookingRequest>();
  const [dialog, setDialog] = useState<Awaited<ReturnType<typeof loadDialog>>>();
  const show = (preset: BookingPreset = {}) => {
    setRequest((last) => ({ preset, count: (last?.count ?? 0) + 1 }));
  };
  useImperativeHandle(ref, () => ({ open: show }));

  // `?book=1` opens the sheet once the page has hydrated.
  useEffect(() => {
    if (openOnLoad) {
      setRequest({ preset: {}, count: 1 });
    }
  }, [openOnLoad]);

  const wanted = request !== undefined;
  useEffect(() => {
    if (!wanted) {
      return;
    }
    let current = true;
    loadDialog()
      .then((module) => current && setDialog(module))
      .catch(() => undefined);
    return () => {
      current = false;
    };
  }, [wanted]);

  const prefetch = () => {
    void loadDialog();
  };

  return (
    <>
      {hideButton ? null : (
        <Button
          className="h-12 px-5 text-base font-semibold"
          onClick={() => show()}
          onFocus={prefetch}
          onPointerEnter={prefetch}
        >
          <CalendarBlankIcon aria-hidden="true" className="size-5" weight="bold" />
          {m.booking_open()}
        </Button>
      )}
      {dialog === undefined || request === undefined ? null : (
        <dialog.BookingDialog options={options} request={request} />
      )}
    </>
  );
}
