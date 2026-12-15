import BookingReviewForm from "../components/BookingReviewForm";

export const metadata = {
  title: "Booked Directly? Onboard Credit Review",
  description:
    "Booked your Margaritaville at Sea cruise directly with the cruise line? You may qualify for onboard credit. Send me your confirmation and I will review it for credit and current offers, at no cost.",
  alternates: { canonical: "/booking-review/" },
  openGraph: {
    type: "website",
    siteName: "MVAS Cruise Deals",
    url: "/booking-review/",
    title: "Booked directly? You may qualify for onboard credit",
    description:
      "Send me your Margaritaville at Sea confirmation and I will review it for onboard credit and current offers, at no cost.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "MVAS Cruise Deals: Margaritaville at Sea deals and group rates" }],
  },
};

const STEPS = [
  ["Send me your confirmation", "Text a photo or email a copy. You can cover your card details. I only need the ship, sailing date, cabin type, total price paid and reservation number."],
  ["I review it", "I check it for onboard credit and any current offers that apply to your sailing."],
  ["I call or text you", "I tell you what I found, in plain language, and answer your questions."],
  ["You decide", "There is no cost and no obligation. Nothing happens without your say-so."],
];

export default function BookingReviewPage() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">Free booking review</p>
          <h1>Booked directly with Margaritaville at Sea? You may qualify for onboard credit.</h1>
          <p className="page-lede">
            Many sailings carry up to $100 onboard credit, and a cruise booked directly with the cruise line can be
            eligible. Send me your confirmation and I will review it for onboard credit and current offers, at no
            cost.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="request-panel">
            <h2>Send me your booking</h2>
            <p>
              Fill in the form, or text a photo of your confirmation to{" "}
              <a href="sms:+15617779911">(561) 777-9911</a>. I will reply within one business day.
            </p>
            <BookingReviewForm />
          </div>

          <aside className="contact-aside">
            <h2>How it works</h2>
            <ol className="br-steps">
              {STEPS.map(([t, d], i) => (
                <li key={t}>
                  <span className="br-step-n" aria-hidden="true">{i + 1}</span>
                  <span>
                    <b>{t}</b>
                    <span className="br-step-d">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <h2 className="br-h2">Prefer to send it directly?</h2>
            <ul className="contact-list">
              <li>
                <span className="contact-label">Text</span>
                <a href="sms:+15617779911">(561) 777-9911</a>
              </li>
              <li>
                <span className="contact-label">Email</span>
                <a href="mailto:brentb@cruisestoursandtravel.com?subject=Booking%20review&body=Hello%20Brent%2C%0A%0AMy%20booking%20confirmation%20is%20attached%20for%20a%20free%20onboard%20credit%20review.%0A%0AThank%20you!">
                  brentb@cruisestoursandtravel.com
                </a>
              </li>
            </ul>
            <p className="br-fine">
              Onboard credit is up to $100 on most sailings. It applies to cruises booked directly with the cruise
              line. GovX and Casino rates, and bookings made through other travel agents, do not qualify. Offers
              vary by sailing and change without notice. Independent travel advisor, not affiliated with or endorsed
              by Margaritaville at Sea.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
