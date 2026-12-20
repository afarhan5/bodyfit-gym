/**
 * Upscale Decode — Automation #2: Free Trial Booking & Automated 24h/2h Reminders
 * Client: BodyFit Gym (Sheikhpura More, Bailey Rd, opp. Pillar No. 83, Patna 800014)
 */

const GYM_ADDRESS =
  "BodyFit Gym, Sheikhpura More, Bailey Rd, opposite Pillar No. 83, Mali Tola, Sheikhpura, Patna, Bihar 800014";
const GYM_PHONE = "062004 58577";
const MAPS_LINK = "https://maps.google.com/maps?ftid=0x39ed59c09253e357:0xf18dcd8e2a56da";

function buildBookingConfirmation({ name, program, date, slot }) {
  return (
    `Hi ${name}! Your *Free Trial & Gym Tour* at *BodyFit Gym Patna* is confirmed ✅\n\n` +
    `🏋️ Program: *${program}*\n` +
    `📅 Date: *${date}*\n` +
    `⏰ Time Slot: *${slot}*\n` +
    `📍 Location: ${GYM_ADDRESS}\n` +
    `🗺️ Google Maps: ${MAPS_LINK}\n\n` +
    `Tip: Carry clean indoor sports shoes, a small towel, and a water bottle. ` +
    `Ask at reception for a floor tour or our Lady Trainer if needed. Need to reschedule? Call/WhatsApp *${GYM_PHONE}*.`
  );
}

function createReminderSchedule({ name, program, date, slot }) {
  return [
    {
      offsetHours: -24,
      channel: "whatsapp",
      message:
        `Reminder for tomorrow, ${name}! Your Free Trial (${program}) at *BodyFit Gym, Bailey Road* is scheduled for *${date} (${slot})*. ` +
        `Opposite Pillar No. 83 — Open 24 Hours. Reply RESCHEDULE if your timing changes.`,
    },
    {
      offsetHours: -2,
      channel: "whatsapp",
      message:
        `See you in 2 hours, ${name}! Your *${program}* trial pass at BodyFit Gym (opp. Pillar No. 83, Sheikhpura More) is ready. ` +
        `Map: ${MAPS_LINK} | Desk: ${GYM_PHONE}`,
    },
  ];
}

function buildCalendarEventPayload({ name, phone, program, date, slot, notes = "" }) {
  return {
    summary: `BodyFit Free Trial: ${name} (${program})`,
    location: GYM_ADDRESS,
    description: `Lead Phone: ${phone}\nProgram: ${program}\nPreferred Slot: ${slot}\nNotes: ${notes || "None"}`,
    date,
    slot,
    status: "confirmed",
  };
}

module.exports = {
  buildBookingConfirmation,
  createReminderSchedule,
  buildCalendarEventPayload,
};
