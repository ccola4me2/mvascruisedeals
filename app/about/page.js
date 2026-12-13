import Testimonials from "../components/Testimonials";

export const metadata = {
  title: "About Me",
  description:
    "Meet Brent Beasley, an independent travel advisor who specializes in Margaritaville at Sea cruises, matching travelers and groups with the best available fares.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">Who I am</p>
          <h1>About Me</h1>
          <p className="page-lede">
            I&apos;m a travel advisor whose main focus is Margaritaville at
            Sea. Whether it&apos;s a couple&apos;s quick getaway or a 200-guest
            group, I get you the best available rate and handle the details.
          </p>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container about-brent">
          <div className="about-brent-head">
            <img
              src="/brent-beasley.jpg"
              alt="Brent Beasley"
              className="about-photo"
              width={308}
              height={398}
            />
            <p className="eyebrow">Meet your advisor</p>
            <h2>Hi, I&apos;m Brent Beasley</h2>
            <p className="about-credentials">
              Independent travel advisor
              <br />
              FL Seller of Travel #TI128169
            </p>
          </div>
          <div className="about-brent-body">
            <p>
              I&apos;m an independent travel advisor, and
              Margaritaville at Sea is my specialty. I sail these ships, I know
              their cabins and itineraries, and there&apos;s nothing I enjoy more
              than helping people trade the everyday grind for a little island
              time.
            </p>
            <p>
              I&apos;m also part of the Parrothead community and help lead the
              International Parrothead Day Cruise, so I&apos;ve seen firsthand how
              a Margaritaville at Sea sailing brings people together, whether
              it&apos;s two travelers or a whole crew of friends.
            </p>
            <p>
              <strong>My mission is simple:</strong> get you the best value on
              the right sailing, with no booking fees and a real person in your
              corner from your first question to the moment you step off the
              ship. When you book with me, your trip gets the same care I would
              give my own.
            </p>
            <p className="about-signature">Brent Beasley</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Margaritaville at Sea is my number one focus</h2>
          <p>
            Because Margaritaville at Sea is my top priority, I know it inside
            out: all three ships, every cabin category, the itineraries, and the
            sailings that deliver the most island time for your money. When
            there&apos;s a fare drop or a promotion worth grabbing, I spot it and
            pass it along. I am also happy to help with other cruise lines, so
            just ask.
          </p>

          <h2>Individuals and groups</h2>
          <p>
            Booking for two? I&apos;ll find your best fare and cabin. Booking for
            a crowd? Group rates on Margaritaville at Sea can unlock reduced
            pricing, perks, and amenities you can&apos;t get on your own, and I
            manage the whole block so every guest is taken care of.
          </p>

          <h2>How it works</h2>
          <ol>
            <li>
              <strong>Tell me your trip.</strong> Ship, dates, party size, and any
              must-haves.
            </li>
            <li>
              <strong>I find your rate.</strong> I check every matching sailing
              and, for groups, secure group pricing and a cabin block.
            </li>
            <li>
              <strong>You sail.</strong> I book it, apply every perk you qualify
              for, and support you all the way to the port.
            </li>
          </ol>

          <h2>My promise</h2>
          <p>
            No booking fees and no pressure, just honest advice from someone who
            loves Margaritaville at Sea as much as you do.
          </p>

          <p className="form-note">
            MVAS Cruise Deals is operated by Brent Beasley, an independent
            travel advisor (FL Seller of Travel #TI128169). This site is not
            affiliated with or endorsed by Margaritaville at Sea; all trademarks
            belong to their respective owners.
          </p>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
