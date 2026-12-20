/**
 * Upscale Decode — Automation #3: 14-Day Trial & Membership Inquiry Drip Sequence
 * Client: BodyFit Gym (Sheikhpura More, Bailey Rd, Patna)
 * Purpose: Converts fee enquiries and trial visitors into paying monthly members.
 * Stop condition: Automatically halts when CRM/Sheet status changes to "Joined" or "Do Not Contact".
 */

const GYM_PHONE = "062004 58577";
const BOOKING_URL = "https://bodyfitgympatna.com/#book-trial";

function getMembershipDripSequence({ name, program = "Gym Membership + Group Classes", isWomenInquiry = false }) {
  const womenHighlight = isWomenInquiry
    ? "Over 50% of our members are women, and our dedicated *Lady Trainer* + separate ladies space make every session safe and comfortable."
    : "Whether you're a beginner or experienced lifter, our supportive trainers (including coaches like Kartik) guide your form from Day 1.";

  return [
    {
      day: 0,
      label: "Instant Welcome + Package Overview",
      message:
        `Hi ${name}! Thanks for checking out *BodyFit Gym* on Bailey Road (opp. Pillar No. 83). ` +
        `We're *Open 24 Hours (Mon–Sun)* and our monthly packages include *Zumba, Yoga, HIIT, Aerobics & MMA* along with full cardio & strength equipment. ` +
        `Want to drop in for a Free Trial workout? Book here: ${BOOKING_URL}`,
    },
    {
      day: 2,
      label: "Differentiator: Women's Safety / Beginner Support",
      message:
        `Quick note from BodyFit Gym, ${name}! ${womenHighlight} ` +
        `Plus, every machine, mat, and locker room is wiped down constantly so you always train in Patna's cleanest facility.`,
    },
    {
      day: 5,
      label: "Social Proof (4.6★ Across 358 Google Reviews)",
      message:
        `Still deciding on the right gym near Sheikhpura More, ${name}? With *4.6★ across 358 Google reviews*, Patna members choose us for zero-boredom group batches (${program}) and honest pricing. ` +
        `Reply *TOUR* if you want to inspect the floor today!`,
    },
    {
      day: 9,
      label: "24/7 Flexibility Check-In",
      message:
        `Busy college or office hours, ${name}? Because *BodyFit Gym is open 24/7*, you can train at 5:30 AM, afternoon ladies-friendly hours, or late night without rushing. ` +
        `Call/WhatsApp *${GYM_PHONE}* for today's batch timings.`,
    },
    {
      day: 14,
      label: "Final Free Trial Pass Reminder",
      message:
        `Hi ${name}, your complimentary *1-Day Trial & Fitness Consultation* at BodyFit Gym (Bailey Rd, opp. Pillar No. 83) is still open! ` +
        `Reserve your slot in 30 seconds: ${BOOKING_URL}`,
    },
  ];
}

module.exports = {
  getMembershipDripSequence,
};
