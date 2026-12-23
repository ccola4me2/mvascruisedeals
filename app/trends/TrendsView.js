"use client";

import { useEffect, useMemo, useState } from "react";
import { quoteHref } from "../lib/quote";
import { featuredDeals } from "../data/featuredDeals";
import { WATCH_ENABLED } from "../lib/watchConfig.js";
import { DIGEST_ENABLED } from "../lib/digestConfig.js";
import DigestSignup from "../components/DigestSignup";

// The daily Cruise Price Trends page. Everything it shows comes from
// data/trends.json, built by scripts/build-trends.py from the daily snapshots
// and the change log. No numbers are typed in here.

const SHIPS = ["Paradise", "Islander", "Beachcomber"];
const ROOMS = ["Interior", "Ocean View", "Balcony", "Suite"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DOWS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Brent's own deals (app/data/featuredDeals.js). A fare gets the "Brent's deal"
// tag ONLY when Brent's price for that cabin is lower than today's public fare
// from the tracker. Both are per person, double occupancy. A deal quoted as a
// total for two is halved; a deal that is not cheaper in a cabin is not tagged
// for that cabin, so the tag always means a saving you can point to.
const num = (str) => Number(String(str).replace(/[$,]/g, ""));
// The tracker's public fare has taxes and fees but not gratuities. When a deal's rate
// includes gratuities, the public fare it is compared with gets them added first, at the
// cruise line's per person, per night rate, so both sides cover the same things.
const GRATUITY_PP_NIGHT = 22;
const roomName = (t) => (/^ocean/i.test(t) ? "Ocean View" : t);
const DEALS = featuredDeals
  .filter((d) => d.landing)
  .map((d) => {
    const rates = {};
    (d.cabins || []).forEach((c) => {
      rates[roomName(c.type)] = num(c.price);
    });
    if (!d.cabins && d.compare && /total for two/i.test(d.compare.basis || "")) {
      d.compare.rows.forEach((r) => {
        rates[roomName(r.cabin)] = Math.round((num(r.ours) / 2) * 100) / 100;
      });
    }
    const nights = parseInt(d.nights, 10) || 0;
    const grat = (d.includes || []).includes("Gratuities") ? GRATUITY_PP_NIGHT * nights : 0;
    // The onboard credit is per cabin on group and compare deals (the same rule the deal
    // card uses), so it is shown per person for two sharing, next to the saving, not added to it.
    const perCabin = Boolean(d.landing.group || (d.compare && d.compare.rows.length > 1));
    const creditAmt = d.onboardCredit ? num(d.onboardCredit) : 0;
    const credit = creditAmt ? { amount: creditAmt, perCabin, pp: perCabin ? creditAmt / 2 : creditAmt } : null;
    return {
      ship: SHIPS.find((s) => d.ship.endsWith(s)),
      grat,
      credit,
      sail: d.landing.departs,
      slug: d.landing.slug,
      title: d.title,
      when: d.when,
      rates,
    };
  });

// The cabins where Brent beats the public fare, with the saving per person.
function betterRooms(deal, fares) {
  const out = [];
  Object.keys(deal.rates).forEach((room) => {
    const pub = fares.find((f) => f[0] === deal.ship && f[2] === deal.sail && f[3] === room);
    const pubAll = pub ? pub[4] + deal.grat : 0;
    if (pub && deal.rates[room] < pubAll) {
      out.push({ room, brent: deal.rates[room], pub: pubAll, save: Math.round((pubAll - deal.rates[room]) * 100) / 100 });
    }
  });
  return out;
}

// room given: tag only if that cabin is cheaper with Brent. No room (a whole
// sailing): tag if any cabin is.
function DealTag({ ship, sail, room, fares }) {
  const d = DEALS.find((x) => x.ship === ship && x.sail === sail);
  if (!d) return null;
  const better = betterRooms(d, fares);
  const hit = room ? better.find((b) => b.room === room) : better[0];
  if (!hit) return null;
  return (
    <a
      className="tr-deal"
      href={"/deals/" + d.slug + "/"}
      title={"My rate is " + money(hit.save) + " per person below today's public " + hit.room + " fare"}
    >
      Brent&apos;s deal
    </a>
  );
}

// The free guide for a sailing: /plan/ opens with that cruise and date already
// picked when we know it, otherwise it opens the plain builder.
const guideLink = (guides, ship, itin, sail) => {
  const id = guides && guides[ship + "|" + itin + "|" + sail];
  return id ? "/plan/?s=" + encodeURIComponent(id) + "&d=" + sail : "/plan/";
};

// Where to ask for an email when this fare drops (the form on the sailing's own page).
const watchLink = (guides, ship, itin, sail) => {
  const id = WATCH_ENABLED && guides && guides[ship + "|" + itin + "|" + sail];
  return id ? "/sailings/" + id + "/#watch" : null;
};

const parts = (iso) => iso.split("-").map(Number);
const shortDate = (iso) => {
  const [, m, d] = parts(iso);
  return MONTHS[m - 1] + " " + d;
};
const longDate = (iso) => {
  const [y, m, d] = parts(iso);
  return MONTHS[m - 1] + " " + d + ", " + y;
};
const withDow = (iso) => {
  const [y, m, d] = parts(iso);
  return DOWS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()] + ", " + shortDate(iso);
};
const dayNum = (iso) => {
  const [y, m, d] = parts(iso);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
};
const money = (n) =>
  "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const signed = (n) => (n > 0 ? "+" : n < 0 ? "-" : "") + money(Math.abs(n));
