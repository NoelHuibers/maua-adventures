import { execFile } from "node:child_process";
import { promisify } from "node:util";

/**
 * Lighthouse runs through `pnpm dlx` at a fixed version, so it is not a dependency. It finds
 * Chrome on its own; set CHROME_PATH to use another build.
 */
export const lighthouseVersion = "13.7.0";

export const categories = ["performance", "accessibility", "best-practices", "seo"] as const;

export type FormFactor = "mobile" | "desktop";
export type Audit = {
  title: string;
  score: number | null;
  displayValue?: string;
  numericValue?: number;
};
export type Report = {
  categories: Record<string, { score: number | null; auditRefs: { id: string; weight: number }[] }>;
  audits: Record<string, Audit>;
  environment: { benchmarkIndex: number };
};

const run = promisify(execFile);

/**
 * One Lighthouse run of a page, with the full report. `extraChromeFlags` go to Chrome, such as
 * `--ignore-certificate-errors` for a local server with a self-signed certificate.
 */
export async function lighthouse(
  url: string,
  formFactor: FormFactor,
  extraChromeFlags: readonly string[] = [],
): Promise<Report> {
  const args = [
    "dlx",
    `lighthouse@${lighthouseVersion}`,
    url,
    "--quiet",
    "--output=json",
    "--output-path=stdout",
    `--only-categories=${categories.join(",")}`,
    `--chrome-flags=${["--headless=new", "--no-sandbox", ...extraChromeFlags].join(" ")}`,
    ...(formFactor === "desktop" ? ["--preset=desktop"] : []),
  ];
  const { stdout } = await run("pnpm", args, { maxBuffer: 64 * 1024 * 1024 });
  const report: Report = JSON.parse(stdout);
  return report;
}

/**
 * Runs the jobs one after another: parallel runs share the CPU and lower the performance
 * scores.
 */
export function inSequence<Job, Result>(
  jobs: readonly Job[],
  measure: (job: Job) => Promise<Result>,
): Promise<Result[]> {
  return jobs.reduce<Promise<Result[]>>(
    async (done, job) => [...(await done), await measure(job)],
    Promise.resolve([]),
  );
}
