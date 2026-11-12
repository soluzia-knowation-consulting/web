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

- Las páginas del sitio SoluzIA se renderizan desde HTML estático en src/content/pages/*.html con estilos en src/content/soluzia.css, mediante SoluziaPage — así el contenido del mockup se mantiene fiel y es fácil de migrar.

- Keep official brand images as project-owned asset pointers referenced from static HTML, with proportional sizes in the shared CSS, so exports remain portable.
- Keep each mockup solution in a dedicated static content page and matching TanStack route; document digitization uses /forms and production traceability uses /gpt to preserve direct navigation and portability.
- Reuse source webinar recording URLs as external links in static event and blog content, avoiding duplicated video downloads and third-party players on page load.
