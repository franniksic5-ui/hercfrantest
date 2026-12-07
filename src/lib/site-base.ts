// Sub-path the site is served from: "" on Lovable hosting or a custom domain, "/<repo>" on a
// GitHub Pages project site. Root-absolute URLs (uploaded photos, video, favicon) need it.
export const siteBase = import.meta.env.BASE_URL.replace(/\/+$/, "");

export const withBase = (path: string) => (path.startsWith("/") ? `${siteBase}${path}` : path);
