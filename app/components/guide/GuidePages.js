"use client";

import { useEffect, useState } from "react";
import { BRENT } from "../../data/guideContent.js";
import { ZBB_UPDATED_LONG } from "../../data/zacBrown";
import { quoteHref } from "../../lib/quote";
import { WATCH_ENABLED } from "../../lib/watchConfig.js";
import { DROP_MIN, usd } from "../../lib/watch.js";
import { excursionUrl, portExcursionUrl, jamaicaGuideUrl, EXCURSION_DISCLOSURE } from "../../lib/excursions";

// The six Letter-size pages of a guide (seven for the Zac Brown meet-up sailings). Pure presentation: every string comes
// from buildGuide() in app/lib/guide.js.

const Foot = ({ n, total = 6 }) => (
  <footer className="gd-foot">
    <span>
      {BRENT.name} &middot; Call or text {BRENT.phone} &middot; {BRENT.site}
    </span>
    <b>{n} of {total}</b>
  </footer>
);

const PageHead = ({ eyebrow, title, size }) => (
  <header className="gd-hero gd-hero--page">
    <div className="gd-eyebrow">{eyebrow}</div>
    <h2 style={size ? { fontSize: size } : undefined}>{title}</h2>
  </header>
);

const Items = ({ items, className }) => (
  <ul className={"gd-list" + (className ? " " + className : "")}>
    {items.map(([b, t]) => (
      <li key={b}>
        <b>{b}</b> {t}
      </li>
    ))}
  </ul>
);

