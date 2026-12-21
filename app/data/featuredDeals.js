// Featured / promoted cruise deals for the Cruise Deals page.
// These are specific, dated offers with real pricing from the current flyers.
// Keep pricing accurate and current; when a sailing closes, remove its object.
// The first entry is the current "Deal of the week."
//
// Each deal with a `landing` block also gets its own page at /deals/<slug>/.
// The page is built entirely from this file plus app/data/destinations.js, so
// a price or date changed here changes the card, the page, and the share link
// together. Write landing copy only from facts you can back up.
//
//   landing.slug      URL slug, and the name of public/og/<slug>.jpg
//   landing.departs   ISO date; the page shows a "this sailing has departed"
//                     notice once it passes
//   landing.homeport  e.g. "Galveston, TX"
//   landing.ports     port labels that match destinations.js, so each port
//                     links to its destination page
//   landing.from      headline price, and landing.fromUnit what it means
//   landing.group     true when the rate comes from a group block

export const featuredDeals = [
  {
    id: "beachcomber-7night-belize-mexico-galveston-2027",
    tag: "New from Galveston",
    title: "7-Night Belize & Mexico",
    ship: "Margaritaville at Sea Beachcomber",
    when: "October 22 to 29, 2027",
    nights: "7 nights",
    itinerary: "Round-trip Galveston: Cozumel, Belize City, Progreso",
    image: "/deals/beachcomber.jpg",
    limited: "Limited cabins available at this group rate",
    cabins: [
      { type: "Interior", name: "Cozy Interior", price: "$695.98" },
      { type: "Oceanview", name: "Picturesque Oceanview", price: "$807.58" },
      { type: "Balcony", name: "Breezy Balcony", price: "$1,095.88" },
      { type: "Suite", name: "Junior Corner Suite", price: "$1,860.88" },
    ],
    priceBasis: "Per guest, double occupancy. Taxes, fees, and gratuities included.",
    onboardCredit: "$75",
    includes: ["Taxes", "Fees", "Gratuities"],
    cta: { label: "Get This Deal", href: "/contact" },
    landing: {
      slug: "galveston-belize-mexico-oct-2027",
      departs: "2027-10-22",
      homeport: "Galveston, TX",
      ports: ["Cozumel", "Belize", "Progreso"],
      from: "$695.98",
      fromUnit: "per guest, double occupancy",
      group: true,
      lede: "A week of Mexican reefs and Belize adventure on Beachcomber, sailing round-trip from the Port of Galveston at a group rate that already includes taxes, fees, and gratuities.",
      why: [
        {
          title: "Taxes, fees, and gratuities included",
          text: "The price per guest already covers the basics, so there are no add-ons to chase before you book.",
        },
        {
          title: "Sail from Texas",
          text: "Round-trip from the Port of Galveston, a brand-new Margaritaville at Sea homeport and an easy start for Texas and Gulf Coast travelers.",
        },
        {
          title: "Three very different ports",
          text: "Reef beaches in Cozumel, barrier-reef and cave-tubing adventures from Belize City, and the Yucatan gateway of Progreso.",
        },
      ],
      faqs: [
        {
          q: "Which ship is this, and where does it leave from?",
          a: "Margaritaville at Sea Beachcomber, the largest ship in the fleet, sailing round-trip from the Port of Galveston, Texas, on October 22, 2027.",
        },
      ],
    },
  },
  {
    id: "beachcomber-5night-bahamas-eastern-2027",
    tag: "New deal alert",
    // Optional seasonal promo banner. Set a string to show a green banner on the
    // card (e.g. "St. Patrick's Day Sailing"); remove or leave off to hide it.
    title: "5-Night Bahamas & Eastern Caribbean",
    ship: "Margaritaville at Sea Beachcomber",
    when: "March 15 to 20, 2027",
    nights: "5 nights",
    itinerary: "Round-trip Miami: Nassau and Puerto Plata",
    image: "/deals/beachcomber.jpg",
    cabins: [
      { type: "Interior", name: "Cozy Interior", price: "$411.22" },
      { type: "Oceanview", name: "Picturesque Oceanview", price: "$522.82" },
      {
        type: "Balcony",
        name: "Breezy Balcony",
        price: "$727.42",
        tag: "Most booked",
      },
    ],
    priceBasis: "Per guest, double occupancy. Gratuities additional.",
    onboardCredit: "$75",
    includes: ["Taxes", "Fees"],
    cta: { label: "Get This Deal", href: "/contact" },
    landing: {
      slug: "miami-bahamas-eastern-mar-2027",
      departs: "2027-03-15",
      homeport: "Miami, FL",
      ports: ["Nassau", "Puerto Plata"],
      from: "$411.22",
      fromUnit: "per guest, double occupancy",
      group: false,
      lede: "A five-night Bahamas and Eastern Caribbean getaway on Beachcomber: Nassau and Puerto Plata, round-trip from Miami, sailing right over St. Patrick's Day, with a $75 onboard credit on every fare.",
      why: [
        {
          title: "Five nights, two islands",
          text: "Enough time for Nassau's beaches and Puerto Plata's mountain views without taking a full week away.",
        },
        {
          title: "The balcony is the favorite",
          text: "The Breezy Balcony is the most-booked cabin on this sailing.",
        },
        {
          title: "Round-trip from Miami",
          text: "Sail from PortMiami aboard Beachcomber, the largest ship in the Margaritaville at Sea fleet.",
        },
      ],
      faqs: [
        {
          q: "Which ship is this, and where does it leave from?",
          a: "Margaritaville at Sea Beachcomber, the largest ship in the fleet, sailing round-trip from PortMiami on March 15, 2027.",
        },
        {
          q: "Are gratuities included in this price?",
          a: "No. Taxes and fees are included, and gratuities are additional on this sailing. The cruise line charges $22 per person, per night in a stateroom, so about $110 per person over these five nights, added to your onboard account. I confirm the current rate in your quote.",
        },
      ],
    },
  },
  {
    id: "islander-4night-cozumel-tampa-apr-2027",
    tag: "Tampa getaway",
    title: "4-Night Cozumel Express",
    ship: "Margaritaville at Sea Islander",
    when: "April 29 to May 3, 2027",
    nights: "4 nights",
    itinerary: "Round-trip Tampa: Cozumel, plus two days at sea",
    image: "/deals/islander.jpg",
    cabins: [
      { type: "Interior", name: "Cozy Interior", price: "$324.23" },
      { type: "Oceanview", name: "Picturesque Oceanview", price: "$370.73" },
      { type: "Balcony", name: "Breezy Balcony", price: "$445.13" },
      { type: "Suite", name: "Grand Terrace Suite", price: "$752.03" },
    ],
    priceBasis: "Per guest, double occupancy. Taxes and fees included, gratuities additional.",
    onboardCredit: "$75",
    blurb:
      "Four nights of tropical drinks, live music and sunshine, with a day in Cozumel and two relaxing days at sea, and a $75 onboard credit per cabin. Pick your cabin and reserve it on the group page. Nothing is paid there.",
    cta: { label: "Get This Deal", href: "/contact" },
    landing: {
      slug: "islander-cozumel-tampa-apr-2027",
      departs: "2027-04-29",
      homeport: "Tampa, FL",
      ports: ["Cozumel"],
      from: "$324.23",
      fromUnit: "per guest, double occupancy",
      group: false,
      // The deal page sends its reserve buttons to the cabin page, where the cabin is chosen.
      reserve: { label: "See cabins and reserve", href: "https://cruisegrouppage.com/biggs-apr27" },
      lede: "Four nights on Islander, round-trip from Tampa: a full day in Cozumel, two relaxing days at sea, and a $75 onboard credit per cabin.",
      why: [
        {
          title: "Four nights, one great port",
          text: "A day in Cozumel, Mexico, from 8:00 AM to 4:00 PM, with two days at sea on either side.",
        },
        {
          title: "Sail from Tampa",
          text: "Round-trip from Port Tampa Bay aboard Islander, leaving at 3:30 PM and back at 7:00 AM.",
        },
        {
          title: "Pick your own cabin",
          text: "Choose from Interior, Oceanview, Balcony or Suite and reserve it online. Nothing is paid on that page.",
        },
      ],
      faqs: [
        {
          q: "Which ship is this, and where does it leave from?",
          a: "Margaritaville at Sea Islander, sailing round-trip from Port Tampa Bay on April 29, 2027, and returning May 3.",
        },
        {
          q: "Where do I reserve a cabin?",
          a: "Use the See cabins and reserve button. It opens the cabin page, where you choose your cabin and tell us who is travelling. Nothing is paid there, and a payment link comes after your booking is confirmed.",
        },
        {
          q: "Are gratuities included in this price?",
          a: "No. Taxes and fees are included, and gratuities are additional. I confirm the current rate in your quote.",
        },
      ],
    },
  },
  {
    id: "parrot-head-day-cruise-2027",
    tag: "Group cruise",
    title: "International Parrothead Day Cruise 2027",
    ship: "Margaritaville at Sea Beachcomber",
    when: "June 26 to July 3, 2027",
    nights: "7 nights",
    itinerary: "Round-trip Miami: Key West, Grand Cayman, Ocho Rios",
    image: "/deals/beachcomber.jpg",
    logo: "/parrot-head-drifters-logo.png",
    fromPrice: "$844.40",
    fromUnit: "per person, double occupancy",
    onboardCredit: "$100",
    blurb:
      "Sail with the Parrothead Drifters on the biggest Parrothead cruise of the year aboard the brand-new Beachcomber. Live music, theme nights, and a whole ship full of fins-up fun.",
    cta: {
      label: "Visit parrotheadscruise.com",
      href: "https://www.parrotheadscruise.com",
      external: true,
    },
  },
];

export function getLandingDeal(slug) {
  return featuredDeals.find((d) => d.landing && d.landing.slug === slug);
}

// Deals that have been taken down. Their /deals/<slug>/ address keeps working and
// shows a friendly "this offer has ended" page with current options instead of a
// 404, so old shares and links do not look dead. Add an entry here when you remove
// a deal that had a landing page; the page is not indexed or listed in the sitemap.
export const retiredDeals = [
  {
    slug: "miami-southern-caribbean-feb-2027",
    title: "8-Night Southern Caribbean",
    ship: "Beachcomber",
    when: "February 19 to 27, 2027",
    homeport: "Miami, FL",
  },
  {
    slug: "tampa-central-america-oct-2028",
    title: "8-Night Grand Cayman & Central America",
    ship: "Islander",
    when: "October 7 to 15, 2028",
    homeport: "Tampa, FL",
  },
  {
    slug: "galveston-mexico-trio-jan-2028",
    title: "7-Night Mexico Trio",
    ship: "Beachcomber",
    when: "January 14 to 21, 2028",
    homeport: "Galveston, TX",
  },
];

export function getRetiredDeal(slug) {
  return retiredDeals.find((d) => d.slug === slug);
}
