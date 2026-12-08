import { createFileRoute } from "@tanstack/react-router";
import { impressum } from "#/features/legal/impressum.ts";
import { LegalPage } from "#/features/legal/legal-page.tsx";
import { m } from "#/paraglide/messages.js";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: `${m.legal_imprint()} · ${m.site_name()}` },
      { name: "description", content: m.legal_imprint() },
    ],
  }),
  component: () => <LegalPage text={impressum} title={m.legal_imprint()} />,
});
