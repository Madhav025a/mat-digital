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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture
- Use TanStack Start file routes and shared MAT Digital UI in src/components; this keeps the nine-page funnel consistent.
- Keep qualification schemas and scoring in src/lib/qualification.ts and test business rules in src/test; both server and browser must validate the same answers.
- Store public form submissions only from validated server functions: src/lib/lead-store.server.ts (GoDaddy hosted MySQL, used when DB_* variables exist) or else the generated Cloud admin client; never grant anonymous reads of private lead data.
- Send form emails only through src/lib/lead-email.server.ts: Lovable owner alerts when LOVABLE_API_KEY exists, otherwise the GoDaddy Node.js Hosting loopback gateway; a submission succeeds when it is saved or the business is notified, since either store can be unavailable on a given host.
- Serve site media from public/media through src/lib/media.ts, not Lovable asset pointers; the site is also self-hosted where /__l5e/ URLs do not exist.
