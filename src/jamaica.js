// POST /api/jamaica: the "Jamaica excursions with Chris" request form.
//
// A guest asks for a guided day in Ocho Rios or Montego Bay. The request is emailed
// to Chris (the local guide Brent recommends), BCC Brent, with Reply-To set to the
// guest so Chris answers them directly, and the guest gets a short confirmation.
// No prices are quoted anywhere. Nothing is stored.
//
// Env: JAMAICA_TO_EMAIL (secret, Chris's address, kept out of the public repo),
// QUOTE_FROM (existing verified sender), QUOTE_NOTIFY_TO (existing, used as BCC),
// RESEND_API_KEY (existing secret), JAMAICA_DRY_RUN (anything but "false" means
// DRY RUN: log the emails, send nothing), JAMAICA_CHRIS_PHONE (optional).
// Pure logic is exported so it can be tested without a Worker.

export const PORTS = ["Ocho Rios", "Montego Bay"];

export const EXCURSIONS = [
  "Blue Hole Adventure",
  "White River Tubing",
  "Dunn's River Falls",
  "Horseback Riding",
  "Bob Marley Tour",
  "Green Grotto Caves",
  "Parasailing",
  "Rafting",
  "Sightseeing Tour",
  "I would like to discuss options",
];

export const LIMITS = { name: 100, email: 254, phone: 30, ship: 100, ages: 150, notes: 2000, guestsMax: 30 };

const MIN_FILL_MS = 1500; // a human cannot finish this form faster than this

// ---------- helpers ----------

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// One line only: no CR, LF or tabs, so a value can never break out of a header.
function oneLine(value, max) {
  return String(value == null ? "" : value).replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

function text(value, max) {
  // Multi-line text: normalise newlines, strip other control characters.
  return String(value == null ? "" : value)
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);
}

function isoDay(ms) {
  return new Date(ms).toISOString().slice(0, 10);
}

function validDate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

const EMAIL_RE = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/;
const PHONE_RE = /^[0-9+().\-\s]{5,30}$/;

// ---------- validation ----------

export function validate(input, nowMs) {
  const errors = {};
  const clean = {};
  const src = input && typeof input === "object" ? input : {};

  clean.name = oneLine(src.name, LIMITS.name);
  if (!clean.name) errors.name = "Please enter your name.";

  clean.email = oneLine(src.email, LIMITS.email).toLowerCase();
  if (!clean.email) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(clean.email)) errors.email = "That email does not look right. Please check it.";

  clean.phone = oneLine(src.phone, LIMITS.phone);
  if (clean.phone && !PHONE_RE.test(clean.phone)) errors.phone = "Use digits, spaces and + ( ) - only.";

  clean.ship = oneLine(src.ship, LIMITS.ship);

  clean.date = oneLine(src.date, 10);
  if (!clean.date) errors.date = "Please choose the date you will be in port.";
  else if (!validDate(clean.date)) errors.date = "Please choose a real date.";
  else {
    const earliest = isoDay(nowMs - 24 * 60 * 60 * 1000); // one day of slack for time zones
    const latest = isoDay(nowMs + 800 * 24 * 60 * 60 * 1000);
    if (clean.date < earliest) errors.date = "That date has already passed. Please choose a date in port that is still ahead.";
    else if (clean.date > latest) errors.date = "That date is too far ahead. Please check the year.";
  }

  clean.port = oneLine(src.port, 40);
  if (!clean.port) errors.port = "Please choose your port.";
  else if (!PORTS.includes(clean.port)) errors.port = "Please choose Ocho Rios or Montego Bay.";

  const guestsRaw = String(src.guests == null ? "" : src.guests).trim();
  clean.guests = guestsRaw;
  if (!guestsRaw) errors.guests = "Please enter the number of guests.";
  else if (!/^\d{1,3}$/.test(guestsRaw) || Number(guestsRaw) < 1 || Number(guestsRaw) > LIMITS.guestsMax) {
    errors.guests = "Please enter a number of guests from 1 to " + LIMITS.guestsMax + ".";
  } else clean.guests = String(Number(guestsRaw));

  clean.ages = oneLine(src.ages, LIMITS.ages);

  clean.excursion = oneLine(src.excursion, 60);
  if (!clean.excursion) errors.excursion = "Please choose an excursion.";
  else if (!EXCURSIONS.includes(clean.excursion)) errors.excursion = "Please choose an excursion from the list.";

  clean.notes = text(src.notes, LIMITS.notes);

  // The guest must tick the box confirming they read the notice (booking directly with Chris,
  // not affiliated with Brent or Cruises Tours and Travel, release of liability).
  clean.agreed = src.agree === true || src.agree === "true" || src.agree === "yes";
  if (!clean.agreed) errors.agree = "Please tick the box to confirm you have read the notice.";

  return { ok: Object.keys(errors).length === 0, errors, clean };
}

