import type { Locale } from "#/paraglide/runtime.js";
import type {
  AboutText,
  ClimbText,
  DayTripsText,
  FaqText,
  KilimanjaroText,
  PackingText,
  PageText,
  PreparationText,
  SafarisText,
  SeoText,
  TermsText,
  TourText,
  TreksText,
  ZanzibarText,
} from "./text.ts";

type Loaders<T> = Readonly<Record<string, () => Promise<T>>>;

/**
 * Each glob below turns every locale's file into its own chunk, so a page loads only the words
 * of its language. A locale without the file falls back to the English one as a whole; the
 * content test makes sure a translated file is complete.
 */
function pick<T>(loaders: Loaders<T>, locale: Locale, name: string): Promise<T> {
  const load = loaders[`./locales/${locale}/${name}.json`] ?? loaders[`./locales/en/${name}.json`];
  if (load === undefined) {
    throw new Error(`No content file ${name}.json`);
  }
  return load();
}

const pages = {
  kilimanjaro: import.meta.glob<KilimanjaroText>("./locales/*/kilimanjaro.json", {
    import: "default",
  }),
  treks: import.meta.glob<TreksText>("./locales/*/treks.json", { import: "default" }),
  safaris: import.meta.glob<SafarisText>("./locales/*/safaris.json", { import: "default" }),
  dayTrips: import.meta.glob<DayTripsText>("./locales/*/day-trips.json", { import: "default" }),
  zanzibar: import.meta.glob<ZanzibarText>("./locales/*/zanzibar.json", { import: "default" }),
  faq: import.meta.glob<FaqText>("./locales/*/faq.json", { import: "default" }),
  packing: import.meta.glob<PackingText>("./locales/*/packing-list.json", { import: "default" }),
  preparation: import.meta.glob<PreparationText>("./locales/*/preparation.json", {
    import: "default",
  }),
  about: import.meta.glob<AboutText>("./locales/*/about.json", { import: "default" }),
  community: import.meta.glob<PageText>("./locales/*/community.json", { import: "default" }),
  travelDocuments: import.meta.glob<PageText>("./locales/*/travel-documents.json", {
    import: "default",
  }),
  terms: import.meta.glob<TermsText>("./locales/*/terms.json", { import: "default" }),
  seo: import.meta.glob<SeoText>("./locales/*/seo.json", { import: "default" }),
};

const climbFiles = import.meta.glob<ClimbText>("./locales/*/kilimanjaro/*.json", {
  import: "default",
});
const tourFiles = {
  treks: import.meta.glob<TourText>("./locales/*/treks/*.json", { import: "default" }),
  safaris: import.meta.glob<TourText>("./locales/*/safaris/*.json", { import: "default" }),
  "day-trips": import.meta.glob<TourText>("./locales/*/day-trips/*.json", { import: "default" }),
};

export const loadKilimanjaro = (locale: Locale) => pick(pages.kilimanjaro, locale, "kilimanjaro");
export const loadTreks = (locale: Locale) => pick(pages.treks, locale, "treks");
export const loadSafaris = (locale: Locale) => pick(pages.safaris, locale, "safaris");
export const loadDayTrips = (locale: Locale) => pick(pages.dayTrips, locale, "day-trips");
export const loadZanzibar = (locale: Locale) => pick(pages.zanzibar, locale, "zanzibar");
export const loadFaq = (locale: Locale) => pick(pages.faq, locale, "faq");
export const loadPacking = (locale: Locale) => pick(pages.packing, locale, "packing-list");
export const loadPreparation = (locale: Locale) => pick(pages.preparation, locale, "preparation");
export const loadAbout = (locale: Locale) => pick(pages.about, locale, "about");
export const loadCommunity = (locale: Locale) => pick(pages.community, locale, "community");
export const loadTerms = (locale: Locale) => pick(pages.terms, locale, "terms");
export const loadSeo = (locale: Locale) => pick(pages.seo, locale, "seo");
export const loadTravelDocuments = (locale: Locale) =>
  pick(pages.travelDocuments, locale, "travel-documents");

/** The words of the climb at `/kilimanjaro/<slug>`. */
export const loadClimb = (locale: Locale, slug: string) =>
  pick(climbFiles, locale, `kilimanjaro/${slug}`);

/** The words of a trek, safari or day trip at `/<section>/<slug>`. */
export const loadTour = (locale: Locale, section: keyof typeof tourFiles, slug: string) =>
  pick(tourFiles[section], locale, `${section}/${slug}`);
