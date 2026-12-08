import { createFileRoute } from "@tanstack/react-router";
import { datenschutz } from "#/features/legal/datenschutz.ts";
import { LegalPage } from "#/features/legal/legal-page.tsx";
import { m } from "#/paraglide/messages.js";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: `${m.legal_privacy()} · ${m.site_name()}` },
      { name: "description", content: m.legal_privacy() },
    ],
  }),
  component: () => <LegalPage text={datenschutz} title={m.legal_privacy()} />,
});