// ---------- email content ----------

function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return days[dow] + ", " + months[m - 1] + " " + d + ", " + y;
}

function rows(clean) {
  return [
    ["Name", clean.name],
    ["Email", clean.email],
    ["Phone or WhatsApp", clean.phone || "Not given"],
    ["Ship", clean.ship || "Not given"],
    ["Date in port", formatDate(clean.date)],
    ["Port", clean.port],
    ["Number of guests", clean.guests],
    ["Ages of children", clean.ages || "None given"],
    ["Excursion", clean.excursion],
    ["Anything else", clean.notes || "Nothing added"],
    ["Notice accepted", "Yes, the guest ticked the box to confirm they are booking directly with Chris Jamaica Tours and read the Important notice (mvascruisedeals.com/jamaica-excursions/terms/)"],
  ];
}

export function buildChrisEmail(clean) {
  const subject = "Jamaica excursion request from " + oneLine(clean.name, 80) + " (Referred by Brent Beasley)";
  const list = rows(clean);
  const textBody =
    "New Jamaica excursion request\n" +
    "Referred by Brent Beasley\n\n" +
    list.map(([k, v]) => k + ": " + v).join("\n") +
    "\n\nReply to this email to answer " + clean.name + " directly.\n" +
    "Referred by Brent Beasley\n";
  const htmlRows = list
    .map(
      ([k, v]) =>
        '<tr><td style="padding:6px 14px 6px 0;color:#555;vertical-align:top;white-space:nowrap"><strong>' +
        escapeHtml(k) +
        '</strong></td><td style="padding:6px 0;vertical-align:top">' +
        escapeHtml(v).replace(/\n/g, "<br>") +
        "</td></tr>"
    )
    .join("");
  const html =
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#1b1b1b;max-width:620px">' +
    '<p style="margin:0 0 4px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#0b6a70"><strong>Referred by Brent Beasley</strong></p>' +
    '<h2 style="margin:0 0 14px;font-size:20px">New Jamaica excursion request</h2>' +
    '<table style="border-collapse:collapse;font-size:15px">' + htmlRows + "</table>" +
    '<p style="margin:18px 0 0;color:#555">Reply to this email to answer ' + escapeHtml(clean.name) + " directly.</p>" +
    '<p style="margin:6px 0 0"><strong>Referred by Brent Beasley</strong></p></div>';
  return { subject, text: textBody, html };
}

export function buildClientEmail(clean) {
  const subject = "Your Jamaica excursion request (Referred by Brent Beasley)";
  const recap = clean.excursion + " in " + clean.port + " on " + formatDate(clean.date) + " for " + clean.guests + (clean.guests === "1" ? " guest" : " guests");
  const textBody =
    "Thanks! Chris will contact you directly about your Jamaica excursion. Referred by Brent Beasley.\n\n" +
    "Your request: " + recap + ".\n";
  const html =
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;color:#1b1b1b;max-width:560px">' +
    "<p>Thanks! Chris will contact you directly about your Jamaica excursion. Referred by Brent Beasley.</p>" +
    '<p style="color:#555;font-size:14px">Your request: ' + escapeHtml(recap) + ".</p></div>";
  return { subject, text: textBody, html };
}

// ---------- delivery ----------

const DEFAULT_PHONE = "876-441-3216";

function isDryRun(env) {
  return String(env.JAMAICA_DRY_RUN == null ? "true" : env.JAMAICA_DRY_RUN).trim().toLowerCase() !== "false";
}

