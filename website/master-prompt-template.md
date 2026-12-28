# Upscale Decode — Reusable Client Website & Automation Master Prompt

Copy and fill in the bracketed `[INSERT ...]` client details below to generate a complete, production-ready local business website, custom visual assets, 3–5 revenue automations, automated verification tests, Starter/Growth proposal, GitHub repository, and live Vercel deployment.

---

```markdown
Build a complete, production-ready website, automation suite, proposal blueprint, automated verification suite, and live deployment for a new **Upscale Decode** client using the details below.

=== CLIENT DETAILS ===
- Business Name: [INSERT BUSINESS NAME]
- Industry / Niche: [INSERT INDUSTRY / NICHE]
- Full Address & Landmark: [INSERT FULL STREET ADDRESS, LANDMARK, CITY, STATE, PINCODE]
- Catchment / Service Areas: [INSERT LOCAL NEIGHBORHOODS / CITIES]
- Phone & WhatsApp: [INSERT PHONE NUMBER]
- Operating Hours: [INSERT DAYS & HOURS]
- Google Rating & Review Count: [INSERT RATING ★ (COUNT REVIEWS)]
- Google Maps Link: [INSERT GOOGLE MAPS URL]
- Core Products / Services (6–12 items): [LIST ALL SERVICES]
- Top Differentiators (3–4 real proof points): [LIST DIFFERENTIATORS]
- Real Customer Reviews to Feature: [PASTE 6–9 VERIFIED REVIEWS]
- Pricing Model: [Enquire for Price / Booking-Based / Fixed Packages]
- Brand Color Theme & Mood: [e.g. Dark Obsidian + Electric Volt / Warm Charcoal + Gold / Clean Teal + Slate]
- Deployment Target: GitHub ([INSERT GITHUB USERNAME]/[INSERT REPO SLUG]) + Vercel (`outputDirectory: "website"`)

=== REQUIRED PROJECT ARCHITECTURE ===
Create the project inside the workspace root with this exact structure:
1. `website/` — Mobile-first, SEO-optimized responsive static site (`index.html`, `styles.css`, `app.js`, `robots.txt`, `sitemap.xml`, `images/`) ready for Vercel or 1:1 CMS (WordPress/Elementor/Framer) handoff.
2. `automations/` — 3 to 5 revenue-plugging client automations selected by niche priority logic (`#1` Missed Call Text-Back, `#2` Booking & 24h/2h Reminders, `#4` Google Review Engine n8n JSON, `#3` Lead/Trial Drip Sequence, `#6` 24/7 AI Concierge Prompt, or `#8`/`#9`/`#10` where relevant), each with both **Code-based** and **No-Code/CMS (n8n/GoHighLevel)** instructions.
3. `tests/verify-site.js` & `package.json` — Automated Node verification validating required files, SEO meta tags, valid JSON-LD `@graph`, local image paths, responsive CSS breakpoints, zero unfilled placeholders, and dry-run execution of all automation modules.
4. `PROPOSAL_AND_BLUEPRINT.md`, `README.md`, and `MASTER_PROMPT_TEMPLATE.md` — Executive leak diagnosis, CMS vs. Next.js foundation rationale, zero-placeholder filled Master Prompt, automation setup guide, **Starter (Build First)** vs. **Growth (Upsell Later)** pricing quote in INR/USD, plus a downloadable `.md` copy at `website/master-prompt-template.md`.
5. `vercel.json`, `.gitignore`, and `server.ps1` — `vercel.json` configured with `"buildCommand": ""`, `"outputDirectory": "website"`, `"cleanUrls": true`, and `"Content-Disposition": "attachment"` headers for `/master-prompt-template.md`; `server.ps1` serving `website/` with `Cache-Control: no-store, no-cache, must-revalidate` for local Windows preview.

=== NON-NEGOTIABLE UI, UX & RESPONSIVENESS STANDARDS ===
1. **Visual Assets & Brand Lockup:**
   - Generate a bespoke minimalist geometric vector logo emblem saved to `website/images/brand-logo.jpg` plus 3–4 photorealistic 16:9 section photos in `website/images/` (no text or watermarks in photos).
   - Pair the logo with a seamless two-tone `Barlow Condensed` (700/800) brand wordmark in both navbar and footer (zero gap inside compound brand names, accent color on secondary word).
