"use client";

import { useState } from "react";
import { track } from "../lib/track";

// Booking review form. Posts to the same /api/quote Worker endpoint as the quote form, so the
// request lands in CTT and a heads-up email goes to Brent if filing fails. The "cruise" field is
// set to "Booking review (onboard credit)" so the lead is easy to tell apart on the lead board,
// and what the guest tells us about where they booked rides in the notes.

const SHIPS = ["Paradise", "Islander", "Beachcomber", "Not sure"];
const CABINS = ["Interior", "Ocean View", "Balcony", "Suite", "Not sure yet"];
const HOW = [
  "Directly with the cruise line",
  "GovX",
  "Casino rate",
  "Not sure",
];

export default function BookingReviewForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [errMsg, setErrMsg] = useState("");
  const [firstName, setFirstName] = useState("");
  const [how, setHow] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form).entries());
    if (!f.how) {
      setErrMsg("Please tell me where you booked, or choose Not sure.");
      setStatus("error");
      return;
    }
    if (!f.cabin) {
      setErrMsg("Please choose your cabin type, or choose Not sure yet.");
      setStatus("error");
      return;
    }
    if (!String(f.total || "").trim()) {
      setErrMsg("Please enter the total price you paid, including taxes and fees.");
      setStatus("error");
      return;
    }
    setFirstName((f.name || "").trim().split(" ")[0] || "");
    const notes = [
      "Booking review request for onboard credit.",
      "Where booked: " + f.how + ".",
      "Cabin type: " + f.cabin + ".",
      "Total paid, taxes and fees included: " + String(f.total).trim() + ".",
      f.reservation ? "Reservation number: " + String(f.reservation).trim() + "." : "",
      f.notes ? String(f.notes).trim() : "",
    ]
      .filter(Boolean)
      .join(" ");
    const payload = {
      name: f.name,
      email: f.email,
      phone: f.phone,
      address: f.address,
      cruise: "Booking review (onboard credit)",
      ship: f.ship === "Not sure" ? "" : f.ship,
      when: f.when,
      cabin: f.cabin,
      party: f.party,
      notes,
      company_website: f.company_website,
    };
    setStatus("sending");
    setErrMsg("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        track("generate_lead", {
          method: "booking_review",
          form_location: "/booking-review/",
          filed: Boolean(data.filed),
          booked_how: f.how,
        });
        setStatus("done");
        form.reset();
      } else {
        setErrMsg(data.error || "Something went wrong. Please call or text (561) 777-9911.");
        setStatus("error");
      }
    } catch {
      setErrMsg("Network error. Please call or text (561) 777-9911.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="quote-form quote-form--done">
        <div className="qf-check" aria-hidden="true">&#10003;</div>
        <h3>Thank you{firstName ? `, ${firstName}` : ""}. I have your request.</h3>
        <p>
          I will review your booking and call or text you with what I find, usually within one business day. If you
          have your confirmation handy, text a photo of it to <a href="sms:+15617779911">(561) 777-9911</a> or email it
          to <a href="mailto:brentb@cruisestoursandtravel.com">brentb@cruisestoursandtravel.com</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={onSubmit} noValidate>
      <div className="qf-grid">
        <label className="qf-field">
          <span>Name *</span>
          <input name="name" type="text" required autoComplete="name" />
        </label>
        <label className="qf-field">
          <span>Email *</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label className="qf-field">
          <span>Mobile *</span>
          <input name="phone" type="tel" required autoComplete="tel" />
        </label>
        <label className="qf-field">
          <span>City &amp; state *</span>
          <input name="address" type="text" required autoComplete="address-level2" placeholder="e.g. Tampa, FL" />
        </label>
        <label className="qf-field">
          <span>Ship</span>
          <select name="ship" defaultValue="Not sure">
            {SHIPS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="qf-field">
          <span>Sailing date</span>
          <input name="when" type="text" placeholder="e.g. March 14, 2027" />
        </label>
        <label className="qf-field">
          <span>Cabin type *</span>
          <select name="cabin" defaultValue="">
            <option value="">Choose one</option>
            {CABINS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="qf-field">
          <span>Total price paid *</span>
          <input name="total" type="text" inputMode="decimal" maxLength={40} placeholder="e.g. $1,284.00" />
        </label>
        <label className="qf-field">
          <span>Where did you book? *</span>
          <select name="how" value={how} onChange={(e) => setHow(e.target.value)} required>
            <option value="">Choose one</option>
            {HOW.map((h) => (
              <option key={h} value={h}>{h}</option>
            ))}
          </select>
        </label>
        <label className="qf-field">
          <span>Guests</span>
          <select name="party" defaultValue="2">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>{n}{n === 8 ? "+" : ""}</option>
            ))}
          </select>
        </label>
      </div>

      {(how === "GovX" || how === "Casino rate") && (
        <p className="qf-note br-note" role="note">
          GovX and Casino rates do not qualify for advertised deals or onboard credit. You are welcome to send this
          anyway and I will answer any questions.
        </p>
      )}

      <p className="qf-note br-note">
        For the total, use the full amount on your confirmation for all guests, including taxes, fees and port charges.
      </p>
      <label className="qf-field qf-field--full">
        <span>Reservation number (optional)</span>
        <input name="reservation" type="text" maxLength={40} autoComplete="off" />
      </label>
      <label className="qf-field qf-field--full">
        <span>Anything else?</span>
        <textarea name="notes" rows={3} placeholder="Questions, cabin category, anything I should know" />
      </label>

      {/* Honeypot: hidden from people, catches bots. */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="qf-hp" aria-hidden="true" />

      {status === "error" && (
        <p className="qf-error" role="alert">{errMsg}</p>
      )}

      <button type="submit" className="btn btn-primary btn-lg" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Review my booking"}
      </button>
      <p className="qf-note">
        No cost and no obligation. Prefer to talk? Call or text <a href="tel:+15617779911">(561) 777-9911</a>.
      </p>
      <p className="form-privacy">
        I use your details only to answer your request. Please do not send card numbers. See my{" "}
        <a href="/privacy/">Privacy Policy</a>.
      </p>
    </form>
  );
}
