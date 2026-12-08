import { createFileRoute } from "@tanstack/react-router";
import { impressum } from "#/features/legal/impressum.ts";
import { LegalPage } from "#/features/legal/legal-page.tsx";
import { pageSeo } from "#/lib/seo.ts";
import { m } from "#/paraglide/messages.js";

export const Route = createFileRoute("/impressum")({
  head: () => pageSeo("/impressum"),
  component: () => <LegalPage text={impressum} title={m.legal_imprint()} />,
});
