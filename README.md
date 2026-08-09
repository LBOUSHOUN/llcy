# NextOra Website

Production-ready marketing site starter for **nextora.bond**, built with Next.js App Router and designed for Vercel.

## What is included

- Black + gold responsive brand design
- Homepage conversion funnel
- Montana / New Mexico / Wyoming state pages
- Basic / Ultimate / Launch pricing structure
- Services / add-ons page
- FAQ, About and Contact pages
- Privacy, Terms, Refund and Disclaimer starter pages
- WhatsApp CTA driven by environment variables
- Vercel-friendly Next.js project

## 1. Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

Update `.env.local`:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=2126XXXXXXXX
NEXT_PUBLIC_SUPPORT_EMAIL=support@nextora.bond
NEXT_PUBLIC_SITE_URL=https://nextora.bond
```

Use the WhatsApp number in international format **without `+`, spaces or dashes**.

## 2. Push to GitHub

```bash
git init
git add .
git commit -m "Launch NextOra website"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

## 3. Deploy on Vercel

1. Import the GitHub repository into Vercel.
2. Vercel should detect Next.js automatically.
3. Add the three environment variables from `.env.example` in Vercel Project Settings → Environment Variables.
4. Deploy.
5. Add `nextora.bond` under Project Settings → Domains and follow Vercel's DNS instructions.

## Before going live

- Replace the WhatsApp placeholder.
- Verify the exact inclusions and third-party/state costs for every package.
- Review the legal pages with a qualified professional before relying on them commercially.
- Do not advertise guaranteed banking/payment approvals.
- Do not claim that LLC formation eliminates tax/reporting obligations.
- Add real testimonials only after obtaining permission from actual clients.

## Editing prices and package content

All main pricing and package data is centralized in:

`lib/site.js`

That file controls:

- state starting prices
- Basic / Ultimate / Launch prices
- package inclusions
- add-ons
- public contact settings

