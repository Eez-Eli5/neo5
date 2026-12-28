# Neo5 — website developer handover

This is the editable Next.js / React / TypeScript website from approved site revision 7
(source commit ec52fc4f16f36b3c7c269acd58533d0188228c1e), including the approved logo,
academic reviewer and classroom images, dual themes and interactive sample question.
It is a marketing website, not the native Neo5 app or its backend.

## Quick start

Requirements: Node.js 24 LTS and npm. From this directory:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Use the existing theme toggle to check both themes.
For production:

```bash
npm run typecheck
npm run build
```

The build produces `out/`, a complete static export. A prebuilt production-ready
`out/` is included in this archive for convenience. Rebuild whenever the source changes.

## Deploy

- Static host (Netlify, Cloudflare Pages, or equivalent): set build command to
  `npm run build` and output/publish directory to `out`.
- Alternatively upload only the contents of the prebuilt `out/` directory.
- Configure extensionless routing on your host: `/about`, `/careers`, `/reviews`,
  `/help`, `/privacy` and `/terms` must resolve to their matching HTML files.
  Do not redirect all paths to the homepage. Preserve `/_next/` and `/images/`.
- Add your production domain and HTTPS through the hosting provider, and test every route.
- The project has no application server, database, external API keys or secrets.
  The ChatGPT Sites project binding and Git history are intentionally not included;
  your developer can initialize a new Git repository and deploy independently.

## Source map

| Item | Location |
| --- | --- |
| Homepage structure | `app/(home)/home-content.tsx` |
| Header and footer | `app/(home)/components/site-header.tsx`, `site-footer.tsx` |
| Hero and photo | `app/(home)/components/hero.tsx`, `public/images/hero-surgery.jpg` |
| Academic standards | `app/(home)/components/quality.tsx` |
| Approved professor image | `public/images/academic-scholar-v2.png` |
| Approved logo | `public/images/neo5-approved-wordmark.svg`, original reference `brand/approved-wordmark-reference.webp` |
| Quiz and explanations | `app/(home)/components/sample-quiz.tsx`, `try-question.tsx` |
| Products, review links, FAQ | `app/(home)/components/neo5-sections.tsx` |
| Partner image and section | `public/images/partner-medical-classroom.png`, `schools-and-careers.tsx` |
| Colours, responsive styles | `app/(home)/home.css` |
| Theme persistence | `app/theme.ts` |
| Store/social/WhatsApp URLs | `app/(home)/launch-config.ts` |
| Review page | `app/(home)/reviews/page.tsx` |
| Legal pages | `app/(legal)/privacy/page.tsx`, `app/(legal)/terms/page.tsx` |

Brand colours: Electric Cyan #00ABFF, Royal Ink Deep #0E2364, dark background #070F31.
The site uses Plus Jakarta Sans, loaded from Google Fonts with system fallback.
The site adapts via CSS media queries, not a device selector.

## Production launch checklist

- Confirm the official App Store, Google Play, social and WhatsApp URLs; configure in
  `launch-config.ts`. Unavailable links are intentionally placeholders.
- Verify contact address `admin@sviconinc.com`. Launch updates, reviews, careers
  and partnership inquiries use email links, not a stored form or backend.
- Verify current product and academic-quality claims with your academic team. Review
  existing terms/privacy and legal company details before publishing.
- Collect genuine student testimonials with permission, then implement the verified
  testimonials in the review page. The 50 records in `test-fixtures/reviews.json` are
  **fictional design-test data, never genuine student feedback**.
- This handover differs from the current access-restricted preview in one deliberate
  respect: fictional review cards are disabled by default in production. To reproduce
  the test layout on a private staging build, set
  `NEXT_PUBLIC_NEO5_REVIEW_PREVIEW=1` before building. Keep it off publicly.
- The academic and classroom photographs are illustrative AI-generated images, not
  identifiable actual Neo5 staff or partners. Replace them with authorized real
  photographs when available, and confirm rights for all images.
- Check dark/light mode, navigation, free quiz answers and explanation tabs, and
  responsive layout on an actual phone, tablet and desktop. Full device visual
  testing was not completed in the original preview.
- Once launched, update the download and launch wording throughout the website.

## Scope

All artwork and code are provided. No native iOS/Android app, authentication,
payment integration, admin dashboard or medical content database is included.
The static quiz is a demonstration only. The existing email links are not a
substitute for a production feedback management system.
