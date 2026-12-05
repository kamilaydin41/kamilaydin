# Kamil Aydın — Personal Portfolio

Responsive, bilingual (Turkish/English) personal portfolio built with Next.js App Router, TypeScript and custom CSS. Designed for Vercel deployment.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Contact form setup (Web3Forms)

The contact form sends messages directly to Web3Forms from the browser. Set this variable in Vercel Project → Settings → Environment Variables:

- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (the Access Key generated for your Web3Forms form)

Enable it for Production, Preview and Development, then redeploy. The key is intended for client-side form submissions by Web3Forms.

## Vercel deployment

Import this folder as a new GitHub repository, then import that repository into Vercel. Framework preset: Next.js. Build command and output settings can remain at defaults. Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` before the production deployment.

## Before public launch

- Replace `https://example.com` in `app/layout.tsx` with the final domain.
- Add the confirmed contact email and social profile URLs.
- Kamil Aydın’s approved portrait is included at `public/kamil-aydin.webp`.
- Confirm biography, dates, education details and project descriptions.
- Add real project/demo links when available.

## Notes

Version: 1.0.4 (portfolio gallery curated to Kodlantiring, e-Kodlantiring, PARS Robot Team and ROBKOD). Public achievements are described as team achievements under mentorship, not as individual awards. The project cards are portfolio summaries and do not imply that live demo links are already configured.


## Contact behavior

The contact form sends through Resend when the three server-side environment variables are configured. If the mail service is not configured or temporarily unavailable, the form opens the visitor's default email app with a prepared message addressed to `kamilaydin41@gmail.com`. The visitor must press Send in their email app. GitHub and Vercel are deployment tools and are not presented as portfolio projects.


## Featured projects

The portfolio gallery features only Kodlantiring, e-Kodlantiring, PARS Robot Team and ROBKOD. GitHub and Vercel are deployment platforms, not portfolio projects.


### v1.0.22
- İletişim formunun Türkçe dil metinlerine mailFallback eklendi; TypeScript derleme hatası giderildi.


## v1.0.22
- Contact form no longer opens the visitor’s local email application. Messages are sent through the website API using Resend; configuration errors are shown on the page.


## Contact form (v1.0.22)

The contact form submits directly from the browser to Web3Forms. Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in Vercel for Production, Preview, and Development, then redeploy. The Web3Forms access key is designed to be used in client-side code.


## v1.0.22
- Added a bilingual Achievements & Publications section.
- Added the co-authored book “Pico Sanatı – Raspberry Pi Pico”.
- Added sourced 2019, 2022, 2023 and 2024 robotics competition results, carefully attributed to the student teams and mentoring role.


## v1.0.22
- Removed source links from the Achievements & Publications section.
- Confirmed book author display: Alper Köseoğlu · Bülent Yüksel · Kamil Aydın.


Version 1.0.11: refreshed the Achievements & Publications section with year-led cards, removed decorative serial numbers, and expanded the Turkish and English achievement records.

Version 1.0.13: removed the Projects section from the navigation and page; rebuilt Professional Experience and Education from the supplied CV image, in Turkish and English.


## v1.0.22
- Removed the decorative Raspberry Pi Pico cover graphic from the publication section.
- Publication details now use a clean, full-width text layout.


## v1.0.23
- Improved mobile hero layout: portrait, metadata, and statistics now flow vertically without overlap.
