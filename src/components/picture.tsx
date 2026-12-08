import { media } from "#/content/media.ts";
import manifest from "#/content/media-manifest.json" with { type: "json" };
import type { MediaName } from "#/content/types.ts";
import { cn } from "#/lib/utils.ts";

type Props = {
  readonly name: MediaName;
  /** The `sizes` attribute: how wide the image is shown at each viewport width. */
  readonly sizes: string;
  /** Only for the page's largest image above the fold (its LCP element): loads it first. */
  readonly priority?: boolean;
  readonly className?: string;
  /** Empty for a decorative image next to text that says the same. */
  readonly alt?: string;
};

function srcSet(name: string, widths: readonly number[], format: "avif" | "webp"): string {
  return widths.map((w) => `/media/${name}-${w}.${format} ${w}w`).join(", ");
}

/**
 * A photo from `src/content/media.ts` in AVIF with a WebP fallback, at the widths
 * `pnpm images` made. It keeps its aspect ratio before it loads and shows a blurred
 * placeholder meanwhile. Images load lazily unless they are the page's `priority` image.
 */
export function Picture({ name, sizes, priority = false, className, alt }: Props) {
  const { width, height, widths, placeholder } = manifest[name];
  const largest = widths.at(-1) ?? width;
  return (
    <picture>
      <source sizes={sizes} srcSet={srcSet(name, widths, "avif")} type="image/avif" />
      <source sizes={sizes} srcSet={srcSet(name, widths, "webp")} type="image/webp" />
      <img
        alt={alt ?? media[name].alt}
        className={cn("bg-muted bg-cover bg-center object-cover", className)}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        height={height}
        loading={priority ? "eager" : "lazy"}
        src={`/media/${name}-${largest}.webp`}
        // biome-ignore lint/style/noInlineStyles: the blurred placeholder is per image data
        style={{ backgroundImage: `url("${placeholder}")` }}
        width={width}
      />
    </picture>
  );
}
