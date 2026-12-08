import { createFileRoute } from "@tanstack/react-router";
import { loadAbout, loadKilimanjaro } from "#/content/load.ts";
import { HomePage } from "#/features/home/home-page.tsx";
import { pageSeo } from "#/lib/seo.ts";
import { getLocale } from "#/paraglide/runtime.js";

export const Route = createFileRoute("/")({
  loader: async () => {
    const locale = getLocale();
    const [kilimanjaro, about] = await Promise.all([loadKilimanjaro(locale), loadAbout(locale)]);
    return { kilimanjaro, about };
  },
  head: () => pageSeo("/"),
  component: Home,
});

function Home() {
  return <HomePage text={Route.useLoaderData()} />;
}
