/**
 * Runs Lighthouse on the pages from issue #11, on mobile and desktop, and writes the scores
 * with every audit that held a page back to docs/lighthouse/<date>-<host>.md.
 *
 *   pnpm lighthouse                                   # http://127.0.0.1:3000 (pnpm start)
 *   pnpm lighthouse https://maua-adventures.vercel.app
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";
import {
  categories,
  type FormFactor,
  inSequence,
  lighthouse,
  lighthouseVersion,
  type Report,
} from "./lighthouse.ts";

const pages = [
  "/",
  "/de",
  "/ar",
  "/kilimanjaro",
  "/kilimanjaro/lemosho-8-days",
  "/kilimanjaro/faq",
  "/safaris",
  "/impressum",
] as const;
const formFactors = ["mobile", "desktop"] as const satisfies readonly FormFactor[];

type Result = { page: string; formFactor: FormFactor; scores: number[]; misses: string[] };

/** The audits that count towards a score and did not pass, with their measured value. */
function misses(report: Report): string[] {
  return categories.flatMap((category) =>
    (report.categories[category]?.auditRefs ?? []).flatMap(({ id, weight }) => {
      const audit = report.audits[id];
      if (weight === 0 || audit === undefined || audit.score === null || audit.score >= 1) {
        return [];
      }
      const value = audit.displayValue === undefined ? "" : ` (${audit.displayValue})`;
      return [`${category}: ${audit.title}${value}`];
    }),
  );
}

async function measureOne(base: string, page: string, formFactor: FormFactor): Promise<Result> {
  console.log(`${formFactor} ${page}`);
  const report = await lighthouse(new URL(page, base).href, formFactor);
  const scores = categories.map((name) => Math.round((report.categories[name]?.score ?? 0) * 100));
  return { page, formFactor, scores, misses: misses(report) };
}

function measure(base: string): Promise<Result[]> {
  const jobs = formFactors.flatMap((formFactor) => pages.map((page) => ({ page, formFactor })));
  return inSequence(jobs, ({ page, formFactor }) => measureOne(base, page, formFactor));
}

function markdown(base: string, date: string, results: readonly Result[]): string {
  const header = "| Page | Device | Performance | Accessibility | Best practices | SEO |";
  const rows = results.map(
    ({ page, formFactor, scores }) => `| \`${page}\` | ${formFactor} | ${scores.join(" | ")} |`,
  );
  const notes = results
    .filter((result) => result.misses.length > 0)
    .flatMap(({ page, formFactor, misses: list }) => [
      "",
      `### \`${page}\` on ${formFactor}`,
      "",
      ...list.map((miss) => `- ${miss}`),
    ]);
  return [
    `# Lighthouse, ${date}`,
    "",
    `Lighthouse ${lighthouseVersion} against ${base}, one run per page and device.`,
    "",
    header,
    "| --- | --- | --- | --- | --- | --- |",
    ...rows,
    "",
    "## Audits that did not pass",
    ...(notes.length > 0 ? notes : ["", "None."]),
    "",
  ].join("\n");
}

async function main(): Promise<void> {
  const base = process.argv[2] ?? "http://127.0.0.1:3000";
  const date = new Date().toISOString().slice(0, 10);
  const results = await measure(base);
  const dir = join(import.meta.dirname, "../../docs/lighthouse");
  mkdirSync(dir, { recursive: true });
  const file = join(dir, `${date}-${new URL(base).hostname}.md`);
  writeFileSync(file, markdown(base, date, results));
  console.log(`Wrote ${file}`);
}

await main();
