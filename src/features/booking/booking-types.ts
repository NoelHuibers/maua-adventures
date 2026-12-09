import type { PriceTier } from "#/content/types.ts";

/** A trip the visitor can pick on the sheet, with its prices when Maua publishes them. */
export type BookingOption = {
  readonly id: string;
  readonly label: string;
  /** The trip as the message to Maua names it, where that differs from the label. */
  readonly trip?: string;
  readonly tiers: readonly PriceTier[] | null;
};

export type BookingPreset = { readonly option?: string; readonly date?: string };

/** Opens the sheet from elsewhere on the page, e.g. a departure row. */
export type BookingHandle = { readonly open: (preset?: BookingPreset) => void };

/** What the visitor has filled in so far. */
export type BookingState = {
  option: string;
  date: string;
  group: number;
  name: string;
  note: string;
};

/** A request to open the sheet; `count` tells two requests with the same preset apart. */
export type BookingRequest = { readonly preset: BookingPreset; readonly count: number };
