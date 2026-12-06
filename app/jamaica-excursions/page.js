import JamaicaRequestForm from "../components/JamaicaRequestForm";
import { jamaicaReviews, FB_REVIEWS_URL, FB_REVIEWS_SUMMARY } from "../data/jamaicaReviews";
import { jamaicaPhotos, chrisLogo } from "../data/jamaicaPhotos";

const PATH = "/jamaica-excursions/";
const DESC =
  "Sailing to Ocho Rios or Montego Bay? Request a private guided Jamaica excursion with Chris, a local guide Brent Beasley recommends. Blue Hole, Dunn's River Falls, tubing, caves and more.";

export const metadata = {
  title: "Jamaica Excursions with Chris: Ocho Rios and Montego Bay",
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    siteName: "MVAS Cruise Deals",
    url: PATH,
    title: "Jamaica Excursions with Chris",
    description: DESC,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "MVAS Cruise Deals" }],
  },
};

const EXCURSIONS = [
  ["Blue Hole Adventure", "Cool cascades and swimming holes in the Jamaican hills."],
  ["Dunn's River Falls", "Jamaica's iconic terraced waterfall that you can climb."],
  ["White River Tubing", "Float the river on a tube and take in the scenery."],
  ["Horseback Riding", "Saddle up for a guided ride."],
  ["Bob Marley Tour", "A guided day built around the music and life of Bob Marley."],
  ["Green Grotto Caves", "Explore the caves with a guide."],
  ["Parasailing", "See the coast from high above the water."],
  ["Rafting", "Drift down a Jamaican river by raft."],
  ["Sightseeing Tour", "See the island's highlights with a local guide."],
  ["Not sure yet?", "Tell Chris what you enjoy and he will talk through options with you."],
];

const FAQS = [
  ["Do I pay anything on this page?", "No. This page only sends your request to Chris. Nothing is charged here."],
  ["Who will contact me?", "Chris will contact you directly, using the email or phone number you give. You also get a short confirmation email right away, and Brent Beasley is copied on your request."],
  ["What if I do not hear back?", "Call or text Chris at 876-441-3216, or call or text me at 561-777-9911 and I will follow up."],
  ["Which ports does Chris work from?", "Ocho Rios and Montego Bay."],
  ["Can I ask about something that is not on the list?", "Yes. Choose \"I would like to discuss options\" in the form and tell Chris what you have in mind."],
  ["Is this part of my cruise?", "No. This is a separate, private arrangement between you and Chris. It is not sold or run by Margaritaville at Sea, so make sure you plan to be back well before your ship sails."],
  ["Is this site affiliated with Margaritaville at Sea?", "No. This is an independent travel advisor site, and Chris Jamaica Tours is an independent business."],
];

