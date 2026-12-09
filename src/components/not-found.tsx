import { designHref, useDesign } from "#/lib/design.ts";
import { documentTitle } from "#/lib/seo.ts";
import { m } from "#/paraglide/messages.js";

/**
 * The page for an address no route knows. React moves the title and the `noindex` into the head,
 * so search engines drop the address.
 */
export function NotFound() {
  const { prefix } = useDesign();
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-start gap-4 px-4 py-16">
      <title>{documentTitle(m.not_found_title())}</title>
      <meta content="noindex" name="robots" />
      <h1 className="text-3xl font-semibold">{m.not_found_title()}</h1>
      <p className="text-muted-foreground">{m.not_found_body()}</p>
      <a
        className="hover:text-primary focus-visible:focus-ring inline-flex min-h-11 items-center underline underline-offset-4"
        href={designHref("/", prefix)}
      >
        {m.not_found_home()}
      </a>
    </section>
  );
}
