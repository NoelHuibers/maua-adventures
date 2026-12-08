import { createFileRoute } from "@tanstack/react-router";
import { datenschutz } from "#/features/legal/datenschutz.ts";
import { LegalPage } from "#/features/legal/legal-page.tsx";
import { pageSeo } from "#/lib/seo.ts";
import { m } from "#/paraglide/messages.js";

export const Route = createFileRoute("/datenschutz")({
  head: () => pageSeo("/datenschutz"),
  component: () => <LegalPage text={datenschutz} title={m.legal_privacy()} />,
});