export function Page1({ g }) {
  const where = g.oneWay
    ? "FROM " + g.hp.city.toUpperCase() + " TO " + g.arriveHp.city.toUpperCase()
    : "FROM " + g.hp.city.toUpperCase() + ", " + g.hp.state.toUpperCase();
  return (
    <section className="gd-page" data-page="1" aria-label={"Page 1 of " + g.pages}>
      <header className="gd-hero">
        <div className="gd-eyebrow">
          MARGARITAVILLE AT SEA {g.ship.toUpperCase()} &middot; {where}
        </div>
        <h1 style={{ fontSize: g.headSize }}>{g.title}.</h1>
        <p className="gd-lede">{g.lede}</p>
      </header>
      <div className="gd-stats">
        {g.stats.map((s) => (
          <div key={s.small}>
            <strong>{s.big}</strong>
            <span>{s.small}</span>
          </div>
        ))}
      </div>
      {g.booked && (
        <aside className="gd-booked">
          <h2>Already Booked? You&apos;re Not Too Late.</h2>
          <p>
            Booked directly with Margaritaville at Sea? Move your reservation to me and get{" "}
            <b>up to $100 in onboard credit</b> (varies by cabin and sailing), at no extra cost.
          </p>
          <p>Send me your name and sail date, and I&apos;ll check yours. No pressure. Fins up! <i>Brent</i></p>
          <p className="gd-booked-fine">
            Transfers usually need to happen at least 30 days before you sail. GovX and casino rates do not apply.
          </p>
        </aside>
      )}
      <div className="gd-body gd-cols">
        <div>
          <h2>Your route</h2>
          <ol className="gd-route">
            {g.route.map((r, i) => (
              <li key={i}>
                <span className={"gd-dot gd-dot--" + r.kind} aria-hidden="true">{r.tag}</span>
                <div>
                  <b>{r.title}</b>
                  <p>{r.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="gd-callout gd-callout--teal">
            <b>Time onboard</b>
            <p>{g.seaNote}</p>
          </div>
        </div>
        <div>
          <h2>The ship at a glance</h2>
          {g.glance.map(([h, t]) => (
            <div className="gd-glance" key={h}>
              <b>{h}</b>
              <p>{t}</p>
            </div>
          ))}
          <div className="gd-callout gd-callout--navy">
            <b>A note from Brent</b>
            <p>{g.note}</p>
          </div>
        </div>
      </div>
      <div className="gd-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={"/deals/" + g.ship.toLowerCase() + ".jpg"} alt="" />
      </div>
      <Foot n={1} total={g.pages} />
    </section>
  );
}

export function Page2({ g }) {
  return (
    <section className={"gd-page gd-ports gd-ports--" + g.density} data-page="2" aria-label={"Page 2 of " + g.pages}>
      <PageHead eyebrow="YOUR PORTS OF CALL" title={g.portsHead} />
      <div className="gd-body">
        {g.ports.map((p) => (
          <article className="gd-port" key={p.n}>
            <div className="gd-port-top">
              <h3>
                {p.n}. {p.name}
              </h3>
              <span>
                {p.mood}
                {p.overnight ? " (overnight)" : ""}
              </span>
              {jamaicaGuideUrl(p.key, g.ship) ? (
                <a
                  className="gd-seg-btn gd-seg-btn--pick"
                  href={jamaicaGuideUrl(p.key, g.ship)}
                  target="_blank"
                  rel="noopener"
                >
                  A private day with Chris<span className="sr-only"> in {p.name}, recommended, opens in a new tab</span>{" "}
                  <span aria-hidden="true">&rarr;</span>
                </a>
              ) : (
                <a
                  className="gd-seg-btn"
                  href={portExcursionUrl(p.key)}
                  target="_blank"
                  rel="noopener"
                >
                  Book excursions<span className="sr-only"> in {p.name}, opens in a new tab</span>{" "}
                  <span aria-hidden="true">&rarr;</span>
                </a>
              )}
            </div>
            <div className="gd-port-grid">
              <ul>
                {p.bullets.slice(0, g.bulletsPer).map(([b, t]) => (
                  <li key={b}>
                    <b>{b}</b> {t}
                  </li>
                ))}
              </ul>
              <div className="gd-tip">
                <b>Good to know:</b> {p.tip}
              </div>
            </div>
          </article>
        ))}
        <div className="gd-callout gd-callout--gold gd-two">
          <div>
            <b>{g.season.h}</b>
            <p>{g.season.t}</p>
          </div>
          <div>
            <b>{g.passport.h}</b>
            <p>{g.passport.t}</p>
          </div>
        </div>
        <p className="gd-seg-note">
          <a href={excursionUrl("/")} target="_blank" rel="noopener">
            Browse every shore excursion<span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          for your ports. {EXCURSION_DISCLOSURE}
        </p>
      </div>
      {g.density === "spare" && (
        <div className="gd-photo gd-photo--ports">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={"/deals/" + g.ship.toLowerCase() + ".jpg"} alt="" />
        </div>
      )}
      <Foot n={2} total={g.pages} />
    </section>
  );
}

export function Page3({ g }) {
  const o = g.onboard;
  return (
    <section className="gd-page gd-onboard" data-page="3" aria-label={"Page 3 of " + g.pages}>
      <PageHead eyebrow={o.eyebrow.toUpperCase()} title={o.title} />
      <div className="gd-body gd-cols">
        <div>
          <h2>Where to eat</h2>
          <div className="gd-label">Included in your fare</div>
          <Items items={o.eat.included} />
          <div className="gd-label gd-label--warm">Specialty and extra cost</div>
          <Items items={o.eat.specialty} />
          <div className="gd-tip gd-tip--wide">
            <b>Foodie tip:</b> {o.eat.tip}
          </div>
        </div>
        <div>
          <h2>Drinks and live music</h2>
          <Items items={o.drinks} />
          <h2 className="gd-h2-gap">Pools and play</h2>
          <Items items={o.play} />
        </div>
      </div>
      <div className="gd-nights">
        <h2>Nights worth staying up for</h2>
        <div className="gd-nights-grid">
          {o.nights.map(([h, t]) => (
            <div key={h}>
              <b>{h}</b>
              <p>{t}</p>
            </div>
          ))}
        </div>
        <p className="gd-small">{o.nightsNote}</p>
      </div>
      <Foot n={3} total={g.pages} />
    </section>
  );
}

// What this sailing costs in each cabin category, from the daily fare check.
function Fares({ f }) {
  return (
    <div className="gd-fares">
      <div className="gd-fares-head">
        <h2>What your sailing costs</h2>
        <span>As of {f.asOf}</span>
      </div>
      <ul className="gd-fares-grid">
        {f.rows.map((r) => (
          <li key={r.room}>
            <span>{r.room}</span>
            <strong>{r.price}</strong>
            <i>{r.step}</i>
            {r.low && <em>{r.low}</em>}
          </li>
        ))}
      </ul>
      <p className="gd-small">{f.note}</p>
      <p className="gd-fares-watch">
        <b>Price watch:</b> {f.move ? f.move + " " : ""}Full fare history: {BRENT.site}/trends
      </p>
    </div>
  );
}

export function Page4({ g }) {
  const c = g.covers;
  return (
    <section className={"gd-page gd-covers" + (g.fares ? " gd-covers--fares" : "")} data-page="4" aria-label={"Page 4 of " + g.pages}>
      <PageHead eyebrow="BEFORE YOU BOOK" title="What your fare covers." />
      <div className="gd-body">
        <div className="gd-two gd-two--cards">
          <div className="gd-card gd-card--yes">
            <div className="gd-label">Included</div>
            <ul className="gd-ticks">
              {c.included.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="gd-card gd-card--no">
            <div className="gd-label gd-label--warm">Not included</div>
            <ul className="gd-ticks gd-ticks--no">
              {c.extra.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="gd-two gd-two--stats">
          <div className="gd-bignum">
            <strong>$22 / $25</strong>
            <span>
              Daily gratuity per person, per night (staterooms / suites), added to
              your onboard account.
            </span>
          </div>
          <div className="gd-bignum">
            <strong>20%</strong>
            <span>
              Service charge on drinks, specialty dining, in-room dining and spa.
            </span>
          </div>
        </div>
        <p className="gd-small gd-small--center">
          {c.fuelNote ? c.fuelNote + " " : ""}Some of my rates already include
          gratuities. I spell out exactly what is included in your quote.
        </p>
        {g.fares && <Fares f={g.fares} />}
        <div className="gd-two">
          <div>
            <h2>Packages worth a look</h2>
            <Items items={g.packages} />
          </div>
          <div>
            <h2>Choosing your stateroom</h2>
            <Items items={g.staterooms} />
            <div className="gd-tip gd-tip--wide">
              <b>Suite perk:</b> suite guests get the earliest arrival windows and
              the VIP check-in lane. Not sure which category? Tell me how you like
              to cruise and I'll match you.
            </div>
            <div className="gd-tip gd-tip--wide">
              <b>Quiet cabin tip:</b> pick a cabin with other cabins above and
              below it. Avoid a room under the buffet or over a lounge, where noise
              and music can carry.
            </div>
          </div>
        </div>
      </div>
      <Foot n={4} total={g.pages} />
    </section>
  );
}

// The terminal list as real check boxes. Ticks are remembered on this device
// for this sailing; on paper they print as empty boxes to tick by hand.
function Checklist({ id, items }) {
  const key = "gd-packed-" + id;
  const [done, setDone] = useState([]);
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(key) || "[]");
      if (Array.isArray(saved)) setDone(saved.filter((n) => Number.isInteger(n)));
    } catch {
      /* start with an empty list */
    }
  }, [key]);
  function toggle(n) {
    const next = done.indexOf(n) === -1 ? done.concat(n) : done.filter((x) => x !== n);
    setDone(next);
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* the box still ticks on screen */
    }
  }
  return (
    <>
      <div className="gd-checks-head">
        <h2>Bring to the terminal</h2>
        <span className="gd-checks-count gd-noprint" aria-live="polite">
          {done.length} of {items.length} packed
        </span>
      </div>
      <ul className="gd-ticks gd-checks">
        {items.map((t, n) => (
          <li key={t}>
            <label>
              <input type="checkbox" checked={done.indexOf(n) !== -1} onChange={() => toggle(n)} />
              <span>{t}</span>
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}

export function Page5({ g }) {
  const r = g.ready;
  return (
    <section className="gd-page gd-ready" data-page="5" aria-label={"Page 5 of " + g.pages}>
      <PageHead
        eyebrow={"SAILING FROM " + g.hp.city.toUpperCase()}
        title="Getting ready to sail."
      />
      <div className="gd-body gd-cols">
        <div>
          <h2>Your countdown</h2>
          <ol className="gd-count">
            {r.countdown.map((c) => (
              <li key={c.h + c.date}>
                <span className="gd-count-date">
                  <b>{c.date}</b>
                  {c.sub && <i>{c.sub}</i>}
                </span>
                <div>
                  <b>{c.h}</b>
                  <p>{c.t}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <Checklist id={g.id + "-" + g.dep} items={r.bring} />
          <div className="gd-callout gd-callout--teal">
            <b>Parking</b>
            <p>
              {r.parking}
              {r.parkingLink && (
                <>
                  {" "}
                  <a href={r.parkingLink.href} target="_blank" rel="noopener">{r.parkingLink.label}</a>
                </>
              )}
            </p>
          </div>
          <div className="gd-callout gd-callout--gold">
            <b>{r.protect.h}</b>
            <p>{r.protect.t}</p>
            {r.protect.storm && <p className="gd-storm">{r.protect.storm}</p>}
          </div>
        </div>
      </div>
      <div className="gd-tips">
        <h2>{g.brent.experience ? "Tips from " + g.brent.experience : "Tips from Brent"}</h2>
        <div className="gd-tips-grid">
          {r.tips.map((t, i) => (
            <div key={t.h}>
              <span className="gd-dot gd-dot--port" aria-hidden="true">{i + 1}</span>
              <b>{t.h}</b>
              <p>{t.t}</p>
            </div>
          ))}
        </div>
      </div>
      <Foot n={5} total={g.pages} />
    </section>
  );
}

export function Page6({ g }) {
  const when = g.depLong.replace(/^\w+, /, "");
  const quoteUrl =
    "https://" + BRENT.site + quoteHref({ ship: g.ship, cruise: g.fullTitle, when });
  // The free "email me if this fare drops" form lives on this sailing's page. Only offered
  // while the form is on and there are fresh fares to watch, like the screen-only card.
  const watchUrl = WATCH_ENABLED && g.fares ? "/sailings/" + g.id + "/#watch" : "";
  const textUrl =
    "sms:" + BRENT.phoneHref.replace("tel:", "") + "?&body=" +
    encodeURIComponent(
      "Hi Brent, I'd like to book the " + g.fullTitle + " on " + when + ".\n\n" +
      "My name:\nNumber of guests:\nCabin type (interior, ocean view, balcony or suite):"
    );
  return (
    <section className="gd-page gd-book" data-page={g.pages} aria-label={"Page " + g.pages + " of " + g.pages}>
      <PageHead eyebrow="READY TO BOOK?" title="Let's get you on board." />
      <div className="gd-body">
        <div className="gd-bookhero">
          <div className="gd-bookhero-main">
            <div className="gd-label gd-label--gold">Book with Brent</div>
            <h3>The same cruise, with a real person on your side.</h3>
            <ul className="gd-ticks gd-ticks--light">
              <li>$0 booking fees, from first question to gangway.</li>
              <li>Onboard credit on most sailings, up to $100.</li>
              <li>I watch fares and flag price drops and new promos for you.</li>
              <li>I track every deadline, from deposits to final payment to documents.</li>
              <li>I handle the changes that need a phone call, so you never wait on hold.</li>
            </ul>
          </div>
          <div className="gd-bookhero-next">
            <div className="gd-label">Your next step</div>
            <a className="gd-bigphone" href={BRENT.phoneHref}>
              {BRENT.phone}
            </a>
            <p className="gd-next-sub">Call or text any time.</p>
            <p className="gd-next-ask">
              Tell me you want the <b>{g.fullTitle}</b> on <b>{when}</b> and how many
              are traveling. I will hold your cabin and send your quote.
            </p>
            <div className="gd-next-btns">
              <a className="gd-next-link" href={textUrl}>
                Text me to book
              </a>
              <a className="gd-next-link gd-next-link--alt" href={quoteUrl}>
                Quote online
              </a>
            </div>
            <span className="gd-next-mail">{BRENT.email}</span>
          </div>
        </div>
        <h2>Ways to sail for less, and with more friends</h2>
        <div className="gd-two gd-two--cards">
          <div className="gd-card">
            <h3>Bring the crew</h3>
            <p>
              Reunions, birthdays, clubs or work trips. Book 6 or more cabins and
              unlock group pricing and perks, with one agent running the whole block.
            </p>
          </div>
          <div className="gd-card">
            <h3>Lock it in early</h3>
            <p>
              Cabins and rates change. Reserve now and I will keep watching the fare
              for drops and new promos after you book.
              {watchUrl && (
                <>
                  {" "}Not ready yet? Get a free email if a fare for this sailing drops
                  by {usd(DROP_MIN)} or more:{" "}
                  <a href={"https://" + BRENT.site + watchUrl} target="_blank" rel="noopener">
                    {BRENT.site + watchUrl.replace("#watch", "")}
                  </a>
                </>
              )}
            </p>
          </div>
          <div className="gd-card gd-card--wide">
            <p>
              <b>Booked directly with the cruise line?</b> You may qualify for onboard credit.
              Text a photo of your confirmation to {BRENT.phone} and I will review it, at no
              cost. {BRENT.site}/booking-review
            </p>
          </div>
        </div>
        {g.zbbHint && (
          <div className="gd-tip gd-tip--wide">
            {g.zbbHint.text} Details: <b>{BRENT.site}{g.zbbHint.href}</b>
          </div>
        )}
        <p className="gd-small gd-small--center">
          After you book, add packages in the cruise line's Cruise Control portal. I handle
          anything that needs a call.
        </p>
        <p className="gd-fine">
          Ship and port details as published by Margaritaville at Sea; itineraries,
          pricing and policies are subject to change. Prepared for the {g.depLong}{" "}
          sailing and built on {g.built}. Ports and sailing dates last confirmed with
          the cruise line on {g.datesChecked}. Independent travel advisor, not affiliated with or endorsed by
          Margaritaville at Sea. {BRENT.cred}. GovX and Casino rates do not qualify
          for advertised deals or onboard credit.
        </p>
      </div>
      <Foot n={g.pages} total={g.pages} />
    </section>
  );
}

// Only the three Nassau meet-up sailings: the concert, in the cruise line's own
// words and prices (see app/data/zacBrown.js). Sits before the booking page.
export function PageZbb({ g }) {
  const z = g.zbb;
  return (
    <section className="gd-page gd-zbb" data-page="6" aria-label={"Page 6 of " + g.pages}>
      <PageHead eyebrow="YOUR SAILING HAS A CONCERT" title={z.title + "."} size="40px" />
      <div className="gd-body">
        <p className="gd-zbb-intro">
          <b>{z.dateLong}, {z.where}.</b> {z.intro}
        </p>
        <div className="gd-zbb-top">
          <div>
            <h2>Concert day</h2>
            <ul className="gd-zbb-sched">
              {z.schedule.map(([t, w]) => (
                <li key={t}>
                  <b>{t}</b> {w}
                </li>
              ))}
            </ul>
            <p className="gd-small">{z.scheduleNote}</p>
          </div>
          <div>
            <h2>Included with your fare</h2>
            <div className="gd-callout gd-callout--teal">
              <b>{z.included.name}</b>
              <p>{z.included.text}</p>
            </div>
            <h2 className="gd-zbb-h2">Watch from your ship</h2>
            <p className="gd-small">
              The concert streams live on every ship&apos;s pool deck. {z.watch.short}
            </p>
          </div>
        </div>
        <h2>Concert upgrades</h2>
        <table className="gd-zbb-table">
          <tbody>
            {z.tiers.map(([n, price, , short]) => (
              <tr key={n}>
                <td>
                  <b>{n}</b>
                </td>
                <td className="gd-zbb-price">{price}</td>
                <td>{short}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="gd-small">{z.tiersNoteShort}</p>
        <h2>Or make it a pool day: Bahama Bay Pool Club</h2>
        <table className="gd-zbb-table">
          <tbody>
            {z.bahamaBay.options.map(([n, price, , short]) => (
              <tr key={n}>
                <td>
                  <b>{n.replace("All-Inclusive Pool Viewing Party, ", "Pool Viewing Party, ")}</b>
                </td>
                <td className="gd-zbb-price">{price}</td>
                <td>{short}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="gd-small">{z.bahamaBay.short}</p>
        <div className="gd-callout gd-callout--gold">
          <b>Booking the upgrades</b>
          <p>
            Add upgrades yourself in Cruise Control after you book. Prices are the cruise
            line&apos;s as of {ZBB_UPDATED_LONG} and can change. Call or text {BRENT.phone} and
            I will help you choose. Full details: mvascruisedeals.com/zac-brown-nassau
          </p>
        </div>
      </div>
      <Foot n={6} total={g.pages} />
    </section>
  );
}

export default function GuidePages({ g }) {
  return (
    <>
      <Page1 g={g} />
      <Page2 g={g} />
      <Page3 g={g} />
      <Page4 g={g} />
      <Page5 g={g} />
      {g.zbb && <PageZbb g={g} />}
      <Page6 g={g} />
    </>
  );
}
