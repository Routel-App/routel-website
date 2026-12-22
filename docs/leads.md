# Demo requests: how they reach us

The form on `/demo` (and `/ar/demo`) is handled by `src/app/[lang]/demo/actions.ts`.
A request is saved if **either** of these is set up; with neither, the form falls back to opening
the visitor's own mail app (the old behaviour), so nothing is lost silently.

| What | Environment variable (Vercel → Settings → Environment Variables, Production) |
| --- | --- |
| Mail server (Zoho) | `SMTP_HOST` = `smtp.zoho.com` (use `smtp.zoho.eu` / `smtp.zoho.in` if the account is in that data centre) |
| Port | `SMTP_PORT` = `465` (SSL) |
| Mailbox that sends | `SMTP_USER` = `info@routel.app` |
| Its **app password** | `SMTP_PASS` (Zoho → My Account → Security → App Passwords; never the normal password) |
| Who receives requests | `LEADS_TO_EMAIL` (optional; default `info@routel.app`) |
| Copy to a Google Sheet | `LEADS_WEBHOOK_URL` (optional; an Apps Script web app that accepts a JSON POST) |
| Bot check (optional) | `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` (Cloudflare Turnstile) |

After changing variables, redeploy (Vercel → Deployments → Redeploy) so they apply.
The Turnstile site key is read at build time.

## What happens on submit

1. The server checks the fields again, the hidden honeypot field and the time since the form opened (under 2 s is a bot).
2. A mail goes to `LEADS_TO_EMAIL` with `Reply-To` set to the visitor, so "Reply" answers them.
   It includes where the visitor came from: `utm_*`, ad click ids, referrer, landing page.
3. The visitor gets a short confirmation in their language.
4. The visitor is sent to `/demo/thanks`, which fires the GA4 `generate_lead` event.
   Mark `generate_lead` as a **key event** in GA4 (Admin → Events), and use the `/demo/thanks` page as the conversion in ad platforms.

## Campaign links

Tag every ad link: `?utm_source=google&utm_medium=cpc&utm_campaign=<name>&utm_content=<ad>`.
The tags are kept for the visit only (sessionStorage) and added to the request.
Links shared on WhatsApp carry no referrer, so tag those too.

## Testing

Submit the form from a phone after setting the variables. The mail should arrive in the mailbox and
the confirmation at the address you typed. Logs: Vercel → Logs; failures print `demo request: …`.
