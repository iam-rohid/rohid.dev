// Prints the resume to public/Rohidul_Islam_Resume.pdf with headless Chrome.
// Needs the dev server running (`pnpm dev`), then: `pnpm resume`
// Content lives in src/data/resume.ts; layout in src/components/resume/Resume.astro.
import { execFileSync } from "node:child_process";

const base = process.env.RESUME_BASE_URL ?? "http://localhost:4321";
const chrome =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const url = `${base}/resume-render/a4`;
const out = "public/Rohidul_Islam_Resume.pdf";

const res = await fetch(url);
if (!res.ok) {
  console.error(`${url} returned ${res.status}. Is \`pnpm dev\` running?`);
  process.exit(1);
}

execFileSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=8000",
    `--print-to-pdf=${out}`,
    url,
  ],
  { stdio: "ignore" },
);
console.log(`printed ${out}`);
