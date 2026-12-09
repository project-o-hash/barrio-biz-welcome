# External Supabase setup

The app uses your existing Supabase project, not a new Lovable Cloud project.

1. In your Supabase dashboard, open SQL Editor. Review and run `external-supabase.sql` from this folder. It adds `site` and `copy` to the existing `shops` table and creates `shop_delivery` and `booking_requests`. Existing shops are not replaced. This SQL has not been applied by Lovable.
2. Under Authentication → Email Templates → Magic Link, include `{{ .Token }}` so the app's verification-code form can be used. Email OTP is verified by Supabase; do not disable email confirmation.
3. The project's saved secrets are `EXTERNAL_SUPABASE_URL`, `EXTERNAL_SUPABASE_PUBLISHABLE_KEY`, `EXTERNAL_SUPABASE_SECRET_KEY`, `GEMINI_API_KEY`, `RESEND_API_KEY` (connector-managed), and `BOOKING_FROM_EMAIL`.
4. `onboarding@resend.dev` only sends to your Resend account owner's verified email. For local business owners, verify your own domain in Resend and change `BOOKING_FROM_EMAIL` to an address on that domain through Project Settings → Secrets.
5. Verify Owner Email in the generator, generate a site, then open its Shareable Website link. Premium shared pages have a real booking form. Bookings are saved before the email send, and failures are shown honestly. In Supabase Table Editor, owners can inspect `booking_requests`.
6. Publish the app to provide stable public demo links. The app's server functions run on its own hosting; this modern stack does not deploy Supabase Edge Functions.

Bookings are requests for owner confirmation, not automatic availability guarantees. Test emails are clearly marked as tests. Basic sites have no booking email function. Dify is embedded unchanged; its conversation flow is separate from the booking form.
