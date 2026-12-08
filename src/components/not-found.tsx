import { documentTitle } from "#/lib/seo.ts";
import { m } from "#/paraglide/messages.js";
import { localizeHref } from "#/paraglide/runtime.js";

/**
 * The page for an address no route knows. React moves the title and the `noindex` into the head,
 * so search engines drop the address.
 */
export function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-start gap-4 px-4 py-16">
      <title>{documentTitle(m.not_found_title())}</title>
      <meta content="noindex" name="robots" />
      <h1 className="text-3xl font-semibold">{m.not_found_title()}</h1>
      <p className="text-muted-foreground">{m.not_found_body()}</p>
      <a className="hover:text-primary underline underline-offset-4" href={localizeHref("/")}>
        {m.not_found_home()}
      </a>
    </section>
  );
}
