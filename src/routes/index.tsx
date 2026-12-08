import { createFileRoute } from "@tanstack/react-router";
import { pageSeo } from "#/lib/seo.ts";
import { m } from "#/paraglide/messages.js";

export const Route = createFileRoute("/")({
  head: () => pageSeo("/"),
  component: Home,
});

function Home() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-16 sm:py-24">
      <h1 className="text-3xl font-semibold text-balance sm:text-5xl">{m.home_title()}</h1>
      <p className="text-muted-foreground text-lg text-pretty">{m.home_intro()}</p>
    </section>
  );
}
