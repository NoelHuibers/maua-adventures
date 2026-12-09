/** `?book=1` opens the booking sheet of a page. */
export function bookSearch(search: Record<string, unknown>): { book?: 1 } {
  return search["book"] === 1 || search["book"] === "1" ? { book: 1 } : {};
}
