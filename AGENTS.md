<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture
- Keep tourism records and quiz rules in browser-safe `src/data` modules; routes and map views share one factual source.
- Load MapLibre lazily behind ClientOnly and set its Vite worker URL; browser-only map imports must not enter SSR.
- Keep game progress in localStorage as requested; validate restored values and store best scores per level to avoid duplicate XP.
- Contact sending remains blocked until the owner verifies the email domain; the current form explicitly opens mailto and never claims a message was sent.
- GitHub Pages is a second, static target: `bun run build:github-pages` (env-gated in `vite.config.ts`) prerenders every URL listed in `scripts/github-pages-config.ts` and copies media into `github-pages/`; the Lovable build must stay unchanged when `GITHUB_PAGES` is unset.
- Wrap root-absolute URLs (asset pointers, favicon) in `withBase` from `src/lib/site-base.ts`; a GitHub Pages project site lives under `/<repo>/`.
