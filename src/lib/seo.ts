export function seo(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | FRAN&HERC` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | FRAN&HERC` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
