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

## OmniCrew service boundaries
- Use TanStack server functions for Gemini, Resend and external Supabase access; this stack does not deploy Supabase Edge Functions.
- External Supabase configuration uses EXTERNAL_SUPABASE_* server secrets to avoid managed SUPABASE_* names; never expose the secret key to the browser.
- Verify the owner through Supabase Auth and an Authorization middleware before generation or test sends; notification recipients come from the saved verified owner, never visitor inputs.
- Keep private owner and booking fields out of shared preview DTOs; access to a random shop UUID grants only its public preview and booking form.
- Save structured copy and validated input, not arbitrary HTML; render previews through the escaped site template.
- Resend uses the linked connector gateway and BOOKING_FROM_EMAIL must be a verified sender; store bookings before sending and use the booking UUID for idempotency.
- External schema setup lives in setup/ and adds JSON content to existing shops; keep delivery recipients in a separate service-only table to preserve existing shops access policies.
