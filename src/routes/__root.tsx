import { DirectionProvider } from "@base-ui/react/direction-provider";
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { type ReactNode, useId } from "react";
import { SiteFooter } from "#/components/site-footer.tsx";
import { SiteHeader } from "#/components/site-header.tsx";
import { LanguageSuggestionSlot } from "#/features/language-suggestion/suggestion-slot.tsx";
import { textDirection } from "#/lib/locales.ts";
import { scriptFontStylesheet } from "#/lib/script-fonts.ts";
import { themeBootScript } from "#/lib/theme.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
import { themeColors } from "#/styles/theme-colors.ts";
import "#/styles.css";

/** The script font stylesheet of the page's language, for the scripts Inter lacks. */
function scriptFontLinks() {
  const href = scriptFontStylesheet(getLocale());
  return href === undefined ? [] : [{ rel: "stylesheet", href }];
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "color-scheme", content: "light dark" },
    ],
    links: [
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/brand/favicon-32.png" },
      { rel: "apple-touch-icon", href: "/brand/apple-touch-icon.png" },
      ...scriptFontLinks(),
    ],
    // Sets data-theme before the first paint, so a dark page never flashes light.
    scripts: [{ children: themeBootScript }],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
});

function RootDocument({ children }: { readonly children: ReactNode }) {
  const locale = getLocale();
  return (
    // The head script sets data-theme before React hydrates.
    <html dir={textDirection(locale)} lang={locale} suppressHydrationWarning={true}>
      <head>
        <HeadContent />
        {/* Written here because head() keeps only one meta per name. */}
        {Object.entries(themeColors).map(([scheme, color]) => (
          <meta
            content={color}
            key={scheme}
            media={`(prefers-color-scheme: ${scheme})`}
            name="theme-color"
          />
        ))}
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootLayout() {
  const mainId = useId();
  return (
    // Base UI places pop-ups by the text direction, e.g. `align="end"` on the left in Arabic.
    <DirectionProvider direction={textDirection(getLocale())}>
      <div className="flex min-h-dvh flex-col">
        <a
          className="focus:bg-card sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-lg focus:px-4 focus:py-2"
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
