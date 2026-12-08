import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { type ReactNode, useId } from "react";
import { SiteFooter } from "#/components/site-footer.tsx";
import { SiteHeader } from "#/components/site-header.tsx";
import { textDirection } from "#/lib/locales.ts";
import { scriptFontStylesheet } from "#/lib/script-fonts.ts";
import { m } from "#/paraglide/messages.js";
import { getLocale } from "#/paraglide/runtime.js";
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
    ],
    links: [
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/brand/favicon-32.png" },
      { rel: "apple-touch-icon", href: "/brand/apple-touch-icon.png" },
      ...scriptFontLinks(),
    ],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
});

function RootDocument({ children }: { readonly children: ReactNode }) {
  const locale = getLocale();
  return (
    <html dir={textDirection(locale)} lang={locale}>
      <head>
        <HeadContent />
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
  );
}
