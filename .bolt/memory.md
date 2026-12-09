# Project memory

## Product intent & audience

- Vite + React app that generates a live website preview from user input; end users enter an owner email, pick a pricing tier, click "Generate Live Website," and see the generated site in a right-hand preview panel.
- Generated sites support test bookings that email the configured owner email address.
- Pricing tiers include Premium ($1,099) which enables a Dify chatbot bubble on the generated site; other tiers do not show the chatbot.

## Brand personality & voice

- Not yet inferred.

## Visual design & UX direction

- Layout: input/form controls on the left, generated website preview in a right-hand panel.
- "Edit Mode" is a checkbox toggle above the preview; when active, text elements (headlines, paragraphs, lists) become inline-editable with a blue dashed outline via `contenteditable`.
- Avoid extra gating steps in the generate flow — generation should be immediate on button click.

## Decisions, constraints & rationale

- Supabase Project URL is `https://eusztcfubvvfiudqssoy.supabase.co` — must not include a `/rest/v1/` suffix. The stored key may still belong to a previous Supabase project; the user may need to replace it with the new project's anon key if the DB is unreachable.
- Owner email verification (send-code / verify-code flow) was fully removed from both server functions and UI; site generation requires no verification code.
- The owner email input remains because booking and test emails are sent to it.
- Edit Mode is implemented by injecting an edit-mode helper into the site template; editable text is marked with `contenteditable`.
- Dify chatbot script must not be double-escaped when injected; only rendered for Premium tier.
- Automated tests and a production build are used to verify changes; tests were updated to match the removed verification flow and edit-mode behavior.

## Open questions & assumptions

- Assumption: the Supabase anon key currently stored matches the corrected project URL — unconfirmed; user may need to update it.
- Not yet known: whether other pricing tiers need behavior beyond the Premium chatbot gating.