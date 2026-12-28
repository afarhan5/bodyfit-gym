# Upscale Decode — Reusable Gym & Fitness Center Master Prompt

Copy and fill in the bracketed `[INSERT ...]` details below to build a complete, production-ready **24/7 Gym / Fitness Center** website, custom gym photography & logo, 5 gym revenue automations, automated tests, Starter/Growth proposal, downloadable `.md` files, GitHub repository, and live Vercel deployment.

---

```markdown
Build a complete, SEO-optimized, fully responsive **Gym & Fitness Center** website, revenue automation stack, client proposal blueprint, automated verification suite, downloadable `.md` files, and live deployment for an **Upscale Decode** client using the details below.

=== GYM CLIENT DETAILS ===
- Gym Name: [INSERT GYM NAME]
- City & Exact Address / Landmark: [INSERT STREET ADDRESS, LANDMARK, CITY, STATE, PINCODE]
- Catchment Neighborhoods: [INSERT NEARBY AREAS / ROADS]
- Phone & WhatsApp: [INSERT PHONE NUMBER]
- Operating Hours: [e.g. Open 24 Hours · Monday to Sunday / 5:00 AM – 10:00 PM]
- Google Maps Rating & Reviews: [INSERT RATING ★ (COUNT REVIEWS)]
- Google Maps URL: [INSERT GOOGLE MAPS LINK]
- Gym Services & Classes (6–12 items): [e.g. Weight Training, Cardio & Athletic Zone, CrossFit, HIIT, Zumba, Yoga, Aerobics, MMA Conditioning, Personal Training, Private Lessons, Lady Trainer, Nutrition Consulting]
- Key Gym Differentiators (3–4 items): [e.g. 24/7 Access, Dedicated Lady Trainer & Separate Ladies Space, Spotless Sanitized Equipment & Locker Rooms, All-Inclusive Group Classes in Monthly Plans, Supportive Coaches]
- Real Member Reviews (6–9 quotes): [PASTE REAL GOOGLE REVIEWS WITH AUTHOR NAMES]
- Pricing Model: [Enquire for Price / Free Trial Booking-Based / Monthly & PT Packages]
- Brand Colors: [e.g. Obsidian (#0B0E13) + Electric Volt (#C8F135) + Burnt Amber (#FF6B2C)]
- Deployment Target: GitHub ([INSERT GITHUB USERNAME]/[INSERT REPO SLUG]) + Vercel (`outputDirectory: "website"`)

=== REQUIRED PROJECT STRUCTURE ===
1. `website/` — Mobile-first, SEO-ready static build (`index.html`, `styles.css`, `app.js`, `robots.txt`, `sitemap.xml`, `images/`) ready for Vercel or WordPress/Elementor/Framer CMS port.
2. `automations/` — 5 gym-specific revenue automations with both **Code-based (Node/Serverless)** and **No-Code (n8n/GoHighLevel)** setup instructions:
   - `01-missed-call-textback.js` (**#1 Missed Call Text-Back**): Exotel/Twilio webhook → 20s wait → IST business/late-night hours check → 4-option WhatsApp reply (Monthly Fees, Women's Safe Zone & Lady Trainer, Gym & Class Timings, Free Trial Link).
   - `02-trial-booking-reminders.js` (**#2 Free Trial Booking & 24h/2h Reminders**): Google Calendar payload + `-24h` and `-2h` WhatsApp reminders with landmark Google Maps link.
   - `03-membership-drip-sequence.js` (**#3 14-Day Trial & Fee Inquiry Drip**): Days 0, 2, 5, 9, 14 WhatsApp nurture highlighting hygiene, women's safety/coaching, 24/7 access, and Google review proof (halts on `"Joined"`).
   - `04-review-reputation-n8n.json` (**#4 Automated Google Review Engine**): Importable 4-node n8n workflow triggered at 30-Day Active member milestone → 24h wait → direct Google Maps review link.
   - `06-ai-fitness-concierge-prompt.txt` (**#6 24/7 AI WhatsApp & Web Fitness Concierge**): System prompt + structured JSON lead schema (`fitness_goal`, `preferred_shift`, `lady_trainer_requested`, `wants_free_trial`).
   *(Include optional `#9 Membership Renewal & UPI Payment Reminder` add-on in the Growth tier.)*
3. `tests/verify-site.js` & `package.json` — Automated Node checks verifying all files, SEO meta tags, valid `ExerciseGym` + `HealthClub` + `FAQPage` JSON-LD, responsive breakpoints, image links, zero unfilled placeholders, and dry-run tests for all 5 automation modules.
4. `.md` Documentation Deliverables:
   - `PROPOSAL_AND_BLUEPRINT.md` — Revenue leak diagnosis, CMS foundation pick, zero-placeholder filled Master Prompt, automation guides, and **Starter (Build First)** vs. **Growth (Upsell Later)** pricing quote in INR/USD + ROI math.
   - `README.md` — Project overview and local/test commands.
   - `GYM_MASTER_PROMPT_TEMPLATE.md` & downloadable `website/gym-master-prompt-template.md`.
