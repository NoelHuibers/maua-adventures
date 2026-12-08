import { DirectionProvider } from "@base-ui/react/direction-provider";
import { createRootRoute, HeadContent, Outlet, ScriptOnce, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteFooter } from "#/components/site-footer.tsx";
import { SiteHeader } from "#/components/site-header.tsx";
import { LanguageSuggestionSlot } from "#/features/language-suggestion/suggestion-slot.tsx";
import { mergesScript } from "#/lib/class-merge.ts";
import { type Design, designStateOf, useDesign } from "#/lib/design.ts";
import { designFonts } from "#/lib/design-fonts.ts";
import { intlWarmUpScript } from "#/lib/format.ts";
import { textDirection } from "#/lib/locales.ts";
import { catalogScript } from "#/lib/message-catalog.ts";
import { pindoMasks } from "#/lib/pindo-masks.ts";
import { scriptFontFile, scriptFontStylesheet } from "#/lib/script-fonts.ts";
import { themeBootScript } from "#/lib/theme.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { themeColors } from "#/styles/theme-colors.ts";
import "#/styles.css";

/** The script font stylesheet of the page's language, for the scripts the Latin fonts lack. */
function scriptFontLinks() {
  const href = scriptFontStylesheet(getLocale());
  return href === undefined ? [] : [{ rel: "stylesheet", href }];
}

function fontPreload(href: string) {
  return {
    rel: "preload",
    as: "font",
    type: "font/woff2",
    href,
    crossOrigin: "anonymous" as const,
  };
}

/**
 * Preloads of the fonts every page's first text needs: the direction's Latin fonts, or on a page
 * in a script of its own the script font, which then sets all its text (Latin too), so the
 * Latin fonts are not fetched at all.
 */
function fontPreloads(design: Design) {
  const locale = getLocale();
  if (scriptFontStylesheet(locale) === undefined) {
    return designFonts[design].map(fontPreload);
  }
  const file = scriptFontFile(locale);
  return file === undefined ? [] : [fontPreload(file)];
}

/**
 * Preloads of the Kanga border's masks, so they arrive with the stylesheet and the border is
 * there on the first paint. Masks are fetched in CORS mode, so the preloads are too.
 */
function maskPreloads(design: Design) {
  return design === "a"
    ? pindoMasks.map((href) => ({
        rel: "preload",
        as: "image",
        type: "image/svg+xml",
        href,
        crossOrigin: "anonymous" as const,
      }))
    : [];
}

/** The page's main content: the skip link's target, and what the first paint waits for. */
const mainId = "main";

export const Route = createRootRoute({
  beforeLoad: ({ location }) => designStateOf(location.publicHref),
  head: ({ match }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "color-scheme", content: "light dark" },
      // The design sites are previews of the same pages; only the unprefixed pages are indexed.
      ...(match.context.prefix === undefined ? [] : [{ name: "robots", content: "noindex" }]),
    ],
    links: [
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/brand/favicon-32.png" },
      { rel: "apple-touch-icon", href: "/brand/apple-touch-icon.png" },
      ...fontPreloads(match.context.design),
      ...maskPreloads(match.context.design),
      // No paint before the main content is parsed. A first frame of the header alone would
      // leave the page's whole styling and layout to a second frame, a long task after it.
      { rel: "expect", href: `#${mainId}`, blocking: "render" },
      ...scriptFontLinks(),
    ],
    // Set data-theme before the first paint, so a dark page never flashes light.
    scripts: [{ children: themeBootScript }, { children: intlWarmUpScript }],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
});

function RootDocument({ children }: { readonly children: ReactNode }) {
  const locale = getLocale();
  const { design } = useDesign();
  return (
    // The head script sets data-theme before React hydrates.
    <html
      data-design={design}
      dir={textDirection(locale)}
      lang={locale}
      suppressHydrationWarning={true}
    >
      <head>
        <HeadContent />
        {/* Written here because head() keeps only one meta per name. */}
        {Object.entries(themeColors[design]).map(([scheme, color]) => (
          <meta
            content={color}
            key={scheme}
            media={`(prefers-color-scheme: ${scheme})`}
            name="theme-color"
          />
        ))}
        <ScriptOnce>{catalogScript(locale)}</ScriptOnce>
      </head>
      <body>
        {children}
        <ClassMerges />
        <Scripts />
      </body>
    </html>
  );
}

/**
 * The page's class merges (see lib/class-merge.ts). A component of its own, after the content:
 * it renders once the content has, so the merges are all made by then.
 */
function ClassMerges() {
  return <ScriptOnce>{mergesScript()}</ScriptOnce>;
}

function RootLayout() {
  return (
    // Base UI places pop-ups by the text direction, e.g. `align="end"` on the left in Arabic.
    <DirectionProvider direction={textDirection(getLocale())}>
      <div className="flex min-h-dvh flex-col">
        <a
          className="focus:bg-card focus:text-card-foreground sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-lg focus:px-4 focus:py-2"
          href={`#${mainId}`}
        >
          {m.skip_to_content()}
        </a>
        <SiteHeader />
        <main className="flex-1" id={mainId}>
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      <LanguageSuggestionSlot />
    </DirectionProvider>
  );
}
