# ClientScout

Sales workspace with two AI assistants: **Nova** (outbound research and drafting) and **Miles** (website chat and qualification).
Next.js 16, React, TypeScript, Tailwind 4, Supabase, Gemini.

## Run locally
```
npm install
copy .env.example .env.local   # then fill it in
npm run dev
```
`npm run build`, `npm test` (database isolation and CSV checks), `npm run typecheck` (after a build).

## Supabase setup
1. Create a project, open the SQL editor and run `supabase/schema.sql` once. (If you ran an older copy and see "permission denied", run `supabase/grants.sql`.)
2. Authentication > URL configuration: set **Site URL** to your domain and add `https://YOUR-DOMAIN/auth/callback` (and `http://localhost:3000/auth/callback`) to **Redirect URLs**.
3. Copy the project URL, anon key and service-role key into the environment variables.

## Environment variables
| Name | Needed for | Public? |
|---|---|---|
| NEXT_PUBLIC_SUPABASE_URL | accounts and data | yes |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | accounts and data | yes |
| SUPABASE_SERVICE_ROLE_KEY | website chat, visitor log, contact and demo forms | **no** |
| GEMINI_API_KEY | all AI features | **no** |
| GEMINI_MODEL | optional, default `gemini-flash-latest` | no |
| NEXT_PUBLIC_SITE_URL | auth redirects, metadata | yes |
| NEXT_PUBLIC_PAY_LINK_OUTBOUND / _BUNDLE / _INBOUND | upgrade buttons | yes |

`NEXT_PUBLIC_*` values are baked in at build time: **redeploy after changing them**.

## Deploy on Hostinger (Node.js Web App)
1. hPanel > Websites > Add website > Node.js Web App > import this GitHub repository, branch `main`.
2. Framework: Next.js. Node version: **22.x** or 24.x (20 does not work). Install: `npm install`. Build: `npm run build` (uses Webpack, because Hostinger's Linux is too old for Turbopack). Start: `npm run start`.
3. Add the environment variables above, then deploy. Pushes to `main` redeploy.
4. Custom domain: attach it to the web app in hPanel. If the domain is registered elsewhere, point its DNS records to the values hPanel shows, keep existing MX/TXT records, then enable SSL. Update `NEXT_PUBLIC_SITE_URL` and the Supabase URLs, and redeploy.

Docs: https://docs.hostinger.com/node.js/overview-1/next

## Activating a paid plan
Prices: Inbound $47, Outbound $57, both $97 per month (Stripe names them Starter, Plus, Pro). The current links are **test mode**; swap in live links before charging customers. In Stripe, the payment's `client_reference_id` is the workspace ID.

Payment is **not** verified automatically. After you confirm a payment in your provider, run in the Supabase SQL editor (the customer's workspace ID is shown on their Billing page):
```sql
update public.subscriptions
set plan = 'bundle', status = 'active', payment_reference = 'PAYMENT-ID',
    current_period_end = now() + interval '31 days', updated_at = now()
where org_id = 'WORKSPACE-ID';
```
Credit limits per plan live in `consume_ai_credit()` (SQL) and `lib/plans.ts`; change both together.

## Reading contact and demo requests
Table `inquiries` in the Supabase dashboard. No email notification is sent.

## Not included
Email or LinkedIn sending, a contact database or enrichment provider, telephony (dialling uses `tel:` links), ad buying, CRM or calendar sync, inviting teammates, SSO, automatic payment confirmation, PDF/Word knowledge uploads.

## Before launch
- Legal pages in `content/articles.ts` are templates and need review.
- The chat rate limit is per server process; monthly AI credits are the hard cost cap.
- Design audit and deliberate differences from the reference: `docs/AUDIT.md`.

## Email links (required before launch)

In the Supabase dashboard:

1. Authentication, URL Configuration: set **Site URL** to the live domain and add `https://YOUR-DOMAIN/auth/callback` to the redirect URLs. Also set `NEXT_PUBLIC_SITE_URL` to the live domain on Hostinger and rebuild.
2. Authentication, Email Templates: paste `supabase/email-templates/confirm-signup.html` into "Confirm signup" and `reset-password.html` into "Reset password".
3. Send yourself a sign-up and a reset email and open both links.
