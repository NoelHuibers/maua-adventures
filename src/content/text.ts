/**
 * The shapes of the words in `src/content/locales/<locale>/`. Facts (numbers, slugs, prices)
 * live in the TypeScript next to this file; the JSON files hold only what a translator changes.
 *
 * Long texts are plain paragraphs separated by a blank line. A paragraph whose lines all start
 * with "- " is a list, and `[label](https://…)` is a link (see `src/components/prose.tsx`).
 */

/** The Kilimanjaro overview and what every climb shares. */
export type KilimanjaroText = {
  readonly intro: string;
  readonly arrival: string;
  readonly hotelNote: string;
  readonly departure: string;
  readonly inclusions: readonly string[];
  readonly exclusions: readonly string[];
  readonly tipping: string;
  readonly tippingUrl: string;
  readonly routes: Readonly<
    Record<
      string,
      { readonly approach: string; readonly difficulty: string; readonly success: string }
    >
  >;
};

/** One climb: day texts by day number; a day without text shows only its facts. */
export type ClimbText = {
  readonly summary: string;
  readonly overview: string;
  readonly days: Readonly<Record<string, string>>;
};

export type TourDayText = { readonly title: string; readonly text: string; readonly stay?: string };

/** A trek, safari or day trip. */
export type TourText = {
  readonly title: string;
  readonly summary: string;
  readonly overview: string;
  readonly days?: Readonly<Record<string, TourDayText>>;
  readonly activities?: readonly string[];
  readonly inclusions?: readonly string[];
  readonly exclusions?: readonly string[];
};

export type TitledText = { readonly title: string; readonly text: string };

export type TreksText = {
  readonly intro: string;
  readonly meru: TitledText;
  readonly lengai: TitledText;
  readonly ngorongoro: TitledText;
};

export type SafarisText = {
  readonly intro: string;
  readonly categories: readonly { readonly name: string; readonly description: string }[];
  readonly vehicles: { readonly vehicle: string; readonly guides: string };
  readonly inclusions: readonly string[];
  readonly exclusions: readonly string[];
};

export type DayTripsText = {
  readonly intro: string;
  readonly inclusions: readonly string[];
  readonly exclusions: readonly string[];
};

export type ZanzibarText = {
  readonly title: string;
  readonly summary: string;
  readonly sections: readonly TitledText[];
  readonly inclusions: readonly string[];
  readonly exclusions: readonly string[];
  readonly partners: readonly {
    readonly name: string;
    readonly text: string;
    readonly url: string;
  }[];
};

export type FaqText = {
  readonly items: readonly {
    readonly category: string;
    readonly question: string;
    readonly answer: string;
  }[];
};

export type PackingText = {
  readonly intro: string;
  readonly categories: readonly {
    readonly title: string;
    readonly items: readonly {
      readonly name: string;
      readonly qty: number;
      readonly required: boolean;
    }[];
  }[];
};

export type PreparationTopic =
  | "when-to-climb"
  | "which-route"
  | "how-many-days"
  | "physical-training";

export type PreparationText = {
  readonly intro: string;
  readonly pages: Readonly<
    Record<
      PreparationTopic,
      { readonly title: string; readonly summary: string; readonly text: string }
    >
  >;
};

/** A page that is one long text: community support, travel documents. */
export type PageText = { readonly title: string; readonly summary: string; readonly text: string };

export type AboutText = PageText & {
  readonly team: readonly {
    readonly id: string;
    readonly name: string;
    readonly role: string;
    readonly bio: string;
  }[];
};

export type TermsText = {
  readonly title: string;
  readonly summary: string;
  readonly sections: readonly TitledText[];
};

/** What search results and link previews show for a page: its title and a short description. */
export type PageMeta = { readonly title: string; readonly description: string };

/** The title and description of every page, by its path in the base locale (`/kilimanjaro`). */
export type SeoText = Readonly<Record<string, PageMeta>>;
