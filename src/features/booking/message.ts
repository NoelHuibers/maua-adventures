import type { PriceTier } from "#/content/types.ts";

/** What the visitor filled in on the booking sheet. */
export type BookingRequest = {
  /** The trip, e.g. "Lemosho Route, 8 days" or "Маршрут Лемошо (Lemosho), 8 дней". */
  readonly trip: string;
  /** Preferred start date, already formatted for the visitor's language; empty when not given. */
  readonly date: string;
  readonly groupSize: number;
  /** The per-person price for that group, formatted; empty when unknown. */
  readonly price: string;
  readonly name: string;
  readonly message: string;
  /** The page the request was sent from. */
  readonly pageUrl: string;
};

/** The translated lines of a booking message; each label function fills in its value. */
export type BookingLabels = {
  readonly greeting: string;
  readonly trip: (value: string) => string;
  readonly date: (value: string) => string;
  readonly groupSize: (value: string) => string;
  readonly price: (value: string) => string;
  readonly name: (value: string) => string;
  readonly page: (value: string) => string;
  readonly subject: (value: string) => string;
};

/** The per-person price of a group of `size` people, if Maua publishes one. */
export function priceForGroup(tiers: readonly PriceTier[], size: number): number | undefined {
  const tier = tiers.find(({ min, max }) => size >= min && (max === null || size <= max));
  return tier?.usd ?? undefined;
}

/** The message text, one line per field the visitor filled in; lines end with "\n". */
export function bookingMessage(request: BookingRequest, labels: BookingLabels): string {
  const lines = [
    labels.greeting,
    "",
    labels.trip(request.trip),
    request.date === "" ? undefined : labels.date(request.date),
    labels.groupSize(String(request.groupSize)),
    request.price === "" ? undefined : labels.price(request.price),
    request.name.trim() === "" ? undefined : labels.name(request.name.trim()),
    ...(request.message.trim() === "" ? [] : ["", request.message.trim()]),
    "",
    labels.page(request.pageUrl),
  ];
  return lines.filter((line) => line !== undefined).join("\n");
}

/** No-break spaces ("8 days", "1 905 USD") as plain ones, as typed in a chat or an e-mail. */
function typed(text: string): string {
  return encodeURIComponent(text.replaceAll(/[\u00a0\u202f]/gu, " "));
}

/** A wa.me link that opens WhatsApp with the message typed in, for an international number. */
export function whatsappUrl(phone: string, text: string): string {
  return `https://wa.me/${phone.replaceAll(/\D/gu, "")}?text=${typed(text)}`;
}

/** A mailto link with subject and body; line ends become CRLF as RFC 6068 asks. */
export function mailtoUrl(email: string, subject: string, body: string): string {
  const crlf = body.replaceAll(/\r?\n/gu, "\r\n");
  return `mailto:${email}?subject=${typed(subject)}&body=${typed(crlf)}`;
}