2. **Clean Sticky Header & Zero-Gap Navigation:**
   - Keep the header clean: **no** upper utility/announcement bar above the navbar, **no** address/hours clutter under the navbar brand name, and **no** fixed mobile bottom CTA bar blocking screen space.
   - Add `scroll-margin-top` matching the exact sticky header height and smooth JS offset scrolling (`extraOffset = 0`) on every nav, footer, and anchor link so clicking any link lands flush at the top of the target section with zero gap from the previous section peeking beneath the header.
3. **Balanced Mid-Centered Hero Section:**
   - Center-align the hero trust badge, H1, lead copy, primary CTAs, and 4 trust chips above a centered 2-column visual + quick-callback card.
   - Tune desktop H1 sizing (`clamp(...)`) and intentional desktop line break so the headline sits cleanly in 2 balanced lines on laptop/desktop (no single orphan word wrapping onto a 3rd line).
4. **Filterable Services With Auto-Scroll:**
   - Include category filter tabs for all services. Clicking any filter tab (or footer service link) must filter the cards AND smoothly scroll directly to the matching services.
   - Clicking `Book` / `Enquire` on any service card must pre-select that service in the booking form and scroll smoothly to `#book-trial` / `#book`.
5. **Interactive Estimator / Track Finder:**
   - Include a 60-second interactive plan/cost/goal finder that dynamically outputs a tailored recommendation and a pre-filled WhatsApp enquiry URL (`https://wa.me/...`).
6. **Compact Motion-Scroll Reviews Carousel:**
   - Build a horizontal auto-gliding review carousel (`3` cards on desktop `>=1024px`, `2` on tablet `>=640px`, `1` full-width card on mobile `<640px`) that pauses on hover/touch and supports touch swipe.
   - Place `<`, pagination dots, and `>` controls neatly in a bar *below* the carousel viewport so mobile cards retain 100% width without squeezing text into tall elongated columns.
   - Each card displays 5 stars, concise quote, divider, author + context, and a green `✓ Verified` badge.
7. **Responsive Forms, `<select>` Inputs, Maps & Contact Buttons:**
   - Enforce `min-width: 0; max-width: 100%;` on all CSS Grid form tracks and `appearance: none` + custom SVG chevron + `padding-right: 40px` + `text-overflow: ellipsis` + explicit dark/light `<option>` colors on all `<select>` elements.
   - Validate 10-digit Indian/local phone numbers cleanly and wire optional webhook dispatch + instant WhatsApp confirmation link.
   - Wrap embedded Google Maps `<iframe>` inside a fixed-height `position: relative` container with `position: absolute; inset: 0; width: 100%; height: 100%;` and omit `loading="lazy"` so maps never clip on mobile.
   - Stack contact action buttons (`Call` / `Directions`) cleanly as full-width single-column on mobile (`<640px`) and 2-column on `>=640px`, with inline SVG icons next to Phone, WhatsApp, Map, and Booking links.
8. **Closed-by-Default FAQs & Centered Agency Attribution Footer:**
   - All FAQ accordion items must start collapsed (`aria-expanded="false"`, `+` icon) on initial load.
   - End the footer with a centered 3-line attribution block:
     `© [INSERT BUSINESS NAME].`
     `All rights reserved.`
     `Made By - Upscale Decode Company` (underlined sky-blue link to `https://www.upscaledecode.com`, `target="_blank" rel="noopener"`).
9. **Technical SEO & Verification Before Launch:**
   - Include complete `<title>`, meta description, canonical URL, Open Graph, Twitter Card, geo meta tags, and valid `application/ld+json` `@graph` (`LocalBusiness` / niche Schema + `AggregateRating` + `FAQPage`), plus `robots.txt` and `sitemap.xml`.
   - Zero unfilled bracketed placeholders anywhere in HTML, automations, or proposal.
   - Run `node --check website/app.js` and `node tests/verify-site.js` until 100% passing, then initialize Git, push to GitHub, deploy to Vercel (`--prod`), and verify live HTTP `200 OK` responses on `/`, CSS, and image assets.
```
