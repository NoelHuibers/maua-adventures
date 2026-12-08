import { cn } from "#/lib/utils.ts";

/** `[label](https://…)` and bare e-mail addresses inside a line. */
const inlinePattern =
  /\[(?<label>[^\]]+)\]\((?<url>https:\/\/[^)\s]+)\)|(?<email>[\w.+-]+@[\w-]+\.[\w.]+)/gu;

/** A blank line between blocks. */
const blockBreak = /\n{2,}/u;

const linkClass = "text-primary underline underline-offset-4 break-words";

function Inline({ text }: { readonly text: string }) {
  const parts: (string | { label: string; href: string })[] = [];
  let last = 0;
  for (const match of text.matchAll(inlinePattern)) {
    parts.push(text.slice(last, match.index));
    const [whole] = match;
    const { label, url, email } = match.groups ?? {};
    parts.push(
      email === undefined
        ? { label: label ?? whole, href: url ?? whole }
        : { label: email, href: `mailto:${email}` },
    );
    last = match.index + whole.length;
  }
  parts.push(text.slice(last));
  return parts.map((part, index) =>
    typeof part === "string" ? (
      part
    ) : (
      <a
        className={linkClass}
        href={part.href}
        key={index}
        rel={part.href.startsWith("https:") ? "noopener" : undefined}
      >
        {part.label}
      </a>
    ),
  );
}

/** A block of a text: a paragraph, or a list when every line starts with "- ". */
function Block({ block }: { readonly block: string }) {
  const lines = block.split("\n");
  if (lines.every((line) => line.startsWith("- "))) {
    return (
      <ul className="list-disc space-y-1 ps-5">
        {lines.map((line) => (
          <li key={line}>
            <Inline text={line.slice(2)} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      <Inline text={block} />
    </p>
  );
}

/**
 * A long text from the content files: paragraphs separated by a blank line, lists, and links
 * (see `src/content/text.ts`), at a comfortable reading width.
 */
export function Prose({ text, className }: { readonly text: string; readonly className?: string }) {
  const blocks = text.split(blockBreak).filter((block) => block.trim() !== "");
  return (
    <div
      className={cn(
        "text-muted-foreground flex max-w-[68ch] flex-col gap-4 leading-relaxed",
        className,
      )}
    >
      {blocks.map((block) => (
        <Block block={block} key={block} />
      ))}
    </div>
  );
}
