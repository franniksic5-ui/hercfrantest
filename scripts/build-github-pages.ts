// Builds a fully static copy of the site for GitHub Pages into ./github-pages.
// Run with `bun run build:github-pages`; GITHUB_PAGES_BASE sets the sub-path ("/<repo>/").
import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { githubPagesBase } from "./github-pages-config";

const root = join(import.meta.dirname, "..");
const out = join(root, "github-pages");
const base = githubPagesBase();
// Uploaded photos and the video live on Lovable hosting; they are copied into the static site
// so GitHub Pages serves everything itself.
const assetOrigin = process.env["ASSET_ORIGIN"] ?? "https://hercfrantest.lovable.app";

const build = spawnSync("bunx", ["vite", "build"], {
  cwd: root,
  stdio: "inherit",
  shell: process.platform === "win32",
  env: { ...process.env, GITHUB_PAGES: "true", VITE_GITHUB_PAGES: "true", GITHUB_PAGES_BASE: base },
});
if (build.status !== 0) process.exit(build.status ?? 1);

rmSync(out, { recursive: true, force: true });
cpSync(join(root, "dist", "client"), out, { recursive: true });
rmSync(join(out, "_headers"), { force: true });
// Without this GitHub's Jekyll step drops folders that start with an underscore.
writeFileSync(join(out, ".nojekyll"), "");

if (!existsSync(join(out, "destinacije", "dubrovnik", "index.html"))) {
  throw new Error("Static pages are missing: the prerender step did not write destination pages");
}

const assetDir = join(root, "src", "assets");
const pointers = readdirSync(assetDir).filter((f) => f.endsWith(".asset.json"));
let bytes = 0;
for (let i = 0; i < pointers.length; i += 6) {
  await Promise.all(
    pointers.slice(i, i + 6).map(async (file) => {
      const { url } = JSON.parse(readFileSync(join(assetDir, file), "utf8")) as { url: string };
      const res = await fetch(new URL(url, assetOrigin));
      if (!res.ok) throw new Error(`Could not download ${url}: HTTP ${res.status}`);
      const data = Buffer.from(await res.arrayBuffer());
      const target = join(out, url);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, data);
      bytes += data.length;
    }),
  );
}

writeFileSync(
  join(out, "404.html"),
  `<!doctype html>
<html lang="hr">
  <head>
    <meta charset="utf-8" />
    <title>Stranica nije pronađena — FRAN&amp;HERC</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <style>
      body { font: 16px/1.5 system-ui, sans-serif; background: #f7f3ea; color: #12263a; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; text-align: center; }
      h1 { font-size: 4rem; margin: 0; }
      a { display: inline-block; margin-top: 1.5rem; padding: 0.6rem 1.2rem; border-radius: 999px; background: #12263a; color: #fff; text-decoration: none; }
    </style>
  </head>
  <body>
    <main>
      <h1>404</h1>
      <p>Ova stranica ne postoji ili je premještena.</p>
      <a href="${base}">Natrag na početnu</a>
    </main>
  </body>
</html>
`,
);

console.log(
  `GitHub Pages site ready in ./github-pages (base ${base}, ${pointers.length} media files, ${(bytes / 1e6).toFixed(1)} MB)`,
);