5. `vercel.json`, `.gitignore`, and `server.ps1` — `vercel.json` with `"buildCommand": ""`, `"outputDirectory": "website"`, `"cleanUrls": true`, and `"Content-Disposition": "attachment"` download headers for `/gym-master-prompt-template.md`; `server.ps1` with `Cache-Control: no-store`.

=== BESPOKE GYM ASSETS & UI DESIGN RULES ===
1. **Logo & Custom Gym Photography:**
   - Generate a sharp minimalist geometric gym logo emblem (`website/images/brand-logo.jpg`) and 4 realistic 16:9 gym photos in `website/images/`: `hero-gym.jpg` (strength/cardio floor), `group-classes.jpg` (Zumba/HIIT/Aerobics class), `personal-training.jpg` (trainer coaching free weights), and `womens-fitness-yoga.jpg` (women's safe fitness & yoga zone). Zero text/watermarks.
   - Pair the logo with a seamless two-tone `Barlow Condensed` (700/800) brand wordmark in header and footer (zero spacing inside compound gym names like `BODYFIT`).
2. **Header, Navigation & Zero-Gap Scrolling:**
   - Clean sticky header with **no** upper utility/announcement bar, **no** address/24-7 sublabel in navbar, and **no** mobile sticky bottom action bar.
   - Use `scroll-margin-top` matching exact header height + smooth JS scrolling (`extraOffset = 0`) so clicking any nav, footer, or anchor link aligns flush with zero gap peeking above.
3. **Mid-Centered Gym Hero + Quick Fee Callback:**
   - Centered rating badge, 2-line laptop/desktop H1 (no single orphan word on line 3), centered lead copy, `Book Free Trial Pass` + `WhatsApp Membership Fees` CTAs, and 4 trust chips above a centered 2-column image + callback card.
4. **Filterable 10-Service Gym Directory + Auto-Scroll:**
   - Filter tabs (`All Programs`, `Strength & Cardio`, `Zumba, HIIT & Group`, `Women & Yoga`, `PT & Nutrition`) that filter cards AND smoothly auto-scroll directly to the matching services (also triggered by footer service links). Each card's `Book Trial` button pre-selects that program in `#book-trial`.
5. **Interactive 60-Second Goal & Membership Track Finder:**
   - Pill selectors for Fitness Goal (Fat Loss / Muscle / Women's Safe Fitness / CrossFit & MMA), Preferred Shift (Early Morning / Daytime / Evening / Late Night 24/7), and Coaching Support (Group / 1-on-1 PT / PT + Nutrition) generating a live recommendation + pre-filled WhatsApp quote button.
6. **Compact Auto-Gliding Google Reviews Carousel:**
   - Horizontal sliding carousel (`3` cards desktop, `2` tablet, `1` full-width mobile) with pause on hover/touch and swipe support; place `<`, dots, and `>` controls below the viewport so mobile cards stay wide and compact rather than tall/elongated.
   - Cards show 5 blue stars, quote, divider, member name + category, and green `✓ Verified` badge.
7. **Responsive Forms, Full-Bleed Mobile Map & Closed FAQs:**
   - Fix CSS Grid `min-width: 0` and custom `<select>` styling (`appearance: none`, SVG arrow, dark/light `<option>` colors) so dropdowns never clip or overflow on 320px+ screens.
   - Wrap Google Maps `<iframe>` in a fixed-height `position: relative` container (`position: absolute; inset: 0; width: 100%; height: 100%;`, no `loading="lazy"`) so the map fills 100% width/height on mobile.
   - Responsive `Call` + `Get Directions` buttons (1-column stacked on mobile, 2-column on tablet/desktop) with SVG icons in both contact section and footer.
   - All FAQ items collapsed by default (`aria-expanded="false"`).
8. **Footer Attribution, SEO & Live Deployment:**
   - Centered 3-line footer credit: `© [INSERT GYM NAME].` / `All rights reserved.` / `Made By - Upscale Decode Company` (linked to `https://www.upscaledecode.com`).
   - Full `ExerciseGym` + `HealthClub` + `FAQPage` JSON-LD, Open Graph, geo tags, `robots.txt`, and `sitemap.xml`.
   - Run `node --check website/app.js` and `node tests/verify-site.js`, commit to GitHub, deploy to Vercel (`--prod`), and verify live HTTP `200 OK` responses on `/`, CSS, images, and the downloadable `.md` prompt link.
```
