# ECED Inc. RFQ Email & Excel Attachment Setup Guide

The ECED website includes a built-in RFQ email engine (`/api/rfq`) that delivers:

1. **Branded Outlook-Ready Sales Emails** delivered to `joann@ecedinc.com` with `matt@ecedinc.com` automatically CC'd, clickable customer reply/phone links, a unique Reference ID (`ECED-YYYYMMDD-XXXX`), and a single clean CSV attachment (`ECED-YYYYMMDD-XXXX.csv`) ready to open in Microsoft Excel or ERP systems.
2. **Branded Customer Confirmation Receipts** automatically emailed to the buyer with their Reference ID, parts summary, and ECED contact desk details (Reply-To set to JoAnn & Matt).
3. **Zero Corporate SMTP / Firewall Changes** — emails are sent over standard outbound HTTPS using the **Resend REST API** (no SMTP ports, no Exchange/M365 passwords, no IT firewall modifications).

> **Automatic Fallback:** If `RESEND_API_KEY` is not set yet—or if `ecedinc.com` DNS verification is still pending in Resend sandbox mode—the website automatically falls back to ECED's Formspree endpoint (`https://formspree.io/f/mvgrbpdz`) so quotes never drop.

---

## Environment Variables (`.env.local` or Hosting Dashboard)

```env
RESEND_API_KEY=re_your_api_key_here
RFQ_TO_EMAILS=joann@ecedinc.com
RFQ_CC_EMAILS=matt@ecedinc.com
RFQ_FROM_EMAIL="ECED Quotes <onboarding@resend.dev>"
RFQ_SEND_CUSTOMER_CONFIRMATION=true
```

---

## Final Production Step: Verify `ecedinc.com` in Resend (~2 Minutes)

Resend's free `onboarding@resend.dev` sender only allows sending test emails to the single email address you used to sign up for Resend. To deliver branded emails to **`joann@ecedinc.com`** (CC **`matt@ecedinc.com`**) and send confirmation receipts to external customers:

1. In Resend, go to **Domains** → click **Add Domain** → enter `ecedinc.com` (or a subdomain like `mail.ecedinc.com` if preferred by IT).
2. Add the 2–3 DNS records (SPF/DKIM TXT/MX records for the sending subdomain) at your domain registrar (GoDaddy / Cloudflare / Route 53).
   - **Important for IT / Cybersecurity:** Adding Resend DNS records does **not** touch your existing Microsoft 365 / Outlook inbound MX records or require any access to your corporate email server.
3. Click **Verify DNS Records** in Resend, then update one environment variable:

```env
RFQ_FROM_EMAIL="ECED Quotes <quotes@ecedinc.com>"
```

Restart the Next.js dev server (or redeploy), submit a quote, and both JoAnn and Matt will receive the branded ECED RFQ email with the `.csv` attachment while the customer receives their branded confirmation receipt!