async function deliver(message, env, fetchImpl, log) {
  if (isDryRun(env)) {
    log("[JAMAICA DRY RUN] email not sent. Would send: " + JSON.stringify(message, null, 2));
    return;
  }
  if (!env.RESEND_API_KEY) throw new Error("RESEND_API_KEY is not set");
  const res = await fetchImpl("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify(message),
  });
  if (!res.ok) {
    let detail = "";
    try { detail = await res.text(); } catch (e) { /* ignore */ }
    throw new Error("Resend refused the email: HTTP " + res.status + " " + detail.slice(0, 300));
  }
}

// ---------- the whole request ----------

const failText = (phone) =>
  "Sorry, your request did not go through. Please try again in a minute, or call or text Chris at " + phone + ".";

// guard(kind, key) resolves true when the caller should be refused (see throttled in worker.js).
export async function processSubmission({ body, ip, env, fetchImpl, guard, nowMs, log }) {
  const say = log || (() => {});
  const phone = env.JAMAICA_CHRIS_PHONE || DEFAULT_PHONE;

  // 1. Honeypot and timing: pretend it worked so bots learn nothing.
  const b = body && typeof body === "object" ? body : {};
  if (typeof b.company_website === "string" && b.company_website.trim() !== "") {
    say("[jamaica spam] honeypot filled, dropped");
    return { status: 200, body: { ok: true } };
  }
  const t = Number(b.t);
  if (Number.isFinite(t) && t > 0 && nowMs - t < MIN_FILL_MS) {
    say("[jamaica spam] submitted too fast, dropped");
    return { status: 200, body: { ok: true } };
  }

  // 2. Validate first, so a typo never uses up the rate-limit slot.
  const v = validate(b, nowMs);
  if (!v.ok) return { status: 400, body: { ok: false, errors: v.errors } };

  // 3. Rate limit: a repeat of the same request within a minute is a double click,
  //    and one request per connection every 20 seconds stops a script.
  if (guard) {
    if (await guard("jamaica-email-" + v.clean.email, 60)) return { status: 200, body: { ok: true, repeat: true } };
    if (await guard("jamaica-ip-" + ip, 20)) {
      return { status: 429, body: { ok: false, error: "Please wait a moment and try again, or call or text Chris at " + phone + ".", phone } };
    }
  }

  // 4. Configuration check.
  if (!env.JAMAICA_TO_EMAIL || !env.QUOTE_FROM) {
    say("[jamaica config] JAMAICA_TO_EMAIL or QUOTE_FROM is not set");
    return { status: 500, body: { ok: false, error: failText(phone), phone } };
  }

  // 5. Email Chris (BCC Brent, reply goes to the guest).
  const chris = buildChrisEmail(v.clean);
  const toChris = {
    from: env.QUOTE_FROM,
    to: [env.JAMAICA_TO_EMAIL],
    reply_to: v.clean.email,
    subject: chris.subject,
    text: chris.text,
    html: chris.html,
  };
  if (env.QUOTE_NOTIFY_TO) toChris.bcc = [env.QUOTE_NOTIFY_TO];
  try {
    await deliver(toChris, env, fetchImpl, say);
  } catch (e) {
    say("[jamaica send failed] " + (e && e.message ? e.message : e));
    return { status: 502, body: { ok: false, error: failText(phone), phone } };
  }

  // 6. Confirmation to the guest. A failure here does not undo the request to Chris.
  const conf = buildClientEmail(v.clean);
  const toClient = {
    from: env.QUOTE_FROM,
    to: [v.clean.email],
    subject: conf.subject,
    text: conf.text,
    html: conf.html,
  };
  if (env.QUOTE_NOTIFY_TO) toClient.reply_to = env.QUOTE_NOTIFY_TO;
  try {
    await deliver(toClient, env, fetchImpl, say);
  } catch (e) {
    say("[jamaica confirmation failed, request to Chris was sent] " + (e && e.message ? e.message : e));
  }

  return { status: 200, body: { ok: true } };
}

// The Worker route. helpers come from worker.js (json, throttled, corsHeaders).
export async function handleJamaica(request, env, helpers) {
  const { json, throttled, corsHeaders } = helpers;
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders() });
  if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const out = await processSubmission({
    body,
    ip,
    env,
    fetchImpl: fetch,
    guard: throttled,
    nowMs: Date.now(),
    log: (m) => console.log(m),
  });
  return json(out.body, out.status);
}
