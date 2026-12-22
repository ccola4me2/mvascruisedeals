"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import "./guide.css";
import GuidePages from "./GuidePages";
import { HomeScreenTip, TodayCard } from "./GuideExtras";
import {
  buildGuide,
  activeDates,
  diffDays,
  findItinerary,
  longDate,
  todayISO,
  tripTitle,
} from "../../lib/guide.js";
import { itineraries } from "../../data/itineraries.js";
import { quoteHref } from "../../lib/quote";
import { track } from "../../lib/track";
import ShareGuide from "../ShareGuide";

const PAGE_W = 816;
const PAGE_H = 1056;
const GAP = 28;
const stackHeight = (pages) => PAGE_H * pages + GAP * (pages - 1);

export default function GuideViewer() {
  const [query, setQuery] = useState(null);
  const [view, setView] = useState(null); // { it, date, today } | { missing } | { past }
  const [fit, setFit] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  // "auto" reads on phones and shows the printable pages elsewhere; the toolbar
  // button switches by hand. Text size only applies to the reading view.
  const [layout, setLayout] = useState("auto"); // "auto" | "read" | "page"
  const [narrow, setNarrow] = useState(false);
  const [textSize, setTextSize] = useState(0); // 0 standard, 1 large, 2 largest
  const [contrast, setContrast] = useState(false);
  const [copied, setCopied] = useState(false);
  const [debug, setDebug] = useState(null);
  const wrapRef = useRef(null);

  // Read ?s= (itinerary) and ?d= (sailing date) once, in the browser.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setQuery({ s: q.get("s"), d: q.get("d"), debug: q.get("debug"), pick: q.get("pick"), today: q.get("today"), booked: q.get("booked") === "1" });
  }, []);

  useEffect(() => {
    if (!query || query.debug === "all") return;
    // ?debug=today&today=YYYY-MM-DD previews the guide as of another day (on board, say)
    const today =
      query.debug === "today" && /^\d{4}-\d{2}-\d{2}$/.test(query.today || "") ? query.today : todayISO();
    const it = findItinerary(query.s);
    if (!it) return setView({ missing: true });
    const dates = activeDates(it, today);
    if (!dates.length) return setView({ past: true, it });
    setView({ it, date: dates.indexOf(query.d) !== -1 ? query.d : dates[0], today });
  }, [query]);

  // Phones get the reading view; remember the text size someone chose.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 700px)");
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    try {
      const n = Number(window.localStorage.getItem("gd-text-size"));
      if (n === 1 || n === 2) setTextSize(n);
      if (window.localStorage.getItem("gd-contrast") === "1") setContrast(true);
    } catch {
      /* the default size is fine without it */
    }
    return () => mq.removeEventListener("change", sync);
  }, []);

  const chooseSize = useCallback((n) => {
    setTextSize(n);
    track("guide_text_size", { size: n });
    try {
      window.localStorage.setItem("gd-text-size", String(n));
    } catch {
      /* the size still changes on screen */
    }
  }, []);

  const chooseContrast = useCallback(() => {
    setContrast((c) => {
      try {
        window.localStorage.setItem("gd-contrast", c ? "0" : "1");
      } catch {
        /* it still changes on screen */
      }
      return !c;
    });
    track("guide_contrast");
  }, []);

  // Hidden self-check (?debug=all): render every itinerary and report any page
  // whose content is taller than a Letter page.
  useEffect(() => {
    if (!query || query.debug !== "all") return undefined;
    let stop = false;
    (async () => {
      const today = todayISO();
      const issues = [];
      const slack = []; // smallest gap above each page's footer, in page pixels
      let checked = 0;
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      for (const it of itineraries) {
        const ds = activeDates(it, today);
        const picks = query.pick === "both" ? ds.filter((d, i) => i === 0 || i === ds.length - 1) : ds.slice(0, 1);
        for (const date of picks) {
          if (stop) return;
          setView({ it, date, today });
          await new Promise((r) => setTimeout(r, 70));
          document.querySelectorAll(".gd-page").forEach((p, i) => {
            const over = p.scrollHeight - p.clientHeight;
            if (over > 1) issues.push(it.id + " " + date + " page " + (i + 1) + " over by " + over + "px");
            const foot = p.querySelector(".gd-foot");
            const above = foot && foot.previousElementSibling;
            if (above) {
              const k = p.getBoundingClientRect().height / p.offsetHeight || 1;
              const gap = Math.round((foot.getBoundingClientRect().top - above.getBoundingClientRect().bottom) / k);
              slack[i] = slack[i] === undefined ? gap : Math.min(slack[i], gap);
            }
          });
          checked += 1;
          setDebug({ checked, issues, slack, done: false });
        }
      }
      setDebug({ checked, issues, slack, done: true });
    })();
    return () => {
      stop = true;
    };
  }, [query]);

  const guide = useMemo(
    () => (view && view.it && view.date ? buildGuide(view.it, view.date, view.today) : null),
    [view]
  );
  const dates = useMemo(
    () => (view && view.it && view.today ? activeDates(view.it, view.today) : []),
    [view]
  );

  // One event per guide opened (not per view toggle), so opens can be counted against builds.
  const opened = useRef("");
  useEffect(() => {
    if (!guide || !query || query.debug) return;
    const key = view.it.id + "|" + view.date;
    if (opened.current === key) return;
    opened.current = key;
    track("guide_open", { sailing: view.it.id, date: view.date, days_to_sail: diffDays(view.date, view.today) });
  }, [guide, query, view]);

  // A short title for the browser tab and for "Add to Home Screen".
  useEffect(() => {
    if (guide) document.title = "My cruise guide";
  }, [guide]);

  // Scale the page stack to the window; printing resets it in CSS.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const measure = () => setFit(Math.min(1, el.clientWidth / PAGE_W));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [guide]);

  const changeDate = useCallback(
    (date) => {
      setView((v) => ({ ...v, date }));
      try {
        const q = new URLSearchParams(window.location.search);
        q.set("d", date);
        window.history.replaceState(null, "", window.location.pathname + "?" + q.toString());
      } catch {
        /* the date still changes on screen */
      }
    },
    []
  );

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy this link:", window.location.href);
    }
  }

  if (!query || !view) {
    return (
      <div className="gd-root">
        <div className="gd-message">
          <h1>Building your guide</h1>
          <p>One moment...</p>
          <noscript>This guide needs JavaScript to display.</noscript>
        </div>
      </div>
    );
  }
  if (view.missing) {
    return (
      <div className="gd-root">
        <div className="gd-message">
          <h1>We couldn&apos;t find that cruise</h1>
          <p>
            That link may be old, since sailings are updated as the schedule changes.
            Pick your cruise again and I&apos;ll build a fresh guide.
          </p>
          <p>
            <Link href="/plan/" className="btn btn-primary">
              Build my guide
            </Link>
          </p>
        </div>
      </div>
    );
  }
  if (view.past) {
    return (
      <div className="gd-root">
        <div className="gd-message">
          <h1>This sailing has departed</h1>
          <p>
            {tripTitle(view.it)} has no upcoming dates. Pick another cruise and I&apos;ll
            build you a new guide.
          </p>
          <p>
            <Link href="/plan/" className="btn btn-primary">
              Build my guide
            </Link>
          </p>
        </div>
      </div>
    );
  }

  const g = guide;
  // The self-check measures the printable pages, so it never uses the reading view.
  const plain = !query.debug || query.debug === "today";
  const reading = plain && (layout === "read" || (layout === "auto" && narrow));
  const small = fit < 0.8;
  // On phones the page stack fits the width by default; "Zoom" switches to a
  // readable size you scroll sideways.
  const scale = zoomed && small ? Math.max(fit, 0.9) : fit;
  return (
    <div
      className={"gd-root" + (reading ? " gd-read gd-text-" + textSize : "") + (contrast ? " gd-hc" : "")}
    >
      <div className="gd-toolbar gd-noprint" role="region" aria-label="Guide controls">
        <div className="gd-toolbar-inner">
          <div className="gd-toolbar-title">
            <b>{g.fullTitle}</b>
            <span>
              Margaritaville at Sea {g.ship} &middot; from {g.hp.city}
            </span>
          </div>
          <label className="sr-only" htmlFor="gd-date">
            Sailing date
          </label>
          <select id="gd-date" value={view.date} onChange={(e) => changeDate(e.target.value)}>
            {dates.map((d) => (
              <option key={d} value={d}>
                {longDate(d, { dow: true, year: true })}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="gd-tb-btn"
            onClick={() => {
              track("guide_view", { view: reading ? "page" : "read" });
              setLayout(reading ? "page" : "read");
            }}
          >
            {reading ? "Page view" : "Reading view"}
          </button>
          {reading && (
            <div className="gd-size" role="group" aria-label="Text size">
              {[
                ["A", "Standard text"],
                ["A+", "Large text"],
                ["A++", "Largest text"],
              ].map(([label, name], n) => (
                <button
                  key={label}
                  type="button"
                  className={"gd-size-btn gd-size-btn--" + n}
                  aria-label={name}
                  aria-pressed={textSize === n}
                  onClick={() => chooseSize(n)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          <button type="button" className="gd-tb-btn" aria-pressed={contrast} onClick={chooseContrast}>
            High contrast
          </button>
          <button
            type="button"
            className="gd-tb-btn gd-tb-btn--primary"
            onClick={() => {
              track("guide_print", { sailing: view.it.id });
              window.print();
            }}
          >
            Save as PDF
          </button>
          {small && !reading && (
            <button type="button" className="gd-tb-btn" onClick={() => setZoomed((z) => !z)}>
              {zoomed ? "Fit to screen" : "Zoom in"}
            </button>
          )}
          <button type="button" className="gd-tb-btn" onClick={copyLink}>
            {copied ? "Link copied" : "Copy link"}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? "Link copied to the clipboard" : ""}
          </span>
          <ShareGuide
            href={"/guide/?s=" + encodeURIComponent(view.it.id) + "&d=" + view.date}
            text={"Our cruise guide: " + g.fullTitle + ", " + longDate(view.date, { year: true }) + "."}
            className="gd-tb-btn"
            label="Share"
            copyFallback={false}
          />
          <Link
            className="gd-tb-btn gd-tb-btn--gold"
            href={quoteHref({
              ship: g.ship,
              cruise: g.fullTitle,
              when: longDate(view.date, { year: true }),
            })}
          >
            Book with Brent
          </Link>
        </div>
      </div>

      {plain && <TodayCard g={g} today={view.today} sailingId={view.it.id} />}
      {plain && <HomeScreenTip />}

      <div className="gd-viewport">
        <div className="gd-outer" ref={wrapRef}>
          <div
            className="gd-frame"
            style={reading ? undefined : { width: PAGE_W * scale, height: stackHeight(g.pages) * scale }}
          >
            <div className="gd-sheet" style={reading ? undefined : { transform: "scale(" + scale + ")" }}>
              <GuidePages g={query.booked ? { ...g, booked: true } : g} />
            </div>
          </div>
        </div>
      </div>

      {debug && <pre id="gd-debug">{JSON.stringify(debug)}</pre>}
    </div>
  );
}
