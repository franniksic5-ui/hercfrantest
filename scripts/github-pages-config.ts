import { readFileSync } from "node:fs";

// Sub-path the site is served from: "/" for a custom domain or <user>.github.io repository,
// "/<repo>/" for a project site. The GitHub workflow passes it in GITHUB_PAGES_BASE.
export function githubPagesBase(): string {
  const raw = (process.env["GITHUB_PAGES_BASE"] ?? "/").trim();
  const inner = raw.replace(/^\/+|\/+$/g, "");
  return inner ? `/${inner}/` : "/";
}

// Every URL that becomes a static HTML file. Destination slugs are read from the data module's
// source so this config stays free of app imports (import.meta.glob is unavailable here).
export function githubPagesPaths(): string[] {
  const source = readFileSync(new URL("../src/data/destinations.ts", import.meta.url), "utf8");
  const start = source.indexOf("const rows");
  const slugs = [...source.slice(start).matchAll(/^ {2}\[\n {4}"([a-z0-9-]+)",/gm)].map(
    (m) => m[1] ?? "",
  );
  if (slugs.length === 0) throw new Error("No destination slugs found for prerendering");
  return [
    "/",
    "/destinacije",
    "/karta",
    "/kviz",
    "/galerija",
    "/o-hrvatskoj",
    "/o-nama",
    "/kontakt",
    ...slugs.map((slug) => `/destinacije/${slug}`),
  ];
}
