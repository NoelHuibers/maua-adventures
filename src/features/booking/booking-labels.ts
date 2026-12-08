import { m } from "#/paraglide/messages.js";
import type { BookingLabels } from "./message.ts";

/** The message lines in the visitor's language, so Maua reads what the visitor wrote. */
export function bookingLabels(): BookingLabels {
  return {
    greeting: m.booking_message_greeting(),
    trip: (value) => m.booking_message_trip({ value }),
    date: (value) => m.booking_message_date({ value }),
    groupSize: (value) => m.booking_message_group({ value }),
    price: (value) => m.booking_message_price({ value }),
    name: (value) => m.booking_message_name({ value }),
    page: (value) => m.booking_message_page({ value }),
    subject: (value) => m.booking_message_subject({ value }),
  };
}
