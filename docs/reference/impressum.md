<!-- Source: /home/huibers/repos/Hashiwokakero/src/pages/legal.rs (IMPRESSUM_DE, IMPRESSUM_EN), last changed in cb90ba77 (2026-11-25).
     Extra blocks: /home/huibers/repos/ai-simulation-harness/apps/web/messages/legal/{de,en}.json and src/site/site-config.ts (Entwirren, 2026-12-08). -->

# Impressum (reference)

Verbatim copy of the Impressum on hashi.rs, the text Noel uses on his sites. Everything below
the first rule is copied exactly; the notes above it are ours.

## Notes for Maua Adventures

- **Who is the provider is an open owner decision.** Hashi's Impressum names Noel Huibers as a
  private person (reached through the Dein-Impressum address service). The Maua site is the
  site of a Tanzanian tour operator. If Maua Adventures is the provider, the Impressum names the
  company (legal name, legal form, address in Moshi, managing director, registration / TIN) and
  Noel's block below does not apply as is. If Noel operates the site for Maua, his block stays.
  Do not publish either version until the owner decides.
- Hashi-specific, must change: `hashi@huibers.io` (Hashi's address), the contact form path
  `/kontakt` (Hashi has a feedback form there; the Maua site needs its own form or no line),
  and the rendering of `/kontakt` as `hashi.rs/kontakt`.
- Not Hashi-specific, keep: `Angaben gemäß § 5 DDG`, the c/o address block, the phone number
  in national (DE) and international (EN) form.
- Entwirren (ai-simulation-harness, also on Vercel) adds two blocks Hashi lacks; copy them if
  they apply (verbatim below): "Verantwortlich nach § 18 Abs. 2 MStV" (needed once the site has
  journalistic-editorial content, e.g. a blog or travel stories) and the consumer dispute
  statement (§ 36 VSBG). Do not add a link to the EU ODR platform: it was shut down in July 2025.
- How Hashi shows it: route `/impressum` in every language (`/de/impressum`, `/ja/impressum`),
  the page title is translated (`common.legal.imprint`), the body is always German first
  (`lang="de"`, binding) and then English under the heading "English version"
  (`common.legal.english`, translated), both on the same page. Email addresses in the text
  become `mailto:` links and paths (`/kontakt`) become links in the current language. Title in
  the tab: `Impressum · Hashi`. Kanji eyebrow `奥付 · okuzuke` (Hashi's style only).
- Entwirren's site facts for the same operator (src/site/site-config.ts):
  `name: "Noel Huibers"`, `careOf: "c/o Impressumservice Dein-Impressum"`,
  `street: "Stettiner Str. 41"`, `city: "35410 Hungen"`,
  `phone: { national: "0157 9234 1658", international: "+49 157 9234 1658" }`,
  `legalForm: null`, `register: null`, `vatId: null`,
  `contentResponsible: "Noel Huibers, c/o Impressumservice Dein-Impressum, Stettiner Str. 41, 35410 Hungen"`,
  `consumerDisputes: "declines"`. Its contact address is `entwirren@huibers.io`: Noel uses one
  `<project>@huibers.io` address per project, so Maua would get its own (decision).

---

## Deutsch (verbindlich)

### Angaben gemäß § 5 DDG

Noel Huibers

c/o Impressumservice Dein-Impressum

Stettiner Str. 41

35410 Hungen

Deutschland

### Kontakt

Telefon: 0157 9234 1658

E-Mail: hashi@huibers.io

Kontaktformular: /kontakt

## English

### Information according to § 5 DDG (German Digital Services Act)

Noel Huibers

c/o Impressumservice Dein-Impressum

Stettiner Str. 41

35410 Hungen

Germany

### Contact

Phone: +49 157 9234 1658

Email: hashi@huibers.io

Contact form: /kontakt

---

## Extra blocks from Entwirren (verbatim, `messages/legal/de.json` / `en.json`)

### Deutsch

- `impressum_responsible_title`: Verantwortlich für den Inhalt
- `impressum_responsible_label`: Verantwortlich nach § 18 Abs. 2 Medienstaatsvertrag (MStV)
- `impressum_disputes_title`: Verbraucherstreitbeilegung
- `impressum_disputes_declines`: Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen (§ 36 Verbraucherstreitbeilegungsgesetz).

### English

- `impressum_responsible_title`: Responsible for the content
- `impressum_responsible_label`: Responsible under § 18(2) of the German Interstate Media Treaty (MStV)
- `impressum_disputes_title`: Consumer dispute resolution
- `impressum_disputes_declines`: We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board (§ 36 of the German Consumer Dispute Resolution Act, VSBG).
