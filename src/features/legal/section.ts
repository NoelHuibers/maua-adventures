/** A paragraph, or a list when it is an array of items. */
export type Block = string | readonly string[];

/** A legal text is a list of sections, each a heading over paragraphs and lists. */
export type Section = {
  readonly heading: string;
  readonly blocks: readonly Block[];
};

/** A legal text in both languages it exists in. German is binding. */
export type LegalText = {
  readonly de: readonly Section[];
  readonly en: readonly Section[];
};

const emailAddress = /(?<email>[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/u;

/** Splits text into plain runs and email addresses, which the page shows as mailto links. */
export function textParts(
  text: string,
): readonly { readonly kind: "text" | "email"; readonly value: string }[] {
  return text
    .split(emailAddress)
    .filter((part) => part !== "")
    .map((value) => ({ kind: value.includes("@") ? "email" : "text", value }));
}