export default function JamaicaExcursionsPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  const featured = jamaicaReviews.filter((r) => r.featured);
  const rest = jamaicaReviews.filter((r) => !r.featured);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="jx-hero">
        <div className="container jx-hero-grid">
          <div className="jx-hero-copy">
            {chrisLogo && (
              <p className="jx-hero-logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={chrisLogo.src} alt={chrisLogo.alt} width={chrisLogo.width} height={chrisLogo.height} />
              </p>
            )}
            <p className="eyebrow eyebrow--light">Ocho Rios and Montego Bay</p>
            <h1>Do you want the best day in Jamaica, with outstanding personal service?</h1>
            <p className="jx-recommend">I recommend Chris.</p>
            <p className="jx-lede">
              Sailing to Jamaica with Margaritaville at Sea? Tell Chris which excursion you have in mind and he will
              contact you directly to plan it. His guests say it best, and you can read their words below.
            </p>
            <ul className="jx-points">
              <li>Private, personal guided days in Ocho Rios and Montego Bay</li>
              <li>Chris replies to you directly</li>
              <li>No payment taken on this page</li>
            </ul>
            <p className="jx-proof">
              <b>{FB_REVIEWS_SUMMARY}.</b>{" "}
              <a href={FB_REVIEWS_URL} target="_blank" rel="noopener">
                Read them on Facebook<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
          <div className="jx-card" id="request">
            <h2>Request your excursion</h2>
            <p className="jx-card-sub">It takes about a minute. Referred by Brent Beasley.</p>
            <JamaicaRequestForm />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow">How it works</p>
            <h2>Three simple steps</h2>
          </div>
          <ol className="jx-steps">
            <li>
              <span>1</span>
              <h3>Send your request</h3>
              <p>Tell Chris your ship, your date in port, how many are in your group and the excursion you like.</p>
            </li>
            <li>
              <span>2</span>
              <h3>Chris contacts you</h3>
              <p>He reaches out to you directly. Brent Beasley is copied on your request so nothing gets lost.</p>
            </li>
            <li>
              <span>3</span>
              <h3>Plan it together</h3>
              <p>You go over the details with Chris, then enjoy your day in Jamaica.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section section--muted" id="reviews">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow">What guests say</p>
            <h2>Real reviews from Chris&apos;s Facebook page</h2>
            <p className="section-lede">
              {FB_REVIEWS_SUMMARY}. Several guests were cruise passengers, and a few were guided by Chris&apos;s team on
              the day, so these are the words of people who took the same kind of day you are planning.
            </p>
          </div>
          <div className="jx-feat">
            {featured.map((r) => (
              <figure className="jx-review jx-review--big" key={r.name + r.when}>
                <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption>
                  <b>{r.name}</b>, {r.when}
                  {r.note ? <span> &middot; {r.note}</span> : null}
                  <i>Recommends on Facebook</i>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="jx-reviews">
            {rest.map((r) => (
              <figure className="jx-review" key={r.name + r.when}>
                <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption>
                  <b>{r.name}</b>, {r.when}
                  <i>Recommends on Facebook</i>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {jamaicaPhotos.length > 0 && (
        <section className="section" id="photos">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">A look at the day</p>
              <h2>Photos</h2>
            </div>
            <div className="jx-photos">
              {jamaicaPhotos.map((p) => (
                <figure key={p.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.alt} loading="lazy" />
                  {p.credit ? <figcaption>Photo: {p.credit}</figcaption> : null}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" id="excursions">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow">Excursions</p>
            <h2>Pick your Jamaica day</h2>
            <p className="section-lede">Choose one in the form, or ask Chris to talk through options.</p>
          </div>
          <ul className="jx-grid">
            {EXCURSIONS.map(([n, t]) => (
              <li key={n}>
                <h3>{n}</h3>
                <p>{t}</p>
              </li>
            ))}
          </ul>
          <p className="jx-more">
            <a className="btn btn-primary btn-lg" href="#request">
              Request your excursion
            </a>
          </p>
        </div>
      </section>

      <section className="section section--muted" id="about">
        <div className="container jx-two">
          <div>
            <p className="eyebrow">Your guide</p>
            <h2>Meet Chris</h2>
            {chrisLogo && (
              <p className="jx-logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={chrisLogo.src} alt={chrisLogo.alt} width={chrisLogo.width} height={chrisLogo.height} />
              </p>
            )}
            <p>
              Chris runs Chris Jamaica Tours and offers personal guided tours of Jamaica from Ocho Rios and Montego Bay.
              You deal with him directly, from your first message to your day in port.
            </p>
            <p>
              <a href="https://www.chrisjamaicatours.com/" target="_blank" rel="noopener">
                Visit chrisjamaicatours.com<span className="sr-only"> (opens in a new tab)</span>
              </a>
              {" "}&middot;{" "}
              <a href="https://www.facebook.com/ChrisJamaicaTours" target="_blank" rel="noopener">
                Chris on Facebook<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
          <div>
            <p className="eyebrow">Your advisor</p>
            <h2>Why I recommend him</h2>
            <p>
              I am Brent Beasley, a travel advisor with Cruises Tours and Travel. I connect my Margaritaville at Sea
              guests with Chris because his guests consistently talk about the same thing: how well he looks after them.
            </p>
            <p>
              Questions about your cruise? Call or text me at <a href="tel:+15617779911">561-777-9911</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-head">
            <h2>Good to know</h2>
          </div>
          <div className="faq-list">
            {FAQS.map(([q, a]) => (
              <details className="faq-item" key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta-inner">
          <h2>Ready to plan your day in Jamaica?</h2>
          <p>Send Chris your request and he will take it from there.</p>
          <a href="#request" className="btn btn-primary btn-lg">
            Request your excursion
          </a>
        </div>
      </section>

      <section className="section jx-legal" id="terms">
        <div className="container">
          <h2>Important: please read</h2>
          <p>
            <b>You are booking with Chris, not with me.</b> Chris Jamaica Tours is a separate, independent business. Any
            excursion, tour or transportation you arrange through this page is arranged directly between you and Chris Jamaica
            Tours. Brent Beasley and Cruises Tours and Travel are not affiliated with Chris Jamaica Tours or its owner, guides,
            drivers or staff in any way, are not a party to your arrangement with them, and do not provide, operate, supervise or
            guarantee any excursion.
          </p>
          <p>
            Brent Beasley and Cruises Tours and Travel make no representation or warranty about the services, safety, schedules,
            prices or quality of anything Chris Jamaica Tours provides. By sending a request through this page you agree that
            you use these services at your own risk, and you release Brent Beasley and Cruises Tours and Travel, and their
            owners, employees and agents, from any claim, loss, injury, damage, delay or expense arising from or connected with
            any excursion, tour or transportation you arrange with Chris Jamaica Tours. Any questions, changes, payments,
            cancellations, refunds or complaints are between you and Chris Jamaica Tours.
          </p>
          <p>
            Excursions arranged with Chris are separate from your cruise booking and are not sold, run or guaranteed by
            Margaritaville at Sea or any cruise line. Your ship sails on its own schedule and will not wait for you, so plan to be
            back well before all-aboard time. Reviews on this page are quoted from Chris Jamaica Tours&apos; public Facebook page and
            are the opinions of those guests. Your request is sent to Chris, with a copy to Brent Beasley, and is used only to
            arrange your excursion.
          </p>
          <p className="jx-legal-line">
            This page is not affiliated with or endorsed by Margaritaville at Sea or any cruise line. Brent Beasley, Cruises
            Tours and Travel, FL Seller of Travel #ST150140.
          </p>
        </div>
      </section>
    </>
  );
}
