// Renders every case-study banner to a PNG with headless Chrome.
// Needs the dev server running (`pnpm dev`), then: `pnpm banners [id ...]`
// Output: src/assets/banners/<id>.png and <id>-compact.png at 2400x1260.
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const base = process.env.BANNER_BASE_URL ?? "http://localhost:4321";
const chrome =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const outDir = "src/assets/banners";

const ids = process.argv.slice(2).length
  ? process.argv.slice(2)
  : readdirSync("src/content/projects")
      .filter((file) => file.endsWith(".mdx"))
      .map((file) => file.replace(/\.mdx$/, ""));

for (const id of ids) {
  for (const name of [id, `${id}-compact`]) {
    const res = await fetch(`${base}/banner-render/${name}`);
    if (!res.ok) {
      console.warn(`skip ${name}: ${res.status} (no banner in frontmatter?)`);
      continue;
    }
    execFileSync(
      chrome,
      [
        "--headless=new",
        "--hide-scrollbars",
        "--window-size=1200,630",
        "--force-device-scale-factor=2",
        "--virtual-time-budget=5000",
        `--screenshot=${join(outDir, `${name}.png`)}`,
        `${base}/banner-render/${name}`,
      ],
      { stdio: "ignore" },
    );
    console.log(`rendered ${name}.png`);
  }
}
