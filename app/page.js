import Link from "next/link";
import Image from "next/image";
import { ships } from "./data/deals";
import { groups } from "./data/groups";
import WeeklyRotation from "./components/WeeklyRotation";
import { rotationPool, todayET } from "./lib/weeklyRotation";
import Testimonials from "./components/Testimonials";
import CommunityGroups from "./components/CommunityGroups";
import TrustStrip from "./components/TrustStrip";
import DealAlerts from "./components/DealAlerts";
import HeroTagline from "./components/HeroTagline";
import HeroPalms from "./components/HeroPalms";
import EscapeFinder from "./components/EscapeFinder";
import QuoteSection from "./components/QuoteSection";
import PostCard from "./components/PostCard";
import { sortedPosts } from "./data/posts";

export default function HomePage() {
  const flagship = groups.find((g) => g.featured) || groups[0];

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          {/* Plain responsive img: static export has no optimizer, so serve
              hand-made sizes and let phones pull the small file. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/deals/hero-beachcomber.jpg"
            srcSet="/deals/hero-beachcomber-mobile.jpg 800w, /deals/hero-beachcomber.jpg 1182w"
            sizes="100vw"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="hero-img"
          />
        </div>
        <div className="hero-overlay" />
        <div className="hero-sun" />
        <HeroPalms />
        <div className="container hero-inner">
          <div className="hero-banner">
            <span className="hero-banner-amount">
              <small>Up to</small>$100
            </span>
            <span className="hero-banner-text">
              <strong>Onboard credit</strong>
              <span>on most sailings</span>
            </span>
          </div>
          <p className="eyebrow eyebrow--light">Margaritaville at Sea specialist</p>
          <h1 className="hero-title">
            Your Margaritaville at Sea <em>cruise deals</em> and group expert.
          </h1>
          <HeroTagline />
          <p className="hero-subtitle">
            From quick Bahamas escapes to week-long Caribbean sailings, we find
            the best fares and group rates across all three ships, then handle
            every detail from quote to gangway.
          </p>
          <div className="hero-actions">
            <a href="#quote" className="btn btn-primary btn-lg">
              Get my free quote
            </a>
            <Link href="/deals" className="btn btn-glass btn-lg">
              See Cruise Deals
            </Link>
          </div>
          <p className="hero-note">
            No booking fees, and I usually reply within one business day. Or call
            or text <a href="tel:+15617779911">(561) 777-9911</a>.
          </p>
        </div>
        <svg
          className="hero-wave"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,44 C220,92 430,4 720,44 C1010,84 1230,12 1440,46 L1440,92 L0,92 Z"
          />
        </svg>
      </section>

      {/* Trust strip */}
      <TrustStrip />

      {/* Deals of the Week */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">This week&apos;s best fares</p>
              <h2>Deals of the week</h2>
            </div>
            <Link href="/deals" className="section-link">
              View all deals &rarr;
            </Link>
          </div>
          <WeeklyRotation pool={rotationPool()} builtOn={todayET()} />
          <p className="wdeal-rotate">
            New picks every Monday. See every offer on the{" "}
            <Link href="/deals">Cruise Deals page</Link>.
          </p>
        </div>
      </section>

      {/* Quote prompt: the form is the last thing on the page, so offer it here too */}
      <section className="quote-band" aria-label="Get a quote">
        <div className="container quote-band-inner">
          <div className="quote-band-copy">
            <h2>Don&apos;t see your dates or cabin?</h2>
            <p>
              Tell me the sailing you have in mind and I&apos;ll check the cabin
              and send your quote. No booking fees, and I usually reply within
              one business day.
            </p>
          </div>
          <div className="quote-band-actions">
            <a href="#quote" className="btn btn-primary btn-lg">
              Get my free quote
            </a>
            <a href="tel:+15617779911" className="btn btn-outline btn-lg">
              Call or text (561) 777-9911
            </a>
          </div>
        </div>
      </section>

      {/* Find your escape */}
      <section className="section" id="finder">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow">Not sure where to start?</p>
            <h2>Find your escape</h2>
            <p className="section-lede">
              Three quick taps and we&apos;ll match you to a Margaritaville at Sea
              sailing that fits, then send a free quote.
            </p>
          </div>
          <EscapeFinder />
        </div>
      </section>

      {/* Free cruise guide builder */}
      <section className="section">
        <div className="container plan-band">
          <div>
            <p className="eyebrow eyebrow--light">Free for every cruise</p>
            <h2>Get a personal guide to your cruise.</h2>
            <p>
              Pick any sailing and I&apos;ll build you a six-page guide: ports and
              what to do ashore, life onboard, what your fare covers, and a
              countdown with your real dates.
            </p>
            <Link href="/plan/" className="btn btn-primary btn-lg">
              Build my free guide
            </Link>
          </div>
          <Image
            src="/guide-preview.jpg"
            alt="Two pages from a sample cruise guide"
            width={656}
            height={608}
            className="plan-band-img"
          />
        </div>
      </section>

      {/* From the blog */}
      <section className="section section--muted">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">The MVAS Insider</p>
              <h2>Planning tips and ship guides</h2>
            </div>
            <Link href="/blog/" className="section-link">
              All articles &rarr;
            </Link>
          </div>
          <div className="blog-grid">
            {sortedPosts()
              .slice(0, 3)
              .map((p) => (
                <PostCard key={p.slug} p={p} compact />
              ))}
          </div>
        </div>
      </section>

      {/* Signpost: where do you want to wake up */}
      <section className="section signpost-section">
        <div className="container signpost-band">
          <div className="signpost-copy">
            <p className="eyebrow">Pick your paradise</p>
            <h2>Where do you want to wake up?</h2>
            <p>
              From Bahamas beaches to Western Caribbean adventures, point yourself
              at the island that&apos;s calling. Tell me where, and I&apos;ll match
              you to the sailing that gets you there.
            </p>
            <Link href="/cruises/" className="btn btn-primary btn-lg">
              Explore destinations
            </Link>
          </div>
          <div className="signpost-photo">
            <Image
              src="/signpost.jpg"
              alt="Key West mile-marker signpost on the beach with painted signs pointing to Nassau, Miami, Cancun, Havana and the Dry Tortugas over turquoise water"
              width={900}
              height={1394}
              className="signpost-photo-img"
            />
          </div>
        </div>
      </section>

      {/* Fleet */}
      <section id="fleet" className="section section--muted">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow">Three ships, endless island time</p>
            <h2>Meet the Margaritaville at Sea fleet</h2>
          </div>
          <div className="ship-grid">
            {ships.map((ship) => (
              <article className="ship-card" key={ship.id}>
                <div className="ship-media">
                  <Image
                    src={ship.image}
                    alt={ship.name}
                    width={640}
                    height={420}
                    className="ship-image"
                  />
                  {ship.status && (
                    <span className="ship-status">{ship.status}</span>
                  )}
                </div>
                <div className="ship-body">
                  <p className="deal-line">{ship.region}</p>
                  <h3>{ship.name}</h3>
                  {ship.homeport && (
                    <p className="deal-meta">Sails from {ship.homeport}</p>
                  )}
                  <p>{ship.blurb}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Current Group Cruises */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow">Sail with the PHlock</p>
            <h2>Current group cruises</h2>
          </div>

          {flagship && (
            <article className="group-feature">
              <div className="group-feature-media">
                <Image
                  src={flagship.image}
                  alt={flagship.name}
                  fill
                  sizes="(max-width: 860px) 100vw, 50vw"
                  className="group-feature-img"
                />
              </div>
              <div className="group-feature-body">
                <img
                  src={flagship.logo}
                  alt="Parrothead Drifters"
                  className="group-logo"
                  width={150}
                  height={128}
                />
                <h3 className="group-feature-title">{flagship.name}</h3>
                <p className="group-feature-tag">{flagship.tagline}</p>
                <ul className="group-facts">
                  <li>
                    <span>When</span>
                    {flagship.when}
                  </li>
                  <li>
                    <span>Ship</span>
                    {flagship.ship}
                  </li>
                  <li>
                    <span>Sailing</span>
                    {flagship.departurePort}
                  </li>
                  <li>
                    <span>Ports</span>
                    {flagship.itinerary}
                  </li>
                  <li>
                    <span>Fares</span>
                    {flagship.priceFrom}
                  </li>
                  {flagship.onboardCredit && (
                    <li>
                      <span>Bonus</span>
                      {flagship.onboardCredit}
                    </li>
                  )}
                </ul>
                <p className="group-feature-text">{flagship.blurb}</p>
                <div className="group-feature-actions">
                  <a
                    href={flagship.href}
                    target="_blank"
                    rel="noopener"
                    className="btn btn-primary"
                  >
                    {flagship.ctaLabel}
                  </a>
                  <Link href="/contact" className="btn btn-outline">
                    Ask About This Group
                  </Link>
                </div>
              </div>
            </article>
          )}

          <div className="group-cta-card">
            <div>
              <h3>Running your own group?</h3>
              <p>
                Reunions, birthdays, clubs, corporate trips: bring 6 cabins or
                more and unlock group pricing, perks, and a dedicated agent who
                handles the whole block.
              </p>
            </div>
            <Link href="/group-rates" className="btn btn-primary">
              Start a Group
            </Link>
          </div>
        </div>
      </section>

      {/* Join Our Community */}
      <CommunityGroups />

      {/* Why book */}
      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow">Why book with us</p>
            <h2>Margaritaville at Sea, done right</h2>
          </div>
          <div className="feature-grid">
            <div className="feature">
              <h3>Margaritaville specialist</h3>
              <p>
                We book Margaritaville at Sea every day, so we know the ships,
                the cabins, and the sailings that deliver the best value.
              </p>
            </div>
            <div className="feature">
              <h3>Group rate expert</h3>
              <p>
                Sailing with 6 cabins or more? We unlock group pricing, perks,
                and amenities you can&apos;t get booking on your own.
              </p>
            </div>
            <div className="feature">
              <h3>No booking fees</h3>
              <p>
                Our help is free. You get a real person to plan, book, and
                support your cruise from quote to gangway.
              </p>
            </div>
            <div className="feature">
              <h3>Personal service</h3>
              <p>
                One dedicated agent handles your booking start to finish. No call
                centers, no runaround.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Deal alerts email capture */}
      <DealAlerts />

      {/* Inline quote form */}
      <QuoteSection
        eyebrow="Ready to set sail?"
        title="Get your free quote"
        lede="Send your preferred ship, dates, and party size and I'll reply with the best available fare or group rate, usually within one business day. No fees, no obligation."
      />
    </>
  );
}
