// Owner-only editorial review: never change actual source or dist.
// This is intentionally separate from normal preview/public builds.
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const work = mkdtempSync(join(tmpdir(), "lenden-review-"));
const astro = join(root, "node_modules/astro/bin/astro.mjs");
const checkOnly = process.argv.includes("--check");
const env = {
  ...process.env,
  PUBLIC_SITE_MODE: "preview",
  ASTRO_TELEMETRY_DISABLED: "1",
};
const reviewed = [];

try {
  for (const path of [
    "src",
    "public",
    "astro.config.mjs",
    "package.json",
    "tsconfig.json",
  ]) {
    cpSync(join(root, path), join(work, path), { recursive: true });
  }
  mkdirSync(join(work, "node_modules"));
  for (const name of readdirSync(join(root, "node_modules"))) {
    if (!name.startsWith(".")) {
      symlinkSync(
        join(root, "node_modules", name),
        join(work, "node_modules", name),
      );
    }
  }
  // Only explicitly flagged, already-dated drafts in the temporary copy.
  // Do not rewrite the dates or otherwise bypass schema validation.
  const today = new Date().toISOString().slice(0, 10);
  for (const kind of ["blog", "help"]) {
    const dir = join(work, "src/content", kind);
    for (const name of readdirSync(dir)) {
      if (!name.endsWith(".md")) continue;
      const path = join(dir, name);
      const source = readFileSync(path, "utf8");
      const parts = source.match(/^(---\r?\n)([\s\S]*?)(\r?\n---\r?\n)/);
      if (!parts || !/^draft: true\s*$/m.test(parts[2])) continue;
      const dates = [
        ...parts[2].matchAll(
          /^(?:publishDate|updatedDate|lastReviewed):\s*["']?(\d{4}-\d{2}-\d{2})["']?\s*$/gm,
        ),
      ];
      if (dates.length === 0 || dates.some(([, date]) => date > today))
        continue;
      const frontmatter = parts[2].replace(/^draft: true\s*$/m, "draft: false");
      writeFileSync(
        path,
        parts[1] + frontmatter + parts[3] + source.slice(parts[0].length),
      );
      reviewed.push(`${kind}/${name.slice(0, -3)}`);
    }
  }
  const build = spawnSync(process.execPath, [astro, "build"], {
    cwd: work,
    env,
    stdio: "inherit",
    timeout: 120_000,
  });
  if (build.error) throw build.error;
  assert.equal(build.status, 0, "Review build failed");
  for (const route of ["blog", "help", ...reviewed]) {
    const page = readFileSync(join(work, "dist", route, "index.html"), "utf8");
    assert.match(page, /name="robots" content="noindex, nofollow"/);
    assert.equal((page.match(/<h1(?:\s|>)/g) ?? []).length, 1);
    for (const [, path] of page.matchAll(/(?:href|src)="(\/(?!\/)[^"#?]+)"/g)) {
      assert.ok(
        existsSync(join(work, "dist", path)),
        `Broken destination in ${route}: ${path}`,
      );
    }
  }
  console.log(
    `Review build: ${reviewed.length} dated drafts rendered in an isolated noindex copy.`,
  );
  if (!checkOnly) {
    console.log(
      "Local editorial review only. Open http://127.0.0.1:4325/blog/ or /help/. Press Ctrl+C to stop.",
    );
    const child = spawn(
      process.execPath,
      [
        astro,
        "preview",
        "--host",
        "127.0.0.1",
        "--port",
        "4325",
        "--ignore-lock",
      ],
      { cwd: work, env, stdio: "inherit" },
    );
    const stop = () => child.kill("SIGTERM");
    process.once("SIGINT", stop);
    process.once("SIGTERM", stop);
    await new Promise((resolve, reject) => {
      child.once("error", reject);
      child.once("exit", (code, signal) => {
        if (
          code === 0 ||
          signal === "SIGTERM" ||
          signal === "SIGINT" ||
          code === 130
        )
          resolve();
        else
          reject(
            new Error(`Review server stopped unexpectedly: ${code ?? signal}`),
          );
      });
    });
    process.removeListener("SIGINT", stop);
    process.removeListener("SIGTERM", stop);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
