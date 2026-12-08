import { m } from "#/paraglide/messages.js";

/** The title and description of a page, with the site name after the title. */
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} · ${m.site_name()}` },
      ...(description === "" ? [] : [{ name: "description", content: description }]),
    ],
  };
}

/** `?book=1` opens the booking sheet of a page. */
export function bookSearch(search: Record<string, unknown>): { book?: 1 } {
  return search["book"] === 1 || search["book"] === "1" ? { book: 1 } : {};
}
