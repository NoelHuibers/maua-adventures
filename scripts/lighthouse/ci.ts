/**
 * Runs Lighthouse on mobile several times per page and writes a table of the medians to
 * <out>/summary.md, next to every run's full report. The Lighthouse workflow runs it against
 * the built site (see serve.ts, whose certificate is self-signed); a median of several runs
 * keeps one slow run from deciding.
 *
 *   node scripts/lighthouse/ci.ts https://127.0.0.1:3000 5 lighthouse-reports / /ar /de
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";
import { inSequence, lighthouse, lighthouseVersion, type Report } from "./lighthouse.ts";

type Run = { page: string; index: number; report: Report };

/** The middle value; for an even count, the lower of the two in the middle. */
function median(values: readonly number[]): number {
  const sorted = values.toSorted((a, b) => a - b);
  return sorted[Math.floor((sorted.length - 1) / 2)] ?? Number.NaN;
}

const metric = (report: Report, id: string) => report.audits[id]?.numericValue ?? Number.NaN;
const performance = (report: Report) =>
  Math.round((report.categories["performance"]?.score ?? 0) * 100);
const seconds = (ms: number) => `${(ms / 1000).toFixed(2)} s`;

const columns: readonly [string, (reports: readonly Report[]) => string][] = [
  [
    "Performance (runs)",
    (reports) => `${median(reports.map(performance))} (${reports.map(performance).join("/")})`,
  ],
  ["FCP", (reports) => seconds(median(reports.map((r) => metric(r, "first-contentful-paint"))))],
  ["LCP", (reports) => seconds(median(reports.map((r) => metric(r, "largest-contentful-paint"))))],
  [
    "TBT",
    (reports) => `${Math.round(median(reports.map((r) => metric(r, "total-blocking-time"))))} ms`,
  ],
  ["CLS", (reports) => median(reports.map((r) => metric(r, "cumulative-layout-shift"))).toFixed(3)],
  ["Speed Index", (reports) => seconds(median(reports.map((r) => metric(r, "speed-index"))))],
  [
    "CPU benchmark",
    (reports) => String(Math.round(median(reports.map((r) => r.environment.benchmarkIndex)))),
  ],
];

/** The table of medians per page, in the order the pages were given. */
function summary(runs: readonly Run[], pages: readonly string[], base: string): string {
  const rows = pages.map((page) => {
    const reports = runs.filter((run) => run.page === page).map((run) => run.report);
    return `| \`${page}\` | ${columns.map(([, cell]) => cell(reports)).join(" | ")} |`;
  });
  const count = Math.max(...pages.map((page) => runs.filter((run) => run.page === page).length));
  return [
    "## Lighthouse, mobile",
    "",
    `Lighthouse ${lighthouseVersion} against ${base}, the median of ${count} runs per page.`,
    "",
    `| Page | ${columns.map(([name]) => name).join(" | ")} |`,
    `| --- | ${columns.map(() => "---").join(" | ")} |`,
    ...rows,
    "",
  ].join("\n");
}

const fileName = (page: string, index: number) =>
  `${page === "/" ? "home" : page.slice(1).replaceAll("/", "_")}-${index}.json`;

async function main(): Promise<void> {
  const [base = "https://127.0.0.1:3000", runCount = "5", out = "lighthouse-reports", ...rest] =
    process.argv.slice(2);
  const pages = rest.length > 0 ? rest : ["/"];
  mkdirSync(out, { recursive: true });
  const jobs = Array.from({ length: Number(runCount) }, (_, index) =>
    pages.map((page) => ({ page, index })),
  ).flat();
  const measure = (page: string) =>
    lighthouse(new URL(page, base).href, "mobile", ["--ignore-certificate-errors"]);
  // The runner's first Chrome start reads Chrome and its fonts from a cold disk, which slows
  // that run alone; a run that is thrown away takes that hit.
  await measure(pages[0] ?? "/");
  const runs = await inSequence(jobs, async ({ page, index }): Promise<Run> => {
    const report = await measure(page);
    writeFileSync(join(out, fileName(page, index)), JSON.stringify(report));
    console.log(`${page} run ${index + 1}: ${performance(report)}`);
    return { page, index, report };
  });
  writeFileSync(join(out, "summary.md"), summary(runs, pages, base));
  console.log(`Wrote ${join(out, "summary.md")}`);
}

await main();
