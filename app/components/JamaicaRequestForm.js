"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "../lib/track";

// Jamaica excursion request form. Posts to the Worker's /api/jamaica endpoint (src/jamaica.js),
// which emails Chris, copies Brent, and sends the guest a short confirmation. No prices anywhere.
// The guide links here with ?port=Ocho+Rios&ship=Islander&date=2027-02-12, which prefill the form.

export const JX_PORTS = ["Ocho Rios", "Montego Bay"];
export const JX_EXCURSIONS = [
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
const CHRIS_PHONE = "876-441-3216";
const FIELDS = ["name", "email", "phone", "ship", "date", "port", "guests", "ages", "excursion", "notes"];
const ALL = [...FIELDS, "agree"];
const EMAIL_RE = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/;
const PHONE_RE = /^[0-9+().\-\s]{5,30}$/;

function todayLocal() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function check(field, v, min) {
  v = (v || "").trim();
  if (field === "name" && !v) return "Please enter your name.";
  if (field === "email") {
    if (!v) return "Please enter your email.";
    if (!EMAIL_RE.test(v)) return "That email does not look right. Please check it.";
  }
  if (field === "phone" && v && !PHONE_RE.test(v)) return "Use digits, spaces and + ( ) - only.";
  if (field === "date") {
    if (!v) return "Please choose the date you will be in port.";
    if (min && v < min) return "That date has already passed. Please choose a date in port that is still ahead.";
  }
  if (field === "port" && !v) return "Please choose your port.";
  if (field === "guests") {
    if (!v) return "Please enter the number of guests.";
    if (!/^\d{1,3}$/.test(v) || Number(v) < 1 || Number(v) > 30) return "Please enter a number of guests from 1 to 30.";
  }
  if (field === "excursion" && !v) return "Please choose an excursion.";
  if (field === "agree" && v !== "yes") return "Please tick the box to confirm you have read the notice.";
  return "";
}

export default function JamaicaRequestForm() {
  const [values, setValues] = useState({
    name: "", email: "", phone: "", ship: "", date: "", port: "", guests: "2", ages: "", excursion: "", notes: "", agree: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [failMsg, setFailMsg] = useState("");
  const [phone, setPhone] = useState(CHRIS_PHONE);
  const [min, setMin] = useState("");
  const loadedAt = useRef(0);
  const doneRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    loadedAt.current = Date.now();
    setMin(todayLocal());
    try {
      const q = new URLSearchParams(window.location.search);
      const port = q.get("port");
      const ship = (q.get("ship") || "").slice(0, 100);
      const date = q.get("date") || "";
      setValues((v) => ({
        ...v,
        port: JX_PORTS.includes(port) ? port : v.port,
        ship: ship || v.ship,
        date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : v.date,
      }));
    } catch {
      /* prefill is optional */
    }
  }, []);

  useEffect(() => {
    if (status === "done" && doneRef.current) doneRef.current.focus();
  }, [status]);

  const set = (f) => (e) => {
    const val = e.target.value;
    setValues((v) => ({ ...v, [f]: val }));
    if (errors[f]) setErrors((er) => ({ ...er, [f]: check(f, val, min) }));
  };
  const blur = (f) => () => setErrors((er) => ({ ...er, [f]: check(f, values[f], min) }));

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;
    const found = {};
    let first = null;
    ALL.forEach((f) => {
      const m = check(f, values[f], min);
      if (m) {
        found[f] = m;
        if (!first) first = f;
      }
    });
    setErrors(found);
    if (first) {
      const el = formRef.current && formRef.current.elements[first];
      if (el) el.focus();
      return;
    }
    const data = { t: loadedAt.current, company_website: formRef.current.elements.company_website.value };
    FIELDS.forEach((f) => (data[f] = values[f].trim()));
    data.agree = values.agree === "yes";
    setStatus("sending");
    setFailMsg("");
    try {
      const res = await fetch("/api/jamaica", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (body && body.ok) {
        track("generate_lead", { method: "jamaica_excursion", form_location: "/jamaica-excursions/", port: data.port });
        setStatus("done");
        return;
      }
      if (body && body.errors) {
        setErrors(body.errors);
        setStatus("idle");
        const k = Object.keys(body.errors)[0];
        const el = k && formRef.current.elements[k];
        if (el) el.focus();
        return;
      }
      if (body && body.phone) setPhone(body.phone);
      setFailMsg("fail");
      setStatus("error");
    } catch {
      setFailMsg("fail");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="jx-done" ref={doneRef} tabIndex={-1} role="status">
        <div className="qf-check" aria-hidden="true">&#10003;</div>
        <h3>Thanks, your request is on its way to Chris.</h3>
        <p>
          Brent Beasley is copied. Chris will contact you directly, and a short confirmation is on its way to your inbox.
        </p>
      </div>
    );
  }

  const field = (f, label, control, optional) => (
    <div className={"jx-field" + (errors[f] ? " has-error" : "")}>
      <label htmlFor={"jx-" + f}>
        {label} <span className={optional ? "jx-opt" : "jx-req"}>{optional ? "optional" : "required"}</span>
      </label>
      {control}
      {errors[f] ? (
        <p className="jx-err" id={"jx-" + f + "-err"}>{errors[f]}</p>
      ) : null}
    </div>
  );
  const aria = (f) => ({
    id: "jx-" + f,
    name: f,
    value: values[f],
    onChange: set(f),
    onBlur: blur(f),
    "aria-invalid": errors[f] ? "true" : undefined,
    "aria-describedby": errors[f] ? "jx-" + f + "-err" : undefined,
  });

  return (
    <form className="jx-form" onSubmit={onSubmit} noValidate ref={formRef}>
      {status === "error" && (
        <p className="qf-error" role="alert">
          Sorry, your request did not go through. Please try again in a minute, or call or text Chris at{" "}
          <a href={"tel:" + phone.replace(/[^0-9+]/g, "")}>{phone}</a>.
        </p>
      )}
      {field("name", "Your name", <input type="text" autoComplete="name" maxLength={100} required {...aria("name")} />)}
      {field("email", "Your email", <input type="email" autoComplete="email" inputMode="email" maxLength={254} required {...aria("email")} />)}
      {field("phone", "Phone or WhatsApp", <input type="tel" autoComplete="tel" inputMode="tel" maxLength={30} {...aria("phone")} />, true)}
      {field("ship", "Ship", <input type="text" maxLength={100} placeholder="Margaritaville at Sea ship name" {...aria("ship")} />, true)}
      <div className="jx-row">
        {field("date", "Date in port", <input type="date" min={min} required {...aria("date")} />)}
        {field(
          "port",
          "Port",
          <select required {...aria("port")}>
            <option value="">Choose your port</option>
            {JX_PORTS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        )}
      </div>
      <div className="jx-row">
        {field("guests", "Number of guests", <input type="number" inputMode="numeric" min={1} max={30} step={1} required {...aria("guests")} />)}
        {field("ages", "Ages of any children", <input type="text" maxLength={150} placeholder="For example 6 and 9" {...aria("ages")} />, true)}
      </div>
      {field(
        "excursion",
        "Excursion",
        <select required {...aria("excursion")}>
          <option value="">Choose an excursion</option>
          {JX_EXCURSIONS.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      )}
      {field("notes", "Anything else Chris should know", <textarea rows={4} maxLength={2000} {...aria("notes")} />, true)}

      {/* Honeypot: hidden from people and screen readers; bots tend to fill it in. */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="qf-hp" aria-hidden="true" defaultValue="" />

      <div className={"jx-agree" + (errors.agree ? " has-error" : "")}>
        <label>
          <input
            type="checkbox"
            id="jx-agree"
            name="agree"
            checked={values.agree === "yes"}
            onChange={(e) => {
              const val = e.target.checked ? "yes" : "";
              setValues((v) => ({ ...v, agree: val }));
              if (errors.agree) setErrors((er) => ({ ...er, agree: check("agree", val, min) }));
            }}
            aria-invalid={errors.agree ? "true" : undefined}
            aria-describedby={errors.agree ? "jx-agree-err" : undefined}
          />
          <span>
            I have read and agree to the{" "}
            <a href="/jamaica-excursions/terms/" target="_blank" rel="noopener">
              Important notice<span className="sr-only"> (opens in a new tab)</span>
            </a>
            . I am booking directly with Chris Jamaica Tours, an independent business that is not affiliated with Brent
            Beasley or Cruises Tours and Travel, and I release them from any claim connected with my excursion.
          </span>
        </label>
        {errors.agree ? (
          <p className="jx-err" id="jx-agree-err">{errors.agree}</p>
        ) : null}
      </div>

      <button type="submit" className="btn btn-primary btn-lg jx-submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send my request to Chris"}
      </button>
      <p className="qf-note">Your request goes to Chris, with a copy to Brent Beasley. No payment is taken on this page.</p>
      <p className="form-privacy">
        Your details are used only to arrange your excursion. See my <a href="/privacy/">Privacy Policy</a>.
      </p>
    </form>
  );
}