const signedPct = (n) => (n > 0 ? "+" : n < 0 ? "-" : "") + Math.abs(n).toFixed(1) + "%";
const plural = (n, one, many) => n + " " + (n === 1 ? one : many || one + "s");

function Spark({ hist, up }) {
  if (!hist || hist.length < 2) return null;
  const w = 88;
  const h = 28;
  const xs = hist.map((p) => dayNum(p[0]));
  const ys = hist.map((p) => p[1]);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y0 = Math.min(...ys);
  const y1 = Math.max(...ys);
  const px = (x) => 3 + ((x - x0) / Math.max(x1 - x0, 1)) * (w - 6);
  const py = (y) => h - 4 - ((y - y0) / Math.max(y1 - y0, 1)) * (h - 8);
  const d = hist.map((p, i) => (i ? "L" : "M") + px(dayNum(p[0])).toFixed(1) + " " + py(p[1]).toFixed(1)).join("");
  const last = hist[hist.length - 1];
  return (
    <svg className="tr-spark" viewBox={"0 0 " + w + " " + h} width={w} height={h} role="img"
      aria-label={"Price history, " + money(hist[0][1]) + " to " + money(last[1])}>
      <path d={d} fill="none" stroke={up ? "var(--coral)" : "var(--teal)"} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={px(dayNum(last[0]))} cy={py(last[1])} r="3" fill={up ? "var(--coral)" : "var(--teal)"} />
    </svg>
  );
}

// One main action per row, the rest tucked under "More": Watch price when the sailing has a
// watch form (it collects the email), otherwise Ask Brent.
function RowLinks({ ask, guide, watch }) {
  return (
    <span className="tr-links tr-rl">
      {watch ? (
        <a className="tr-watchbtn" href={watch}>
          Watch price
        </a>
      ) : (
        <a className="tr-watchbtn" href={ask}>
          Ask Brent
        </a>
      )}
      <details className="tr-rl-more">
        <summary>More</summary>
        <span className="tr-rl-menu">
          {watch && (
            <a className="tr-ask" href={ask}>
              Ask Brent
            </a>
          )}
          <a className="tr-guide" href={guide}>
            Free guide
          </a>
        </span>
      </details>
    </span>
  );
}

