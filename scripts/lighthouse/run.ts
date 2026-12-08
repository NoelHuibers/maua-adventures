/**
 * Runs Lighthouse on the pages from issue #11, on mobile and desktop, and writes the scores
 * with every audit that held a page back to docs/lighthouse/<date>-<host>.md.
 *
 *   pnpm lighthouse                                   # http://127.0.0.1:3000 (pnpm start)
 *   pnpm lighthouse https://maua-adventures.vercel.app
 *
 * Lighthouse runs through `pnpm dlx` at a fixed version, so it is not a dependency. It finds
 * Chrome on its own; set CHROME_PATH to use another build.
 */
import { execFile } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";
import { promisify } from "node:util";

const lighthouseVersion = "13.7.0";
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
const formFactors = ["mobile", "desktop"] as const;
const categories = ["performance", "accessibility", "best-practices", "seo"] as const;

type FormFactor = (typeof formFactors)[number];
type Audit = {
  title: string;
  score: number | null;
  scoreDisplayMode: string;
  displayValue?: string;
};
type Report = {
  categories: Record<string, { score: number | null; auditRefs: { id: string }[] }>;
  audits: Record<string, Audit>;
};
type Result = { page: string; formFactor: FormFactor; scores: number[]; misses: string[] };

const run = promisify(execFile);

async function lighthouse(url: string, formFactor: FormFactor): Promise<Report> {
  const args = [
    "dlx",
    `lighthouse@${lighthouseVersion}`,
    url,
    "--quiet",
    "--output=json",
    "--output-path=stdout",
    `--only-categories=${categories.join(",")}`,
    "--chrome-flags=--headless=new --no-sandbox",
    ...(formFactor === "desktop" ? ["--preset=desktop"] : []),
  ];
  const { stdout } = await run("pnpm", args, { maxBuffer: 64 * 1024 * 1024 });
  const report: Report = JSON.parse(stdout);
  return report;
}

/** The audits that count towards a category and did not pass, with their measured value. */
function misses(report: Report): string[] {
  return categories.flatMap((category) =>
    (report.categories[category]?.auditRefs ?? []).flatMap(({ id }) => {
      const audit = report.audits[id];
      if (audit === undefined || audit.score === null || audit.score >= 1) {
        return [];
      }
      if (audit.scoreDisplayMode !== "binary" && audit.scoreDisplayMode !== "numeric") {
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

/** One run at a time: parallel runs share the CPU and lower the performance scores. */
function measure(base: string): Promise<Result[]> {
  const jobs = formFactors.flatMap((formFactor) => pages.map((page) => ({ page, formFactor })));
  return jobs.reduce<Promise<Result[]>>(
    async (done, { page, formFactor }) => [
      ...(await done),
      await measureOne(base, page, formFactor),
    ],
    Promise.resolve([]),
  );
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
