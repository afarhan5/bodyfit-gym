/**
 * Upscale Decode — Automation #1: Missed Call Text-Back (WhatsApp + SMS)
 * Client: BodyFit Gym (Sheikhpura More, Bailey Rd, opp. Pillar No. 83, Patna)
 * Phone: +91 62004 58577 (062004 58577) | Hours: Open 24 Hours, Mon-Sun
 *
 * Compatible with Node.js / Vercel Serverless / Express + Exotel or Twilio webhooks.
 */

const BUSINESS_NAME = "BodyFit Gym";
const DISPLAY_PHONE = "062004 58577";
const MAPS_LINK = "https://maps.google.com/maps?ftid=0x39ed59c09253e357:0xf18dcd8e2a56da";
const TRIAL_BOOKING_URL = "https://bodyfitgympatna.com/#book-trial";

const MISSED_STATUSES = new Set(["no-answer", "busy", "failed", "canceled"]);

function normalizeIndianPhone(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 10 && /^[6-9]/.test(digits)) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith("0") && /^[6-9]/.test(digits.slice(1))) {
    return `91${digits.slice(1)}`;
  }
  if (digits.length === 12 && digits.startsWith("91") && /^[6-9]/.test(digits.slice(2))) {
    return digits;
  }
  return null;
}

function getIstHour(date = new Date()) {
  const utcMinutes = date.getUTCHours() * 60 + date.getUTCMinutes();
  const istMinutes = (utcMinutes + 330) % 1440;
  return Math.floor(istMinutes / 60);
}

function buildMissedCallMessage(now = new Date()) {
  const istHour = getIstHour(now);
  const lateNightNote =
    istHour >= 22 || istHour < 6
      ? "Our Bailey Road floor is *OPEN 24 HOURS* even right now — our front desk will follow up first thing in the morning if you need fee details!"
      : "Our trainers were assisting members on the floor, so we missed your call.";

  return (
    `Hi! Thanks for calling *${BUSINESS_NAME}* (Sheikhpura More, Bailey Rd, opp. Pillar No. 83, Patna).\n\n` +
    `${lateNightNote}\n\n` +
    `Reply with a number so we can help you right away:\n` +
    `1️⃣ Monthly Membership Fee & Packages (includes Zumba, Yoga, HIIT & MMA)\n` +
    `2️⃣ Women's Safe Zone & Dedicated Lady Trainer Info\n` +
    `3️⃣ 24/7 Weight Training, CrossFit & Personal Training\n` +
    `4️⃣ Book a Free Trial Pass: ${TRIAL_BOOKING_URL}\n\n` +
    `📍 Directions: ${MAPS_LINK}\n` +
    `📞 Front Desk: ${DISPLAY_PHONE}`
  );
}

async function sendWhatsAppCloudMessage(to, body, env = process.env) {
  if (String(env.DRY_RUN).toLowerCase() === "true") {
    return { ok: true, dryRun: true, to, body };
  }

  const phoneNumberId = env.WHATSAPP_PHONE_NUMBER_ID;
  const token = env.WHATSAPP_ACCESS_TOKEN;
  if (!phoneNumberId || !token) {
    throw new Error("Missing WHATSAPP_PHONE_NUMBER_ID or WHATSAPP_ACCESS_TOKEN");
  }

  const response = await fetch(`https://graph.facebook.com/v20.0/${phoneNumberId}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to,
      type: "text",
      text: { body },
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(`WhatsApp API error: ${JSON.stringify(data)}`);
  }
  return { ok: true, dryRun: false, to, providerResponse: data };
}

async function handleMissedCallWebhook(payload, env = process.env, options = {}) {
  const status = String(payload?.CallStatus || payload?.Status || "").toLowerCase();
  if (!MISSED_STATUSES.has(status)) {
    return { handled: false, reason: `Ignored status: ${status || "unknown"}` };
  }

  const callerRaw = payload?.From || payload?.CallFrom || payload?.CallerNumber;
  const to = normalizeIndianPhone(callerRaw);
  if (!to) {
    return { handled: false, reason: "Invalid or non-Indian caller number" };
  }

  if (!options.skipDelay) {
    await new Promise((resolve) => setTimeout(resolve, 20000));
  }

  const message = buildMissedCallMessage(options.now || new Date());
  const delivery = await sendWhatsAppCloudMessage(to, message, env);

  return {
    handled: true,
    status,
    to,
    message,
    delivery,
  };
}

module.exports = {
  normalizeIndianPhone,
  getIstHour,
  buildMissedCallMessage,
  handleMissedCallWebhook,
};