function MoveRow({ m, fares, guides, since }) {
  const up = m.diff > 0;
  const cruise = m.nights + "-Night " + m.itin.replace(/^\d+-Night\s*/, "");
  return (
    <li className="tr-row">
      <div className="tr-row-main">
        <p className="tr-row-top">
          <span className={"tr-ship tr-ship--" + m.ship.toLowerCase()}>{m.ship}</span>
          <span className="tr-row-room">{m.room}</span>
          <DealTag ship={m.ship} sail={m.sail} room={m.room} fares={fares} />
        </p>
        <h3>{m.itin}</h3>
        <p className="tr-row-meta">
          Sails {longDate(m.sail)} &middot; {plural(m.nights, "night")} &middot;{" "}
          {since ? "down since " + shortDate(since) : "detected " + shortDate(m.date)}
        </p>
      </div>
      <div className="tr-row-price">
        <p className="tr-was-now">
          <s>{money(m.old)}</s> <b>{money(m.new)}</b>
        </p>
        <p className={"tr-chip " + (up ? "tr-chip--up" : "tr-chip--down")}>
          {signed(m.diff)} ({signedPct(m.pct)})
        </p>
        {m.now === null && <p className="tr-gone">Not on sale at the latest check</p>}
      </div>
      <div className="tr-row-side">
        <Spark hist={m.hist} up={up} />
        <RowLinks
          ask={quoteHref({ ship: m.ship, cruise: cruise + " (" + m.room + ")", when: longDate(m.sail) })}
          guide={guideLink(guides, m.ship, m.itin, m.sail)}
          watch={watchLink(guides, m.ship, m.itin, m.sail)}
        />
      </div>
    </li>
  );
}

