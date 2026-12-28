# Neo5 brand update — 24 Dec 2026

Approved by Sandra (Marketing). Please keep these when you continue the build.

## What changed
1. **Logo** — new lowercase `neo5` wordmark (Medium weight) with the redrawn brain in the "o".
   - `public/images/neo5-approved-wordmark.svg` and `neo5-wordmark.svg` replaced (pure vector, no embedded image).
   - `public/images/neo5-icon.svg` (favicon) replaced with the brain symbol.
   - Header logo is now 104 px wide (about 26 px tall), 94 px on mobile; footer 112 px. Keep it small.
   - Logo `alt` text is now "neo5" (was "NEO5"). Never write NEO5 or Neo 5.
2. **Font** — Poppins replaces Plus Jakarta Sans (`app/site-font.tsx`, `home.css`, `help.css`, `legal.css`).
   - Weights: headings 700, buttons 700, question text 600, body 400–500. 800 is no longer used (too heavy in Poppins).
   - Heading letter-spacing set to about -0.005 to -0.01em; Poppins is wider, so tight tracking looks cramped.
3. **Dark colour** — Ultra Black Navy `#030615` replaces the old dark navies (#070F31, #081130, #06102F, #071230, #050C24, #0A1638, #08183D, #071730, #0D1226). Royal Ink #0E2364 stays for text.
4. **Team photo** — `medical-team-full.webp`, `medical-team-standard.webp`, `medical-team.jpg`: monitor now shows the neo5 logo and "Neo Mode" tab (was eli5 / ELI5).
5. **"Start your neo5 journey"** — the 5 is now full size in running text (`.brand-digit`).

## Not changed (on purpose)
- Reviews section and reviews page: untouched.
- Copy, layout, links and structure: untouched.
- Tagline stays "Easy to understand. Harder to forget."; brand line "Your way of learning."

All CSS edits for Poppins tuning are at the end of `app/(home)/home.css` under the "Neo5 brand update" comment, plus the find-and-replace changes listed above.

## Update 2 (24 Dec 2026)
6. **About page** rewritten with the founder story, what neo5 means (Neocortex, explained like you're 5) and the mission (`app/(home)/about/page.tsx`).
7. **New Contact page** at `/contact` (`app/(home)/contact/page.tsx`), linked in the header, mobile menu and footer. Uses admin@sviconinc.com.
8. **Review heading** is now "What our students are saying" (homepage and /reviews).
9. **neo5 in running text**: the 5 is sized to the lowercase letters (`.brand-digit` 0.78em), like the logo.
10. **Reviews**: no code changed. Sandra asked for the 50 test reviews to stay; whether `NEXT_PUBLIC_NEO5_REVIEW_PREVIEW` is on at launch is the developer's call. The review preview she saw was built with it set to 1.

## Update 3 (24 Dec 2026): no dull navy
11. **Dark mode** surfaces are now near-black instead of navy: sky #070B18 / #0A0F1F, surfaces #0B1020 / #111829, lines #1E2638, soft accent #0A2238, link blue #33BDFF. Base stays #030615.
12. **Ticker strip and "Start your neo5 journey" band** are Ultra Black Navy #030615 in both modes (were #0B2056 / Royal Ink). The cyan glow in the band is toned down (0.45 → 0.18).
13. **Hero photo fade** uses #030615. Royal Ink #0E2364 is now only used for text in light mode.

## Update 4 (24 Dec 2026): FAQ, colour, lean code
14. **Help page removed.** Its questions are merged into the homepage FAQ (`LaunchFAQ` in `neo5-sections.tsx`), which now sits just above "Start your neo5 journey" (`#faq`). Footer: Help and Academic Quality links removed, FAQ link added. "Still have a question? Contact us" links to /contact.
15. **Colour:** dark areas use a brighter royal navy instead of black or dull navy: dark-mode page #071440, sections #0A1A52 / #0D2160, cards #0C1D58 / #12296F, lines #24409A; ticker strip #0B2470; closing band #0A1F66 with the cyan glow restored. Hero photo fade stays #030615.
16. **Lean code:** removed 5 unused components (closing-quote, departments, exams, highlights, learning-science) and the (help) route + help.css. `home.css` cleaned with PurgeCSS (unused rules removed) and compacted to one rule per line: 1,973 → ~450 lines, 50 KB → ~37 KB. Visual output unchanged.
17. **Phone view:** nothing was added to the site for this. The preview link wraps the site in a separate viewer; the site itself is untouched.

## Update 5 (24 Dec 2026): crisper text
18. **Text colours** were washed out. Light mode: headings/ink #0A1B52, body #26365F, small text #4A5F8C. Dark mode: headings #FFFFFF, body #E4ECFF, small text #B8C8F0; text on navy bands #FFFFFF / #DCE6FF.
