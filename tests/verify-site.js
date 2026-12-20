const assert = require("assert");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const websiteDir = path.join(root, "website");
const automationsDir = path.join(root, "automations");

async function run() {
  // 1. Verify required deliverables exist and are non-empty
  const requiredFiles = [
    "website/index.html",
    "website/styles.css",
    "website/app.js",
    "website/robots.txt",
    "website/sitemap.xml",
    "website/images/bodyfit-logo.jpg",
    "website/images/hero-gym.jpg",
    "website/images/group-classes.jpg",
    "website/images/personal-training.jpg",
    "website/images/womens-fitness-yoga.jpg",
    "automations/01-missed-call-textback.js",
    "automations/02-trial-booking-reminders.js",
    "automations/03-membership-drip-sequence.js",
    "automations/04-review-reputation-n8n.json",
    "automations/06-ai-fitness-concierge-prompt.txt",
    "PROPOSAL_AND_BLUEPRINT.md",
    "README.md",
  ];

  for (const rel of requiredFiles) {
    const full = path.join(root, rel);
    assert(fs.existsSync(full), `Missing required file: ${rel}`);
    assert(fs.statSync(full).size > 0, `Empty file: ${rel}`);
  }

  // 2. Verify HTML SEO, JSON-LD, local images, and zero placeholders
  const html = fs.readFileSync(path.join(websiteDir, "index.html"), "utf8");
  assert(html.includes('<meta name="viewport" content="width=device-width, initial-scale=1.0"'), "Missing responsive viewport meta");
  assert(html.includes('<meta name="description"'), "Missing meta description");
  assert(html.includes('<link rel="canonical"'), "Missing canonical link");
  assert(html.includes("BodyFit Gym"), "Missing client name");
  assert(html.includes("062004 58577"), "Missing client phone");
  assert(html.includes("Pillar No. 83"), "Missing Bailey Road landmark");
  assert(html.includes("Open 24 Hours"), "Missing 24-hour operating hours");

  // Verify requested UI removals & additions
  assert(!html.includes('class="top-bar"'), "Top upper bar should be removed");
  assert(!html.includes('class="mobile-action-bar"'), "Mobile sticky bottom bar should be removed");
  assert(!html.includes("Bailey Road · Patna · 24/7"), "Nav subtitle should be removed");
  assert(!html.includes("50%+ Female Members"), "50%+ Female Members sentence should be removed from hero");
  assert(!html.includes('class="faq-item is-open"'), "FAQs must start closed by default");
  assert(html.includes("./images/bodyfit-logo.jpg"), "Missing BodyFit Gym logo image");
  assert(html.includes('id="review-carousel"'), "Missing motion review carousel");
  assert(html.includes('href="https://www.upscaledecode.com"'), "Missing Upscale Decode Company link");
  assert(html.includes("Upscale Decode Company"), "Missing Upscale Decode Company footer credit");
  assert(html.includes('class="contact-icon"'), "Missing SVG contact icons");

  const ldMatch = html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/);
  assert(ldMatch, "Missing JSON-LD structured data");
  const ldJson = JSON.parse(ldMatch[1]);
  assert(Array.isArray(ldJson["@graph"]) && ldJson["@graph"].length >= 2, "JSON-LD @graph incomplete");
  const bizNode = ldJson["@graph"][0];
  assert.strictEqual(bizNode.aggregateRating.ratingValue, "4.6");
  assert.strictEqual(bizNode.aggregateRating.reviewCount, "358");

  const imgMatches = [...html.matchAll(/src="(\.\/images\/[^"]+)"/g)];
  assert(imgMatches.length >= 5, "Expected at least 5 local image references (including logo)");
  for (const m of imgMatches) {
    const imgPath = path.join(websiteDir, m[1]);
    assert(fs.existsSync(imgPath), `Broken image reference: ${m[1]}`);
  }

  const placeholderRegex = /\[INSERT [^\]]+\]|\[CITY\]|\[PHONE\]|\[BUDGET\]|\[ADDRESS[^\]]*\]|\[INDUSTRY[^\]]*\]|\[DIFFERENTIATOR[^\]]*\]/i;
  assert(!placeholderRegex.test(html), "Unfilled placeholder found in index.html");
  const proposal = fs.readFileSync(path.join(root, "PROPOSAL_AND_BLUEPRINT.md"), "utf8");
  assert(!placeholderRegex.test(proposal), "Unfilled placeholder found in PROPOSAL_AND_BLUEPRINT.md");

  // 3. Verify CSS responsiveness breakpoints, scroll offset & form select fixes
  const css = fs.readFileSync(path.join(websiteDir, "styles.css"), "utf8");
  assert(css.includes("@media (min-width: 640px)"), "Missing 640px breakpoint");
  assert(css.includes("@media (min-width: 768px)"), "Missing 768px breakpoint");
  assert(css.includes("@media (min-width: 1024px)"), "Missing 1024px breakpoint");
  assert(!css.includes(".mobile-action-bar"), "Old mobile action bar CSS should be removed");
  assert(css.includes("scroll-margin-top"), "Missing sticky-header scroll-margin-top");
  assert(css.includes("select.input-control"), "Missing responsive select input styles");
  assert(css.includes(".carousel-track"), "Missing review carousel styles");

  // 4. Verify automation modules execute cleanly
  const missedCall = require(path.join(automationsDir, "01-missed-call-textback.js"));
  assert.strictEqual(missedCall.normalizeIndianPhone("062004 58577"), "916200458577");
  const dryResult = await missedCall.handleMissedCallWebhook(
    { CallStatus: "no-answer", From: "9835012345" },
    { DRY_RUN: "true" },
    { skipDelay: true }
  );
  assert.strictEqual(dryResult.handled, true);
  assert.strictEqual(dryResult.to, "919835012345");
  assert(dryResult.message.includes("BodyFit Gym"));

  const ignoredResult = await missedCall.handleMissedCallWebhook(
    { CallStatus: "completed", From: "9835012345" },
    { DRY_RUN: "true" },
    { skipDelay: true }
  );
  assert.strictEqual(ignoredResult.handled, false);

  const booking = require(path.join(automationsDir, "02-trial-booking-reminders.js"));
  const confirmMsg = booking.buildBookingConfirmation({
    name: "Priya",
    program: "Women's Safe Fitness & Lady Trainer",
    date: "2026-12-20",
    slot: "Morning / Daytime (9:00 AM - 4:00 PM)",
  });
  assert(confirmMsg.includes("Pillar No. 83"));
  assert.strictEqual(
    booking.createReminderSchedule({
      name: "Priya",
      program: "Zumba & Yoga",
      date: "2026-12-20",
      slot: "10:00 AM",
    }).length,
    2
  );

  const drip = require(path.join(automationsDir, "03-membership-drip-sequence.js"));
  const sequence = drip.getMembershipDripSequence({
    name: "Anjali",
    program: "Zumba, Yoga & HIIT",
    isWomenInquiry: true,
  });
  assert.strictEqual(sequence.length, 5);
  assert(sequence[1].message.includes("Lady Trainer"));

  const n8nJson = JSON.parse(fs.readFileSync(path.join(automationsDir, "04-review-reputation-n8n.json"), "utf8"));
  assert(Array.isArray(n8nJson.nodes) && n8nJson.nodes.length === 4, "Expected 4 nodes in n8n workflow");

  const conciergePrompt = fs.readFileSync(path.join(automationsDir, "06-ai-fitness-concierge-prompt.txt"), "utf8");
  assert(conciergePrompt.includes("062004 58577"), "Concierge prompt missing phone number");
  assert(conciergePrompt.includes("Lady Trainer"), "Concierge prompt missing Lady Trainer detail");

  console.log("ALL VERIFICATION CHECKS PASSED (Updated UI, Logo, Carousel, Forms, Smooth Scroll & 5 Automations).");
}

run().catch((err) => {
  console.error("VERIFICATION FAILED:", err);
  process.exit(1);
});