// The fares behind the "Newly listed" and "Sold out" tiles.
function ListingList({ tab, rows, guides, since, onClose }) {
  const [all, setAll] = useState(false);
  const PAGE = 8;
  const sorted = [...rows].sort((a, b) => a.sail.localeCompare(b.sail) || a.ship.localeCompare(b.ship) || a.price - b.price);
  const shown = all ? sorted : sorted.slice(0, PAGE);
  const isNew = tab === "new";
  return (
    <section className="section" id="listing">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Since the {shortDate(since)} check</p>
            <h2>{isNew ? "Newly listed fares" : "Sold out fares"}</h2>
          </div>
          <button type="button" className="btn btn-outline" onClick={onClose}>Close</button>
        </div>
        <p className="tr-count">{plural(rows.length, "fare")}</p>
        <ul className="tr-list">
          {shown.map((f) => {
            const cruise = f.nights + "-Night " + f.itin.replace(/^\d+-Night\s*/, "");
            const ask = quoteHref({ ship: f.ship, cruise: cruise + " (" + f.room + ")", when: longDate(f.sail) });
            return (
              <li className="tr-row" key={f.ship + f.itin + f.sail + f.room}>
                <div className="tr-row-main">
                  <p className="tr-row-top">
                    <span className={"tr-ship tr-ship--" + f.ship.toLowerCase()}>{f.ship}</span>
                    <span className="tr-row-room">{f.room}</span>
                  </p>
                  <h3>{f.itin}</h3>
                  <p className="tr-row-meta">
                    Sails {longDate(f.sail)} &middot; {plural(f.nights, "night")}
                  </p>
                </div>
                <div className="tr-row-price">
                  <p className="tr-was-now">
                    <b>{money(f.price)}</b>
                  </p>
                  <p className="tr-row-meta">{isNew ? "per person" : "last price seen"}</p>
                </div>
                <div className="tr-row-side">
                  {isNew ? (
                    <RowLinks ask={ask} guide={guideLink(guides, f.ship, f.itin, f.sail)} watch={watchLink(guides, f.ship, f.itin, f.sail)} />
                  ) : (
                    <span className="tr-links tr-rl">
                      <a className="tr-watchbtn" href={ask}>Ask Brent</a>
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        {rows.length > PAGE && (
          <p className="tr-more">
            <button type="button" className="btn btn-outline" onClick={() => setAll(!all)}>
              {all ? "Show fewer" : "Show all " + rows.length}
            </button>
          </p>
        )}
      </div>
    </section>
  );
}

function ActivityChart({ timeline }) {
  const rows = timeline.slice(-30);
  const max = Math.max(1, ...rows.map((r) => r.drops + r.increases));
  const w = 720;
  const h = 200;
  const left = 8;
  const bottom = 26;
  const bw = (w - left * 2) / rows.length;
  const y = (v) => ((h - bottom - 8) * v) / max;
  return (
    <svg className="tr-chart" viewBox={"0 0 " + w + " " + h} role="img"
      aria-label="Price changes detected per day, drops and increases">
      {[0.5, 1].map((t) => (
        <line key={t} x1={left} x2={w - left} y1={h - bottom - y(max * t)} y2={h - bottom - y(max * t)} stroke="var(--line)" strokeDasharray="3 4" />
      ))}
      <line x1={left} x2={w - left} y1={h - bottom} y2={h - bottom} stroke="var(--line)" />
      {rows.map((r, i) => {
        const x = left + i * bw + bw * 0.14;
        const bwi = bw * 0.72;
        const hu = y(r.increases);
        const hd = y(r.drops);
        return (
          <g key={r.date}>
            <title>{longDate(r.date) + ": " + r.drops + " drops, " + r.increases + " increases"}</title>
            <rect x={x} y={h - bottom - hu} width={bwi} height={hu} fill="var(--coral)" rx="2" />
            <rect x={x} y={h - bottom - hu - hd} width={bwi} height={hd} fill="var(--teal)" rx="2" />
            {(i % 5 === 0 || i === rows.length - 1) && (
              <text x={x + bwi / 2} y={h - 8} textAnchor="middle" fontSize="11" fill="var(--slate)">
                {shortDate(r.date)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function TrendsView({ data }) {
  const { meta, last, listing, byShip, moves, lowest, soon, watch, timeline, totals, fares, guides, weekDrops } = data;
  // Open on the narrowest window that has at least three drops, so a quiet day
  // does not greet people with an almost empty list.
  const hasNet = Boolean(weekDrops && weekDrops.rows.length > 0);
  const [win, setWin] = useState(() => {
    if (hasNet) return "net";
    const drops = moves.filter((m) => m.diff < 0);
    if (drops.filter((m) => m.date === meta.lastChangeDate).length >= 3) return "latest";
    if (drops.filter((m) => dayNum(meta.snapshotDate) - dayNum(m.date) <= 7).length >= 3) return "week";
    return "month";
  });
  const [dir, setDir] = useState("drops");
  const [ship, setShip] = useState("All");
  const [room, setRoom] = useState("All");
  const [sort, setSort] = useState("dollars");
  const [all, setAll] = useState(false);
  const [listTab, setListTab] = useState(null);

  const scrollTo = (id) =>
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: "start", behavior: "smooth" });
    }, 80);
  // The drops and increases tiles open the latest day's list, unfiltered, so it matches the number.
  const showMoves = (direction) => {
    setWin("latest");
    setDir(direction);
    setShip("All");
    setRoom("All");
    setAll(false);
    scrollTo("moves");
  };
  const showListing = (tab) => {
    setListTab(tab);
    scrollTo("listing");
  };

  // Menu links like /trends/#week and /trends/#price-watch: switch the list to
  // the 7 day view when asked, then scroll to the section.
  useEffect(() => {
    const apply = () => {
      const h = window.location.hash.replace("#", "");
      if (!h) return;
      if (h === "week") {
        setWin("week");
        setDir("drops");
        setShip("All");
        setRoom("All");
        setAll(false);
      }
      const id = h === "week" ? "moves" : h;
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ block: "start" });
      }, 80);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  const snap = meta.snapshotDate;
  const list = useMemo(() => {
    let rows = moves.filter((m) => (dir === "drops" ? m.diff < 0 : m.diff > 0));
    if (win === "latest") rows = rows.filter((m) => m.date === meta.lastChangeDate);
    if (win === "week") rows = rows.filter((m) => dayNum(snap) - dayNum(m.date) <= 7);
    if (ship !== "All") rows = rows.filter((m) => m.ship === ship);
    if (room !== "All") rows = rows.filter((m) => m.room === room);
    const by = {
      dollars: (a, b) => Math.abs(b.diff) - Math.abs(a.diff),
      percent: (a, b) => Math.abs(b.pct) - Math.abs(a.pct),
      soonest: (a, b) => a.sail.localeCompare(b.sail),
    }[sort];
    return [...rows].sort(by);
  }, [moves, win, dir, ship, room, sort, snap, meta.lastChangeDate]);

  const isNet = win === "net" && hasNet;
  const PAGE = 8;
  const shown = all ? list : list.slice(0, PAGE);
  const windows = [
    ...(hasNet ? [["net", "Biggest this week"]] : []),
    ["latest", "Latest day"],
    ["week", "7 days"],
    ["month", meta.windowDays + " days"],
  ];
  const winLabel = isNet ? "Biggest drops this week" : win === "latest" ? "Latest moves, " + shortDate(meta.lastChangeDate) : win === "week" ? "Past 7 days" : "Past " + meta.windowDays + " days";
  const quiet = meta.quiet;
  // Only deals where Brent's price beats the public fare, cabin by cabin.
  const dealStrip = DEALS.filter((d) => d.ship && d.sail >= snap)
    .map((d) => ({ ...d, better: betterRooms(d, fares) }))
    .filter((d) => d.better.length > 0);
  // A day with no drop worth chasing used to leave this box empty. The biggest increase fills it, said plainly.
  const bestDrop = last.biggestDrop;
  const best = bestDrop || last.biggestIncrease;
  const bestIsDrop = Boolean(bestDrop);
  const newN = listing.newFares.length;
  const goneN = listing.soldOut.length;

  return (
    <>
      {/* Hero */}
      <section className="page-head tr-hero">
        <div className="container">
          <p className="eyebrow">Margaritaville at Sea price tracker</p>
          <h1>Cruise price trends</h1>
          <p className="page-lede">
            What changed on Paradise, Islander, and Beachcomber fares, checked every day.
            Updated {withDow(snap)}, {meta.fares} fares across {SHIPS.length} ships.
          </p>

          <div className={"tr-status" + (quiet ? " tr-status--quiet" : "")}>
            <div className="tr-status-head">
              <p className="tr-status-label">{withDow(snap)}</p>
              <h2>
                {quiet
                  ? "No fares changed price today."
                  : plural(last.drops + last.increases, "fare") + " changed price today."}
              </h2>
              <p>
                {quiet
                  ? "The last price moves were detected " + withDow(meta.lastChangeDate) + ". "
                  : ""}
                {newN > 0 || goneN > 0
                  ? plural(newN, "fare") + " newly listed, " + goneN + " sold out since the " + shortDate(listing.comparedWith) + " check."
                  : "Nothing was newly listed or sold out."}
              </p>
            </div>

            <div className="tr-tiles">
              <button type="button" className="tr-tile tr-tile--down" disabled={!last.drops} onClick={() => showMoves("drops")}>
                <span className="tr-tile-label">Price drops</span>
                <span className="tr-tile-n">{last.drops}</span>
                <span className="tr-tile-when">{shortDate(last.date)}</span>
                {last.drops > 0 && <span className="tr-tile-go">See list</span>}
              </button>
              <button type="button" className="tr-tile tr-tile--up" disabled={!last.increases} onClick={() => showMoves("increases")}>
                <span className="tr-tile-label">Price increases</span>
                <span className="tr-tile-n">{last.increases}</span>
                <span className="tr-tile-when">{shortDate(last.date)}</span>
                {last.increases > 0 && <span className="tr-tile-go">See list</span>}
              </button>
              <button type="button" className="tr-tile" disabled={!newN} onClick={() => showListing("new")}>
                <span className="tr-tile-label">Newly listed</span>
                <span className="tr-tile-n">{newN}</span>
                <span className="tr-tile-when">vs {shortDate(listing.comparedWith)}</span>
                {newN > 0 && <span className="tr-tile-go">See list</span>}
              </button>
              <button type="button" className="tr-tile" disabled={!goneN} onClick={() => showListing("gone")}>
                <span className="tr-tile-label">Sold out</span>
                <span className="tr-tile-n">{goneN}</span>
                <span className="tr-tile-when">vs {shortDate(listing.comparedWith)}</span>
                {goneN > 0 && <span className="tr-tile-go">See list</span>}
              </button>
            </div>

            {best && (
              <div className="tr-best">
                <p className="tr-best-label">
                  {(bestIsDrop ? "Biggest drop on " : "Biggest increase on ") + shortDate(last.date)}
                </p>
                <p className="tr-best-title">
                  {best.ship} {best.itin}
                </p>
                <p className="tr-best-meta">
                  {best.room} &middot; sails {longDate(best.sail)}
                </p>
                <p className="tr-best-price">
                  <s>{money(best.old)}</s> <b>{money(best.new)}</b>
                  <span className={"tr-chip " + (bestIsDrop ? "tr-chip--down" : "tr-chip--up")}>
                    {signed(best.diff)} ({signedPct(best.pct)})
                  </span>
                </p>
                <a
                  className="btn btn-gold"
                  href={quoteHref({ ship: best.ship, cruise: best.nights + "-Night " + best.itin.replace(/^\d+-Night\s*/, "") + " (" + best.room + ")", when: longDate(best.sail) })}
                >
                  {bestIsDrop ? "Ask Brent about this fare" : "Ask Brent about this sailing"}
                </a>
              </div>
            )}
          </div>
          <p className="tr-basis">{meta.basis} This is an independent tracker, not the cruise line, and fares can change at any time.</p>
        </div>
      </section>

      {DIGEST_ENABLED && <DigestSignup where="top" />}

      {/* Brent's deals that beat the public fare today */}
      {dealStrip.length > 0 && (
        <section className="tr-deals">
          <div className="container">
            <p className="tr-deals-label">My rate beats today&apos;s public fare</p>
            <ul>
              {dealStrip.map((d) => (
                <li key={d.slug}>
                  <div className="tr-deals-info">
                    <p className="tr-deals-title">{d.title}</p>
                    <p className="tr-deals-meta">{d.ship} &middot; {d.when}</p>
                    <ul className="tr-deals-cabins">
                      {d.better.map((b) => (
                        <li key={b.room}>
                          <b>{b.room}</b> my rate {money(b.brent)} vs public {money(b.pub)}
                          <span className="tr-deals-save">save {money(b.save)} per person</span>
                          {d.credit && (
                            <span className="tr-deals-save tr-deals-credit">
                              + {money(d.credit.pp)} onboard credit{d.credit.perCabin ? " (" + money(d.credit.amount) + " per cabin)" : ""}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a className="btn btn-gold" href={"/deals/" + d.slug + "/"}>See my deal</a>
                </li>
              ))}
            </ul>
            <p className="tr-deals-note">
              Per person, double occupancy. Public fares are today&apos;s sale price on the cruise line&apos;s booking
              site.
              {dealStrip.some((d) => d.grat > 0) &&
                " Where my rate includes gratuities, the public fare shown has them added at $" +
                  GRATUITY_PP_NIGHT +
                  " per person, per night."}{" "}
              Rates and availability can change, so ask me to confirm before you book.
            </p>
          </div>
        </section>
      )}

      {listTab && (
        <ListingList
          key={listTab}
          tab={listTab}
          rows={listTab === "new" ? listing.newFares : listing.soldOut}
          guides={guides}
          since={listing.comparedWith}
          onClose={() => setListTab(null)}
        />
      )}

      {/* What moved: the net drops for the week, or the full list by window */}
      <section className="section" id="moves">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">{isNet ? "Net change since " + withDow(weekDrops.since) : "What moved"}</p>
              <h2>{winLabel}</h2>
              {isNet && (
                <p className="section-lede">
                  {weekDrops.count} fares are cheaper than they were a week ago and {weekDrops.increases} cost more. These are
                  the {weekDrops.rows.length} biggest drops. A fare that dropped and then came back up is not counted.
                </p>
              )}
            </div>
          </div>

          <div className="tr-controls">
            <div className="tr-seg" role="tablist" aria-label="Time window">
              {windows.map(([k, l]) => (
                <button key={k} type="button" className={win === k ? "is-on" : ""} onClick={() => { setWin(k); setAll(false); }}>{l}</button>
              ))}
            </div>
            {!isNet && (
              <>
                <div className="tr-seg" role="tablist" aria-label="Direction">
                  <button type="button" className={"tr-dn" + (dir === "drops" ? " is-on" : "")} onClick={() => { setDir("drops"); setAll(false); }}>Drops</button>
                  <button type="button" className={"tr-up" + (dir === "increases" ? " is-on" : "")} onClick={() => { setDir("increases"); setAll(false); }}>Increases</button>
                </div>
                <label className="tr-sort">
                  <span>Sort</span>
                  <select value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="dollars">Biggest dollar change</option>
                    <option value="percent">Biggest percent change</option>
                    <option value="soonest">Sailing soonest</option>
                  </select>
                </label>
              </>
            )}
          </div>
          {!isNet && (
            <div className="tr-chips" aria-label="Filters">
              {["All", ...SHIPS].map((sh) => (
                <button key={sh} type="button" className={"tr-fchip" + (ship === sh ? " is-on" : "")} onClick={() => { setShip(sh); setAll(false); }}>{sh === "All" ? "All ships" : sh}</button>
              ))}
              <span className="tr-chips-gap" aria-hidden="true" />
              {["All", ...ROOMS].map((r) => (
                <button key={r} type="button" className={"tr-fchip" + (room === r ? " is-on" : "")} onClick={() => { setRoom(r); setAll(false); }}>{r === "All" ? "All cabins" : r}</button>
              ))}
            </div>
          )}

          {isNet ? (
            <ul className="tr-list">
              {weekDrops.rows.map((m, i) => (
                <MoveRow key={m.ship + m.itin + m.sail + m.room + i} m={m} fares={fares} guides={guides} since={weekDrops.since} />
              ))}
            </ul>
          ) : list.length === 0 ? (
            <p className="tr-empty">
              No {dir === "drops" ? "price drops" : "price increases"} match these filters
              {win === "latest" ? " on " + shortDate(meta.lastChangeDate) : ""}.{" "}
              {win === "latest" ? "Try the 7 or 30 day view." : "Try clearing a filter."}
            </p>
          ) : (
            <>
              <p className="tr-count">{plural(list.length, "fare")}</p>
              <ul className="tr-list">
                {shown.map((m, i) => (
                  <MoveRow key={m.date + m.ship + m.itin + m.sail + m.room + i} m={m} fares={fares} guides={guides} />
                ))}
              </ul>
              {list.length > PAGE && (
                <p className="tr-more">
                  <button type="button" className="btn btn-outline" onClick={() => setAll(!all)}>
                    {all ? "Show fewer" : "Show all " + list.length}
                  </button>
                </p>
              )}
            </>
          )}
        </div>
      </section>

      {/* Sailing soon */}
      {soon.length > 0 && (
        <section className="section section--muted" id="sailing-soon">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">Next departures</p>
              <h2>Sailing soon</h2>
              <p className="section-lede">
                The lowest fare still on sale for the next few departures.
              </p>
            </div>
            <ul className="tr-soon">
              {soon.slice(0, 5).map((s) => (
                <li key={s.ship + s.itin + s.sail}>
                  <p className="tr-soon-date">{withDow(s.sail)}</p>
                  <p className="tr-soon-title">{s.itin}</p>
                  <p className="tr-soon-meta">
                    <span className={"tr-ship tr-ship--" + s.ship.toLowerCase()}>{s.ship}</span> {plural(s.nights, "night")}{" "}
                    <DealTag ship={s.ship} sail={s.sail} room={s.room} fares={fares} />
                  </p>
                  <p className="tr-soon-price">
                    from <b>{money(s.price)}</b> <span>{s.room}</span>
                  </p>
                  <RowLinks
                    ask={quoteHref({ ship: s.ship, cruise: s.nights + "-Night " + s.itin.replace(/^\d+-Night\s*/, ""), when: longDate(s.sail) })}
                    guide={guideLink(guides, s.ship, s.itin, s.sail)}
                    watch={watchLink(guides, s.ship, s.itin, s.sail)}
                  />
                </li>
              ))}
            </ul>
            <p className="tr-more">
              <a className="btn btn-outline" href="/this-week/">See every sailing in the next 14 days</a>
            </p>
          </div>
        </section>
      )}

      {/* Price watch + lowest */}
      <section className="section">
        <div className="container tr-two">
          <div id="price-watch">
            <div className="section-head">
              <div>
                <p className="eyebrow">Most active, past {meta.windowDays} days</p>
                <h2>Price watch</h2>
              </div>
            </div>
            <p className="tr-note">Sailings whose fares have changed the most. A busy sailing is one where waiting can pay, or cost you.</p>
            <ol className="tr-watch">
              {watch.map((w) => (
                <li key={w.ship + w.itin + w.sail}>
                  <div>
                    <p className="tr-watch-title">{w.itin}</p>
                    <p className="tr-watch-meta">
                      <span className={"tr-ship tr-ship--" + w.ship.toLowerCase()}>{w.ship}</span> sails {longDate(w.sail)}{" "}
                      <DealTag ship={w.ship} sail={w.sail} fares={fares} />
                    </p>
                  </div>
                  <div className="tr-watch-n">
                    <b>{w.moves}</b>
                    <span>{w.drops} down, {w.increases} up</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div id="lowest-per-night">
            <div className="section-head">
              <div>
                <p className="eyebrow">Interior cabins</p>
                <h2>Lowest per night</h2>
              </div>
            </div>
            <p className="tr-note">The cheapest interior fares today, ranked by price per person per night.</p>
            <ol className="tr-watch">
              {lowest.slice(0, 8).map((r) => (
                <li key={r.ship + r.itin + r.sail}>
                  <div>
                    <p className="tr-watch-title">{r.itin}</p>
                    <p className="tr-watch-meta">
                      <span className={"tr-ship tr-ship--" + r.ship.toLowerCase()}>{r.ship}</span> sails {longDate(r.sail)}{" "}
                      <DealTag ship={r.ship} sail={r.sail} room={r.room} fares={fares} />
                    </p>
                  </div>
                  <div className="tr-watch-n">
                    <b>{money(r.perNight)}</b>
                    <span>per night &middot; {money(r.price)} total</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Reference: the ships, the daily chart, and how to read the page */}
      <section className="section section--muted">
        <div className="container">
          <details className="tr-fold">
            <summary>
              <span>More detail</span>
              <small>The three ships today, daily price activity, and how to read this page</small>
            </summary>
            <div className="tr-fold-body">
              <h3>The three ships today</h3>
              <div className="tr-ships">
                {SHIPS.map((sh) => {
                  const b = byShip[sh];
                  const c = b.cheapestInteriorPerNight;
                  return (
                    <article className="tr-shipcard" key={sh}>
                      <p className={"tr-ship tr-ship--" + sh.toLowerCase()}>{sh}</p>
                      <h3>Sails from {b.port}</h3>
                      <dl>
                        <div><dt>Sailings priced</dt><dd>{b.sailings}</dd></div>
                        <div><dt>Fares tracked</dt><dd>{b.fares}</dd></div>
                        <div><dt>Median interior</dt><dd>{b.medianInterior ? money(b.medianInterior) : "n/a"}</dd></div>
                      </dl>
                      {c && (
                        <p className="tr-shipcard-low">
                          Lowest interior per night: <b>{money(c.perNight)}</b>, {c.itin}, {shortDate(c.sail)}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>

              <h3>Daily price activity</h3>
              <p className="tr-note">
                Since {longDate(meta.firstTracked)}: {totals.drops} drops and {totals.increases} increases recorded in the change log.
              </p>
              <div className="tr-chart-wrap">
                <ActivityChart timeline={timeline} />
                <p className="tr-legend">
                  <span><i className="tr-key tr-key--down" /> Drops</span>
                  <span><i className="tr-key tr-key--up" /> Increases</span>
                  <span className="tr-legend-note">Last 30 days with changes. Days with no check show no bar.</span>
                </p>
              </div>

              <h3>How to read this page</h3>
              <ul className="tr-read-list">
                <li><b>Prices are per person, double occupancy,</b> with taxes and fees included, at the sale price shown on the cruise line&apos;s booking site.</li>
                <li><b>A drop is not always a bargain.</b> Cabins sell out, and a fare that rose last week may still be below where it will be next month.</li>
                <li><b>Group rates and special offers are not shown here.</b> They can be lower. Ask for a quote on any sailing.</li>
                <li><b>This is an independent tracker,</b> not the cruise line, and fares can change at any time. Check the final price before you book.</li>
              </ul>
            </div>
          </details>
        </div>
      </section>

      <section className="cta">
        <div className="container cta-inner">
          <h2>See a fare you like?</h2>
          <p>Tell me the sailing and cabin and I will check availability and send your quote, with no booking fees.</p>
          <p className="tr-cta-btns">
            <a href="/contact/" className="btn btn-primary btn-lg">Get my free quote</a>
            <a href="/plan/" className="btn btn-gold btn-lg">Or build a free guide</a>
          </p>
        </div>
      </section>
    </>
  );
}
