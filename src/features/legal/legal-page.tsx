import { legalUpdated } from "#/lib/site.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { type Block, type LegalText, type Section, textParts } from "./section.ts";

const linkClass = "text-primary underline underline-offset-4 break-all";

/** Text with email addresses as mailto links. */
function Text({ text }: { readonly text: string }) {
  return textParts(text).map((part, index) =>
    part.kind === "email" ? (
      <a className={linkClass} href={`mailto:${part.value}`} key={index}>
        {part.value}
      </a>
    ) : (
      part.value
    ),
  );
}

function SectionBlock({ block }: { readonly block: Block }) {
  if (typeof block === "string") {
    return (
      <p className="text-muted-foreground leading-relaxed">
        <Text text={block} />
      </p>
    );
  }
  return (
    <ul className="text-muted-foreground list-disc space-y-1 ps-5 leading-relaxed">
      {block.map((item) => (
        <li key={item}>
          <Text text={item} />
        </li>
      ))}
    </ul>
  );
}

function Sections({ sections }: { readonly sections: readonly Section[] }) {
  return sections.map(({ heading, blocks }) => (
    <section className="flex flex-col gap-1.5" key={heading}>
      <h2 className="text-lg font-semibold">{heading}</h2>
      {blocks.map((block) => (
        <SectionBlock block={block} key={typeof block === "string" ? block : block.join()} />
      ))}
    </section>
  ));
}

/** The month and year the legal texts were last changed, in the page's language. */
function updatedMonth(): string {
  return new Intl.DateTimeFormat(getLocale(), {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(legalUpdated));
}

/**
 * A legal page as on hashi.rs: a translated title, then the German text (binding) and the
 * English text below it. The texts exist only in these two languages, so every locale shows
 * both, each marked with its language and laid out left to right.
 */
export function LegalPage({ title, text }: { readonly title: string; readonly text: LegalText }) {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-14">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold text-balance">{title}</h1>
        <div className="text-muted-foreground text-sm">
          <p>{m.legal_updated({ date: updatedMonth() })}</p>
          <p>{m.legal_binding()}</p>
        </div>
      </header>
      <div className="flex flex-col gap-5" dir="ltr" lang="de">
        <Sections sections={text.de} />
      </div>
      <hr />
      <div className="flex flex-col gap-5" dir="ltr" lang="en">
        <p className="text-muted-foreground text-sm font-semibold tracking-wider uppercase">
          {m.legal_english_version()}
        </p>
        <Sections sections={text.en} />
      </div>
    </article>
  );
}
