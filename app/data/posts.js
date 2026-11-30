// The MVAS Insider: blog posts.
//
// Every fact here comes from the cruise line's own published information
// (checked 2026-10-07) or from the itinerary data behind this site. Keep it that
// way: no invented prices, dates, reviews, or "I sailed this" stories. If a
// detail is not published, say so.
//
// HOW TO ADD A POST: copy an object, give it a unique `slug`, set `date`
// (YYYY-MM-DD) and `updated` if you revise it, pick a `category`, and write
// `body` as a list of blocks:
//   { t: "p", x: "Text. Supports **bold** and [links](/path)." }
//   { t: "h2", x: "Heading" }
//   { t: "ul", items: ["Item with **bold**", ...] }
//   { t: "callout", h: "Heading", x: "Text" }
//   { t: "ports", keys: ["Cozumel", ...] }   cards from app/data/guideContent.js
//                                            PORTS, each with a tagged
//                                            Book excursions link
//   { t: "cta" }                             the planner and quote buttons
// No em dashes or en dashes anywhere.

export const BLOG_NAME = "The MVAS Insider";
export const BLOG_TAGLINE =
  "Ships, ports, and planning tips for Margaritaville at Sea cruisers.";

export const posts = [
  {
    slug: "how-much-does-a-margaritaville-at-sea-cruise-cost",
    title: "How much does a Margaritaville at Sea cruise cost? What we have tracked since August",
    short: "How much a cruise costs",
    category: "Pricing",
    date: "2026-11-27",
    image: "/deals/paradise.jpg",
    imageAlt: "Margaritaville at Sea Paradise",
    imagePosition: "center 62%",
    excerpt:
      "Fares run from $141 a person for a four-night Bahamas cruise to several thousand dollars for a long-sailing suite. Here is what each ship and cabin actually costs, from fares checked every day since August 11.",
    body: [
      {
        t: "p",
        x: "The honest answer is that it depends on the ship, the length of the cruise, the cabin and the date. The useful answer is the real numbers, so here they are. Since August 11, 2026, this site has checked 297 Margaritaville at Sea fares on 90 sailings every day, and the figures below come from the check on November 27, 2026.",
      },
      {
        t: "callout",
        h: "How to read these prices",
        x: "Every price is per person, based on two guests sharing a cabin, with taxes and fees included. Gratuities are not included. The sailings tracked depart between November 30, 2026 and April 30, 2027. Fares change every day, so the live numbers are on the [price trends page](/trends/).",
      },
      { t: "h2", x: "The cheapest sailings right now" },
      {
        t: "p",
        x: "The lowest fares are on short Bahamas and Mexico cruises that leave soon. On November 27 the lowest interior fares per night were:",
      },
      {
        t: "ul",
        items: [
          "**Paradise, 4-Night Bahamas Duo, December 7:** $144 a person for an interior cabin, which is $36 a night. The November 30 sailing was $141, or about $35 a night, and it leaves from the Port of Palm Beach.",
          "**Islander, 5-Night Mexico Duo, November 30:** $179 a person, about $36 a night, leaving from Port Tampa Bay.",
          "**Beachcomber, 5-Night Bahamas and Eastern Caribbean, March 6:** $299 a person, about $60 a night, leaving from PortMiami.",
        ],
      },
      { t: "h2", x: "What a typical cabin costs on each ship" },
      {
        t: "p",
        x: "The middle fare is more useful than the cheapest one. These are the median fares across the sailings tracked on November 27, per person. Half of the sailings cost less and half cost more.",
      },
      {
        t: "ul",
        items: [
          "**Paradise (Port of Palm Beach, 44 sailings tracked):** interior $199, ocean view $234, suite $999. No Paradise balcony fares were in the tracked set.",
          "**Islander (Port Tampa Bay, 29 sailings tracked):** interior $399, ocean view $469, balcony $549, suite $1,149.",
          "**Beachcomber (PortMiami, 17 sailings tracked):** interior $499, ocean view $599, balcony $1,199, suite $1,799.",
        ],
      },
      {
        t: "p",
        x: "Beachcomber's median is higher because it is the newest and largest ship in the fleet and more of its tracked sailings are 7 and 8 nights long. For help picking a ship, read [which ship is right for you](/blog/which-margaritaville-at-sea-ship-is-right-for-you/).",
      },
      { t: "h2", x: "Why the range is so wide" },
      {
        t: "ul",
        items: [
          "**Length.** A 3 or 4-night cruise costs a fraction of an 8-night one. The Beachcomber 8-Night ABC Islands sailing on April 16 was $849 for an interior and $3,499 for a balcony.",
          "**Cabin.** On Beachcomber, the median balcony ($1,199) is more than double the median interior ($499).",
          "**The date.** The same itinerary can differ by hundreds of dollars between two weekends. The Paradise 4-Night Bahamas Duo interior was $144 on December 7 and $499 on December 28.",
          "**Timing.** Fares move up and down. Read [do Margaritaville at Sea fares go down?](/blog/do-margaritaville-at-sea-fares-go-down/) for what the daily checks show.",
        ],
      },
      { t: "h2", x: "What is not in the number" },
      {
        t: "p",
        x: "Gratuities are additional on a standard fare. The cruise line has published a rate of $22 per person, per night in a stateroom, so confirm the current figure for your sailing. As an example, two guests in an interior cabin on the 4-Night Bahamas Duo on December 7 pay $144 each, which is $288, plus about $176 in gratuities at $22 a person for four nights. That is roughly $464 before flights, parking, drinks, excursions and anything else you add.",
      },
      {
        t: "p",
        x: "The full list of what a fare covers, and what costs extra, is in [what is included in a Margaritaville at Sea fare](/blog/whats-included-in-a-margaritaville-at-sea-fare/).",
      },
      { t: "h2", x: "How to pay less" },
      {
        t: "ul",
        items: [
          "**Pick the cheapest day, not the cheapest week.** Two sailings of the same cruise a week apart can be priced very differently. The [sailings page](/sailings/) shows every date.",
          "**Watch the price.** On any sailing page, tap Watch this price and you get an email when the fare drops by $50 or more.",
          "**Sail with a group.** Groups can lower the price for everyone. See [how group rates work](/blog/how-group-rates-work-on-margaritaville-at-sea/).",
          "**Ask for a quote.** Some promotions include gratuities or an onboard credit, and I can tell you what applies to your dates.",
        ],
      },
      {
        t: "callout",
        h: "Want the price for your exact dates?",
        x: "Tell me the sailing, the cabin and how many guests, and I will send you the best available fare. There is no fee for the quote.",
      },
      { t: "cta" },
    ],
  },
  {
    slug: "do-margaritaville-at-sea-fares-go-down",
    title: "Do Margaritaville at Sea fares go down? What 2,350 price changes show",
    short: "Do fares go down?",
    category: "Pricing",
    date: "2026-11-27",
    image: "/deals/islander-1200.jpg",
    imageAlt: "Margaritaville at Sea Islander at sea",
    excerpt:
      "Yes, and they also go up. Here is what 2,350 real price changes on Margaritaville at Sea cruises tell us, including how big a typical drop is and which cabins fell the most.",
    body: [
      {
        t: "p",
        x: "Margaritaville at Sea fares do go down, but they go up almost as often. Since August 11, 2026, this site has checked the same fares every day and logged every change. Here is what the log shows through November 27, 2026.",
      },
      {
        t: "callout",
        h: "What was tracked",
        x: "297 fares on 90 sailings departing between November 30, 2026 and April 30, 2027, on all three ships. Fares are per person with two guests in a cabin, taxes and fees included, gratuities not included. This is a record of what happened, not a forecast. See the live log on the [price trends page](/trends/).",
      },
      { t: "h2", x: "The totals" },
      {
        t: "ul",
        items: [
          "**2,350 price changes** between August 11 and November 27.",
          "**1,109 drops** and **1,241 increases.** Fares went up slightly more often than they went down.",
          "**A typical drop** was $50, or about 7 percent. Two out of three drops were $50 or less.",
          "**A typical increase** was $30, or about 6 percent.",
          "**301 drops were $100 or more.** The large drops are rare, but they happen.",
        ],
      },
      { t: "h2", x: "Which cabins moved most" },
      {
        t: "ul",
        items: [
          "**Interior:** 313 drops and 415 increases.",
          "**Ocean view:** 338 drops and 402 increases.",
          "**Balcony:** 191 drops and 219 increases.",
          "**Suite:** 267 drops and 205 increases. Suites are the one cabin type that dropped more often than it rose.",
        ],
      },
      { t: "h2", x: "Which ship moved most" },
      {
        t: "ul",
        items: [
          "**Islander:** 578 drops and 565 increases, nearly even.",
          "**Paradise:** 351 drops and 424 increases.",
          "**Beachcomber:** 180 drops and 252 increases. Fares on the newest ship rose more often than they fell.",
        ],
      },
      { t: "h2", x: "Some real examples" },
      {
        t: "ul",
        items: [
          "**A big drop:** the Beachcomber 7-Night Eastern Caribbean suite on January 16 fell from $4,199 to $2,879 on November 27, a drop of $1,320.",
          "**Another:** the Islander 8-Night Mardi Gras Overnight and Mexico interior on February 7 fell from $1,399 to $999, a drop of $400.",
          "**A jump the other way:** the Islander 5-Night Mexico Duo suite on November 30 went from $599 to $1,799 on November 27, three days before the sailing, after weeks of falling prices.",
        ],
      },
      { t: "h2", x: "What this means for you" },
      {
        t: "ul",
        items: [
          "**Do not wait for a drop that may not come.** A fare is about as likely to rise as to fall, and a sailing can sell out.",
          "**A small change is not a signal.** A typical move is $30 to $50. Plan around a price you are happy with, not a price you hope to see.",
          "**Watch a specific sailing.** Pick your sailing and cabin on the [sailings page](/sailings/), tap Watch this price, and I will email you when it drops by $50 or more.",
          "**Ask before you book.** What happens if a fare drops after you have booked is a question for your advisor and the cruise line's current rules, so ask first.",
        ],
      },
      {
        t: "p",
        x: "Want these drops in your inbox? The price-drop email below sends the biggest changes weekly or daily, whichever you choose. To see what a cruise costs today, read [how much a Margaritaville at Sea cruise costs](/blog/how-much-does-a-margaritaville-at-sea-cruise-cost/).",
      },
      {
        t: "callout",
        h: "Looking at a specific sailing?",
        x: "Send me the ship, the date and the cabin. I will tell you where the fare has been and what I would do.",
      },
      { t: "cta" },
    ],
  },
  {
    slug: "margaritaville-at-sea-beachcomber-from-miami-itineraries-ports-fares",
    title: "Margaritaville at Sea Beachcomber from Miami: every itinerary, port and starting fare",
    short: "Beachcomber from Miami",
    category: "Ships",
    date: "2026-11-27",
    image: "/deals/beachcomber-1200.jpg",
    imageAlt: "Margaritaville at Sea Beachcomber",
    excerpt:
      "Beachcomber is the newest and biggest ship in the fleet, and she sails round-trip from PortMiami starting January 9, 2027. Here is every Miami itinerary, the ports on each, and the fares checked on November 27.",
    body: [
      {
        t: "p",
        x: "Beachcomber is Margaritaville at Sea's newest and largest ship, at more than 102,000 gross tons, with 10 stateroom types from cozy interiors to corner suites. Zac Brown christens her in Miami on January 9, 2027, and she sails round-trip from PortMiami. Here is every Miami cruise listed on the cruise line's reservations site, with starting fares from the daily check on November 27, 2026.",
      },
      {
        t: "callout",
        h: "How to read this",
        x: "Itineraries and dates are from the cruise line's reservations site (last pulled October 13, 2026), so confirm your date before you book. Fares are per person, two guests to a cabin, taxes and fees included, gratuities not included. Fares are tracked for sailings through April 30, 2027.",
      },
      { t: "h2", x: "4 and 5-night getaways" },
      {
        t: "ul",
        items: [
          "**Dominican Republic Express, February 5:** Puerto Plata. Interior from $299.",
          "**Key West and Bahamas, February 9:** Key West and Bimini. Interior from $379.",
          "**Bahamas Duo, March 11:** Nassau and Grand Bahama. Interior from $299.",
          "**Bahamas and Eastern Caribbean, March 6:** Grand Bahama and Puerto Plata. Interior from $299.",
          "**Bahamas and Eastern Caribbean, March 15:** Nassau and Puerto Plata. Interior from $399. This sails over St. Patrick's Day.",
          "**Key West and Bahamas, September 4:** Key West, Bimini and Grand Bahama.",
          "**Key West and Western Caribbean, September 13:** Key West and Grand Cayman.",
        ],
      },
      { t: "h2", x: "6-night cruises" },
      {
        t: "ul",
        items: [
          "**Key West and Western Caribbean, January 30:** Key West, Montego Bay and Grand Cayman. Interior from $399.",
          "**Bahamas and Western Caribbean, April 10:** Grand Cayman, Ocho Rios and Grand Bahama. Interior from $399, balcony from $949.",
        ],
      },
      { t: "h2", x: "7-night cruises" },
      {
        t: "ul",
        items: [
          "**Eastern Caribbean, January 9 (inaugural sailing with Zac Brown Band):** St. Thomas, San Juan and Puerto Plata. This is the first cruise of the ship.",
          "**Eastern Caribbean, January 16 to April 3 (four dates):** St. Thomas, San Juan and Puerto Plata. Interior from $449, which is about $64 a night, and balcony from $1,099.",
          "**Grand Cayman, Jamaica and Bahamas, January 23:** a three-ship meet-up with Zac Brown Band, stopping in Grand Cayman, Ocho Rios and Nassau.",
          "**Key West, Bahamas and Western Caribbean, March 27:** Key West, Grand Cayman, Montego Bay and Nassau. Interior from $599.",
          "**Eastern Caribbean with St. Maarten, April 24 to August 28 (nine dates):** St. Maarten, San Juan and Puerto Plata. Interior from $499 on April 24.",
          "**Dominican Republic and Western Caribbean, May 1 to August 21:** Puerto Plata, Ocho Rios and Grand Cayman.",
          "**Key West, Bahamas and Western Caribbean, May 15 to September 18:** Key West, Grand Cayman, Ocho Rios and Nassau.",
          "**Key West and Western Caribbean, June 26:** Key West, Grand Cayman and Ocho Rios.",
        ],
      },
      { t: "h2", x: "8 and 9-night cruises" },
      {
        t: "ul",
        items: [
          "**Southern Caribbean, February 19:** Aruba, Bonaire and Puerto Plata. Interior from $649.",
          "**ABC Islands Southern Caribbean, April 16:** Aruba, Bonaire and Curacao. Interior from $849.",
          "**Grand Cayman and Southern Caribbean, September 25 (9 nights):** Aruba, Curacao and Grand Cayman.",
        ],
      },
      { t: "h2", x: "Starting fares at a glance" },
      {
        t: "p",
        x: "Across the 17 Beachcomber sailings tracked on November 27, the median interior was $499, the median ocean view was $599, the median balcony was $1,199 and the median suite was $1,799. For the same numbers on all three ships, see [how much a Margaritaville at Sea cruise costs](/blog/how-much-does-a-margaritaville-at-sea-cruise-cost/).",
      },
      { t: "h2", x: "A few of the ports" },
      { t: "ports", keys: ["Nassau", "Grand Bahama", "Key West", "Grand Cayman"] },
      { t: "h2", x: "Getting to the ship" },
      {
        t: "p",
        x: "Beachcomber sails from Terminal C at PortMiami, 1751 N Cruise Blvd. Some sailings use Terminal E, so confirm yours in your pre-arrival email. The terminal opens at 9:30 am and you cannot enter after 2:30 pm. Plan to arrive the night before. See [getting to the ship](/blog/getting-to-the-ship-margaritaville-at-sea-homeports-arrival-times-parking/) for arrival times and parking.",
      },
      { t: "h2", x: "What is onboard" },
      {
        t: "ul",
        items: [
          "**Same Boat by Zac Brown:** nightly live music and craft cocktails, the first artist-curated live music venue at sea.",
          "**Three all-new original shows and theme nights:** Friday Night Country, Red, White and Margaritaville, and Club Fuego Night.",
          "**The World's Largest 5 o'Clock Somewhere:** an open-air bar with Boat Drinks and island-inspired bites.",
          "**New Beachcomber restaurants:** F&L Trattoria for Italian and Floridays for Florida tapas and seafood, plus JWB Prime Steakhouse.",
        ],
      },
      {
        t: "p",
        x: "You can see the whole ship on the [Beachcomber page](/ships/beachcomber/), browse every date on the [sailings page](/sailings/), or build a free six-page guide for your sailing with the [cruise planner](/plan/).",
      },
      {
        t: "callout",
        h: "Which Beachcomber cruise is right for you?",
        x: "Tell me the month, how many nights, and who is coming. I will tell you which itinerary fits and what the fare looks like today.",
      },
      { t: "cta" },
    ],
  },
  {
    slug: "what-to-pack-and-wear-on-a-margaritaville-at-sea-cruise",
    title: "What to pack and wear on a Margaritaville at Sea cruise",
    short: "What to pack and wear",
    category: "Planning",
    date: "2026-11-08",
    image: "/deals/islander-1200.jpg",
    imageAlt: "Margaritaville at Sea Islander at sea",
    excerpt:
      "The cruise line's dress code is short, the luggage rules are not. Here is what to wear at dinner, which theme nights to pack for, what you cannot bring aboard, and the baggage limits.",
    body: [
      {
        t: "p",
        x: "The cruise line's own line on clothes is that \"the only dress code is flip-flops and the only deadline is sunset.\" That is true for the daytime. A few rules do apply at dinner, and some of what you pack can be taken away at the gangway, so here is what the cruise line has published.",
      },
      { t: "h2", x: "What to wear" },
      {
        t: "ul",
        items: [
          "**Evenings are casual chic.** Some restaurants ask for collared shirts, blouses, pants, dresses, or skirts.",
          "**Tank tops and swimsuits are not allowed in dining areas.** Pack a cover-up for the walk from the pool to lunch.",
          "**Daytime is relaxed.** The cruise line does not publish a daytime dress code, and there is no published formal night.",
          "**Sunscreen.** The cruise line tells guests to bring plenty for the Caribbean sun.",
        ],
      },
      { t: "h2", x: "Theme nights are optional, and fun to plan for" },
      {
        t: "p",
        x: "The cruise line runs theme nights, and the outfits are suggestions rather than rules. On [Beachcomber](/ships/beachcomber/), the published ones are Red, White & Margaritaville (red, white and blue), Friday Night Country (denim and boots), Polynesian Night (tropical prints) and Club Fuego Night (bright colors). Theme nights vary by sailing length, so a short cruise may not have all of them. White Hot Neon Nights, on the cruise line's list of onboard experiences, asks guests to wear white.",
      },
      {
        t: "callout",
        h: "Pack light on the costumes",
        x: "One red, white and blue outfit and one pair of boots cover most of the Beachcomber theme nights. Check your own sailing's schedule for which nights it has.",
      },
      { t: "h2", x: "What you cannot bring aboard" },
      {
        t: "ul",
        items: [
          "**Outside food and drinks on boarding day and port days.** That includes alcohol, and also water, soda and juice, in carry-on or checked bags.",
          "**Alcohol bought in port.** It is collected at the gangway and stored, and you cannot drink it aboard.",
          "**Smoking and vaping outside the marked areas.** Both are only allowed in designated outdoor areas, and the cruise line says violations of the alcohol or smoking rules can bring fines of up to $500 per guest.",
          "**Anything the ship deems hazardous.** Hair dryers, flat irons, curling irons, shavers and small fans (up to 12 inches across) are allowed with proper caution, and unsafe devices are taken and returned when you leave the ship.",
        ],
      },
      { t: "h2", x: "Luggage limits" },
      {
        t: "ul",
        items: [
          "**Two standard bags per guest, each up to 50 pounds.**",
          "**Extra or overweight bags cost $55 per item**, and items over 100 pounds cost $80. The cruise line does not explain how the two tiers work together, so ask before you travel with a heavy bag.",
          "**Loose bags must go inside your two bags.** Plastic, paper and grocery bags, and open shoulder bags, do not count as luggage.",
          "**Coolers, golf clubs, bicycles, kayaks, scuba gear, musical instruments, boxes and rubber bins** are listed as non-standard luggage that incurs fees.",
          "**Luggage tags** are emailed before you sail and can be downloaded in the cruise line's Cruise Control about 7 days before departure. Tag every bag, carry-ons too.",
        ],
      },
      { t: "h2", x: "Carry these yourself" },
      {
        t: "p",
        x: "Keep medications, valuables, jewelry and your travel documents with you, not in a checked bag. The cruise line is not responsible for theft or loss. Bring a camera and chargers as well. The ship's outlets are the North American standard, 110 volts AC, so U.S. plugs work without an adapter. If you are unsure about your documents, read [do you need a passport](/blog/do-you-need-a-passport-for-a-margaritaville-at-sea-cruise/).",
      },
      {
        t: "p",
        x: "These are the cruise line's published rules as of November 8, 2026. Rules can change, so check the cruise line's FAQ and your own booking before you pack.",
      },
      { t: "cta" },
    ],
  },
  {
    slug: "getting-to-the-ship-margaritaville-at-sea-homeports-arrival-times-parking",
    title: "Getting to the ship: Margaritaville at Sea homeports, arrival times and parking",
    short: "Getting to the ship",
    category: "Planning",
    date: "2026-11-08",
    image: "/deals/paradise.jpg",
    imageAlt: "Margaritaville at Sea Paradise",
    excerpt:
      "Terminal, address, the time the doors open and close, and how parking works at Tampa, Palm Beach, Miami and Galveston. Miss the closing time and you miss the cruise.",
    body: [
      {
        t: "p",
        x: "Margaritaville at Sea sails from four U.S. homeports. The most important fact about all of them is the closing time: the cruise line says guests who arrive after the port closes are denied boarding and treated as a no-show, which can carry cancellation penalties. Here is each port, with the times and addresses published for it.",
      },
      { t: "h2", x: "Tampa: Port Tampa Bay, Terminal 6" },
      {
        t: "ul",
        items: [
          "**Ship:** [Islander](/ships/islander/).",
          "**Terminal:** Terminal 6, 1333 McKay Street.",
          "**Times:** the terminal opens at 9:30 am and doors close promptly at 2:30 pm.",
          "**Airport:** Tampa International is the closest.",
          "**Check-in:** the cruise line's Cruise Control shows your arrival window and lets you download boarding documents.",
        ],
      },
      { t: "h2", x: "Palm Beach: Port of Palm Beach" },
      {
        t: "ul",
        items: [
          "**Ship:** [Paradise](/ships/paradise/).",
          "**Terminal:** the main terminal, 1 East 11th Street, Riviera Beach.",
          "**Times:** the port opens at 9:30 am and doors close promptly at 3:00 pm.",
          "**Airport:** Palm Beach International is the closest.",
          "**Parking:** self-parking is available at the port. Cash is not accepted, so bring a card.",
        ],
      },
      { t: "h2", x: "Miami: PortMiami" },
      {
        t: "ul",
        items: [
          "**Ship:** [Beachcomber](/ships/beachcomber/), starting January 9, 2027.",
          "**Terminal:** Terminal C, 1751 N Cruise Blvd. Some sailings use Terminal E, so confirm in your pre-arrival email.",
          "**Times:** the terminal opens at 9:30 am and you cannot enter after 2:30 pm.",
          "**Airport:** Miami International is the closest.",
          "**Parking:** check PortMiami's parking page for current options and rates before you go.",
        ],
      },
      { t: "h2", x: "Galveston: Port of Galveston" },
      {
        t: "p",
        x: "Beachcomber moves to Galveston starting October 4, 2027. The cruise line has not yet published terminal details, hours or parking for those sailings, so this page will be updated once it does. Houston's airports are an hour or more from the port, so plan to arrive the night before. See [cruising from Galveston](/blog/cruising-from-galveston-on-margaritaville-at-sea/).",
      },
      { t: "h2", x: "Parking is not included" },
      {
        t: "p",
        x: "The cruise fare does not include parking at the departure port. It is paid directly to each port. At Tampa you can choose pre-paid self-parking, pre-paid valet or pay on arrival, and pre-paying gets you the closer spaces.",
      },
      {
        t: "callout",
        h: "My advice: come in the night before",
        x: "Embarkation is a few hours with a hard stop. A flight delay on the same morning can cost you the whole cruise, so I tell everyone flying in to arrive the night before. That is advice, not a cruise line rule.",
      },
      {
        t: "p",
        x: "Times and procedures can change, so confirm them in the cruise line's arrival guide for your port and in your pre-arrival email. Details here are as of November 8, 2026.",
      },
      { t: "cta" },
    ],
  },
  {
    slug: "zac-brown-and-beachcomber-godfather-same-boat-nassau-concert",
    title: "Zac Brown and Beachcomber: the Godfather, Same Boat, and the Nassau concert",
    short: "Zac Brown and Beachcomber",
    category: "Ships",
    date: "2026-10-28",
    image: "/deals/beachcomber-1200.jpg",
    imageAlt: "Margaritaville at Sea Beachcomber at sea",
    excerpt:
      "Zac Brown is the Godfather of Beachcomber, co-created its Same Boat music venue, and headlines a Nassau concert on January 28, 2027. Here is what is published, and which sailings include the concert.",
    body: [
      {
        t: "p",
        x: "Beachcomber is the newest and largest ship in the Margaritaville at Sea fleet, and Zac Brown is tied to it in three ways: as its Godfather, through its Same Boat music venue, and with a concert in Nassau. Here is what has been published so far, and what has not.",
      },
      {
        t: "h2",
        x: "Zac Brown is Beachcomber's Godfather",
      },
      {
        t: "p",
        x: "Margaritaville at Sea has named Zac Brown the Godfather of Beachcomber. As reported in September 2026, he will christen the ship in Miami on January 9, 2027, and perform for guests before the ship leaves on its inaugural sailing. The cruise line has not published a full schedule for christening day yet, so I will update this post when it does.",
      },
      {
        t: "h2",
        x: "Same Boat, the first artist-curated music venue at sea",
      },
      {
        t: "p",
        x: "Same Boat is a live music venue on Beachcomber that Zac Brown helped create, with live performances and craft cocktails. The cruise line calls it the first artist-curated live music venue at sea. It was also reported that Same Boat will feature a rotating roster of artists during the ship's first season. The lineup has not been published.",
      },
      {
        t: "h2",
        x: "The Nassau concert on January 28, 2027",
      },
      {
        t: "p",
        x: "On January 28, 2027, Zac Brown Band plays an exclusive concert at the Nassau Cruise Port Amphitheatre, open only to Margaritaville at Sea guests. It is the first time Beachcomber, Islander, and Paradise are together, and it is the reason for the fleet's three-ship meet-up sailings.",
      },
      {
        t: "ul",
        items: [
          "**General admission is included.** Every guest on a meet-up sailing gets a lawn ticket with no purchase or registration. Show your stateroom card at the main gate. Space is first-come, first-served.",
          "**Upgrades are optional.** The cruise line offers early lawn access, VIP standing, reserved seats, and a table reservation, plus a Bahama Bay Pool Club package where the concert plays on TVs. You add them in Cruise Control after you book.",
          "**The schedule, as published.** Ships arrive in Nassau at 7:00 am, the concert grounds open at 8:00 am, Jessica Rose opens at 10:30 am, Zac Brown Band plays at 11:45 am, and the concert ends at 1:00 pm. All aboard is 2:00 pm for Islander and 2:30 pm for Paradise and Beachcomber. The cruise line says all times are subject to change.",
          "**You can watch from the ship.** The concert is streamed live on the pool deck of each ship, included with your fare.",
        ],
      },
      {
        t: "p",
        x: "Upgrade options and the prices the cruise line published are on the [Zac Brown Nassau concert page](/zac-brown-nassau/), with the date they were checked.",
      },
      {
        t: "h2",
        x: "Which sailings include the concert",
      },
      {
        t: "ul",
        items: [
          "**Beachcomber** from Miami, 7 nights, January 23 to 30, 2027, to Grand Cayman, Jamaica, and the Bahamas.",
          "**Paradise** from the Port of Palm Beach, 4 nights, January 25 to 29, 2027, the Bahamas Duo.",
          "**Islander** from Tampa, 5 nights, January 25 to 30, 2027, the Bahamas Duo.",
        ],
      },
      {
        t: "callout",
        h: "Check the date before you book",
        x: "The Nassau concert is on those three sailings only. Other Beachcomber dates, including the January 9 inaugural sailing, are not in Nassau on January 28. If the concert is the reason you are cruising, tell me and I will confirm the sailing and cabin availability before you book.",
      },
      {
        t: "h2",
        x: "Beachcomber after Miami",
      },
      {
        t: "p",
        x: "Beachcomber's first season is out of Miami. It was reported that the ship moves to Galveston, Texas in October 2027, with trips to Mexico and the Western Caribbean. See [cruising from Galveston](/blog/cruising-from-galveston-on-margaritaville-at-sea/) for the dates we know.",
      },
      {
        t: "h2",
        x: "A few things that are unique to Beachcomber",
      },
      {
        t: "ul",
        items: [
          "**Two exclusive restaurants:** F&L Trattoria for Italian and Floridays for Florida tapas and seafood.",
          "**Three original shows and theme nights:** Friday Night Country, Red, White & Margaritaville, and Club Fuego Night.",
          "**The World's Largest 5 o'Clock Somewhere,** an open-air bar with Boat Drinks and island-inspired bites.",
          "**Ten stateroom types,** from interiors to corner suites.",
        ],
      },
      {
        t: "p",
        x: "I am an independent travel advisor and I am not affiliated with Margaritaville at Sea or Zac Brown. Everything above comes from the cruise line's own pages and published news coverage, and plans can change.",
      },
      {
        t: "cta",
      },
    ],
  },
  {
    slug: "which-margaritaville-at-sea-ship-is-right-for-you",
    title: "Paradise, Islander, or Beachcomber: which Margaritaville at Sea ship is right for you?",
    short: "Which ship is right for you?",
    category: "Ships",
    date: "2026-10-08",
    image: "/deals/beachcomber-1200.jpg",
    imageAlt: "Margaritaville at Sea Beachcomber at sea",
    excerpt:
      "Three ships, four U.S. homeports, and trips from 2 to 10 nights. Here is how Paradise, Islander, and Beachcomber differ, and how to pick the one that fits your trip.",
    body: [
      {
        t: "p",
        x: "Margaritaville at Sea sails three ships, and they are not interchangeable. Where you live, how many nights you have, and what you want to do onboard all point toward one ship more than the others. Here is the plain-English version.",
      },
      {
        t: "h2",
        x: "The quick answer",
      },
      {
        t: "ul",
        items: [
          "**Paradise** sails from the Port of Palm Beach on short getaways of 2 to 5 nights. It is the easiest first taste of Margaritaville at Sea.",
          "**Islander** sails from Port Tampa Bay on trips of 4 to 10 nights. It is the pick for Western and Southern Caribbean itineraries, with the widest choice of week-long trips.",
          "**Beachcomber** is the newest and largest ship in the fleet. It sails from PortMiami starting January 9, 2027 (4 to 9 nights) and from the Port of Galveston starting October 4, 2027 (4 and 7 nights).",
        ],
      },
      {
        t: "h2",
        x: "Paradise: the easy escape",
      },
      {
        t: "p",
        x: "Paradise carries about 1,316 guests, which makes it the most intimate ship in the fleet. Its short trips from Palm Beach head to the Bahamas, Key West, and beyond. Onboard you will find the market-style High Tide Market food hall with five included stations, Fins Dining, and Cheeseburger in Paradise. Far Side Sushi is a specialty option, and the adults-only pool and 12 Volt Bar sit at the back of the ship with the best views and breezes.",
      },
      {
        t: "p",
        x: "Choose Paradise if you want a long weekend, you are testing the Margaritaville at Sea vibe, or you live near South Florida and want to skip the airport.",
      },
      {
        t: "h2",
        x: "Islander: the full week",
      },
      {
        t: "p",
        x: "Islander is built for longer sailings. Its showpieces are a 14-story tropical atrium with the Flip Flop Atrium Bar in the middle and the first three-story poolside LandShark Bar, with a lookout tower and a big outdoor screen. It has five included restaurants, including Fins Dining, the Port of Indecision Buffet, and Mexican Cutie Cantina, plus a dozen-plus bars, a casino, kids' clubs, and an adults-only Tiki Bar with wake views.",
      },
      {
        t: "p",
        x: "Choose Islander if you want 7 nights or more, you are bringing kids or a multigenerational group, or you want a ship with plenty to do on sea days.",
      },
      {
        t: "h2",
        x: "Beachcomber: the newest ship",
      },
      {
        t: "p",
        x: "Beachcomber is the largest ship in the fleet, at more than 102,000 gross tons, with 10 stateroom types from cozy interiors to corner suites. Its headline venue is Zac Brown's Same Boat, billed by the cruise line as the first artist-curated live music venue at sea. It also debuts three original shows and theme nights (Friday Night Country, Red, White & Margaritaville, and Club Fuego Night) and the World's Largest 5 o'Clock Somewhere bar. Two specialty restaurants, F&L Trattoria and Floridays, are exclusive to Beachcomber.",
      },
      {
        t: "p",
        x: "Choose Beachcomber if you want the newest ship, you love live music, or you are sailing from Miami or Galveston. Galveston is a first for Margaritaville at Sea, so Texas and Gulf Coast cruisers can sail without flying. See [cruises from Galveston](/galveston-cruises/) for every date we have.",
      },
      {
        t: "h2",
        x: "One cost difference to know about",
      },
      {
        t: "p",
        x: "The cruise line publishes a fuel supplement that differs by ship. As of June 1, 2024, it was $0 per person, per night on Islander and $15 per person, per night on Paradise. Supplements can change, so ask for the current figure for your sailing before you book.",
      },
      {
        t: "callout",
        h: "Not sure which one?",
        x: "Tell me where you would like to sail from and how many nights you have, and I will point you to the sailing that fits. Or build a free guide for any sailing and compare them side by side.",
      },
      { t: "cta" },
    ],
  },
  {
    slug: "whats-included-in-a-margaritaville-at-sea-fare",
    title: "What is included in a Margaritaville at Sea fare, and what costs extra",
    short: "What your fare covers",
    category: "Planning",
    date: "2026-10-08",
    image: "/deals/islander-1200.jpg",
    imageAlt: "Margaritaville at Sea Islander",
    excerpt:
      "Your stateroom, most dining, shows, and pools are in the fare. Drinks, specialty dining, Wi-Fi, and excursions are extra. Here is the full picture, so nothing surprises you.",
    body: [
      {
        t: "p",
        x: "A cruise fare covers a lot, but not everything. Knowing the line between included and extra is the single best way to budget a trip honestly. This is how it works on Margaritaville at Sea, based on the cruise line's published information.",
      },
      {
        t: "h2",
        x: "What your fare includes",
      },
      {
        t: "ul",
        items: [
          "**Your stateroom** for the length of the sailing.",
          "**Included dining.** Every ship has a main dining room (Fins), casual spots such as Cheeseburger in Paradise and Mexican Cutie Cantina, and a market-style food hall or buffet, depending on the ship.",
          "**Entertainment.** Production shows, live music, and theme nights around the ship.",
          "**The pools and pool-deck fun.**",
          "**Kids' clubs**, though some activities may carry a fee.",
        ],
      },
      {
        t: "h2",
        x: "What costs extra",
      },
      {
        t: "ul",
        items: [
          "**Bar drinks and soft drinks**, unless you add a beverage package.",
          "**Specialty dining**, such as JWB Prime Steakhouse and Far Side Sushi, plus in-room dining.",
          "**Wi-Fi**, with plans from light social use to business-grade.",
          "**Shore excursions**, spa treatments, casino play, and photos.",
          "**Parking at the port**, paid directly to the port.",
          "**Gratuities and service charges**, on a standard fare. Many promotions, including some of the deals listed on this site, include gratuities, so read what your specific fare says.",
        ],
      },
      {
        t: "h2",
        x: "Packages worth knowing about",
      },
      {
        t: "ul",
        items: [
          "**Drinks:** the Ultimate Beverage Chill package, or an Unlimited Soda Package.",
          "**Dining:** prime and specialty dining packages, or single JWB Prime dinners.",
          "**Wi-Fi:** the Coconut Telegraph plans.",
          "**Priority boarding:** Express Pass and Signature Packages get the earliest arrival windows.",
          "**Cabanas, spa, and photos:** private cabana rentals, spa packages, and photo sessions.",
        ],
      },
      {
        t: "p",
        x: "The cruise line notes that buying packages before you sail is usually less expensive than buying them onboard, so decide what you will actually use and add it ahead of time.",
      },
      {
        t: "h2",
        x: "Taxes, fees, and the fuel supplement",
      },
      {
        t: "p",
        x: "Always compare fares on the same footing. Some fares quote the cabin price before taxes and fees, and some, like many group rates, include them. Ask for the total for your party. A fuel supplement can also apply by ship: as of June 1, 2024 it was $0 per person, per night on Islander and $15 on Paradise. Confirm the current amount for your sailing.",
      },
      {
        t: "callout",
        h: "Ask for the total, not the headline",
        x: "When I send a quote, I list what is and is not included, so you can compare it fairly against any other price you have seen.",
      },
      { t: "cta" },
    ],
  },
  {
    slug: "cruising-from-galveston-on-margaritaville-at-sea",
    title: "Cruising from Galveston on Margaritaville at Sea: everything we know so far",
    short: "Cruising from Galveston",
    category: "Homeports",
    date: "2026-10-08",
    image: "/deals/beachcomber-1200.jpg",
    imageAlt: "Margaritaville at Sea Beachcomber",
    excerpt:
      "Beachcomber begins sailing round-trip from the Port of Galveston on October 4, 2027. Here are the itineraries, the ports, and what is still unannounced.",
    body: [
      {
        t: "p",
        x: "For the first time, Margaritaville at Sea is sailing from Texas. Starting October 4, 2027, Beachcomber will sail round-trip from the Port of Galveston, which puts Mexico, Belize, and the Western Caribbean within driving distance for much of the Gulf Coast.",
      },
      {
        t: "h2",
        x: "What is scheduled",
      },
      {
        t: "ul",
        items: [
          "**Ship:** Margaritaville at Sea Beachcomber, the newest and largest in the fleet.",
          "**First sailing:** October 4, 2027, a 4-night Cozumel Express.",
          "**Lengths:** 4 and 7 nights.",
          "**Ports of call:** Cozumel, Belize, Progreso, Roatan, Grand Cayman, Montego Bay, Key West, Nassau, Grand Bahama, Bimini, and Veracruz.",
          "**Scale:** 13 itinerary variants and 56 departures through October 2028 at the time of writing.",
        ],
      },
      {
        t: "h2",
        x: "The kinds of trips on offer",
      },
      {
        t: "ul",
        items: [
          "**Belize and Mexico:** Cozumel, Belize, and Progreso in different orders, for reefs, Maya ruins, and Chichen Itza.",
          "**Jamaica and Western Caribbean:** Cozumel, Grand Cayman, and Montego Bay.",
          "**Mexico and Western Caribbean:** Cozumel with Roatan and Belize.",
          "**Key West and Bahamas:** Key West with Nassau and Grand Bahama or Bimini.",
          "**Mexico Trio:** Cozumel, Progreso, and historic Veracruz.",
        ],
      },
      {
        t: "p",
        x: "Dates and itineraries are set by the cruise line and can change, so check the [full list of Galveston sailings](/galveston-cruises/) for the current picture.",
      },
      {
        t: "h2",
        x: "What has not been published yet",
      },
      {
        t: "p",
        x: "The cruise line has not yet published terminal details or parking information for Galveston, so I am not going to guess. Those come with your booking once they are announced. I will update this post when they are.",
      },
      {
        t: "h2",
        x: "Getting there",
      },
      {
        t: "p",
        x: "If you are flying in, plan to arrive the night before. Houston's airports are an hour or more from the Port of Galveston, and embarkation day is not the day to cut it close. If you are driving, a night in Galveston or nearby takes the pressure off the morning.",
      },
      {
        t: "callout",
        h: "Want first pick of cabins?",
        x: "New homeport sailings tend to be popular early. Send me your dates and party size and I will check availability and send a quote with no booking fees.",
      },
      { t: "cta" },
    ],
  },
  {
    slug: "do-you-need-a-passport-for-a-margaritaville-at-sea-cruise",
    title: "Do you need a passport for a Margaritaville at Sea cruise?",
    short: "Do you need a passport?",
    category: "Planning",
    date: "2026-10-08",
    image: "/signpost.jpg",
    imageAlt: "Key West mile-marker signpost pointing to island destinations",
    imagePosition: "center 40%",
    excerpt:
      "The cruise line strongly recommends one for every sailing. Here is why, what to check before you book, and what to bring to the terminal.",
    body: [
      {
        t: "p",
        x: "Short answer: bring one. Margaritaville at Sea strongly recommends a passport for every guest, and it is the simplest way to avoid trouble if your plans change mid-trip.",
      },
      {
        t: "h2",
        x: "Why a passport is the safe choice",
      },
      {
        t: "p",
        x: "Many itineraries visit foreign ports, such as Mexico, Belize, the Bahamas, Jamaica, and the Dominican Republic. Even sailings that include a U.S. port, such as Key West or San Juan, Puerto Rico, often call on foreign ports too. And if you ever have to leave the ship early or fly home from a foreign port, a passport makes that far easier.",
      },
      {
        t: "h2",
        x: "Check these before you book",
      },
      {
        t: "ul",
        items: [
          "**Validity.** The cruise line advises a passport valid for 6 months after your cruise ends. If yours is close to expiring, renew early.",
          "**The name must match.** The name on your reservation has to match your travel document exactly.",
          "**Everyone needs documents.** That includes children and infants.",
          "**Allow time.** Passport processing times change. Do not leave a renewal to the last month.",
        ],
      },
      {
        t: "h2",
        x: "What to bring to the terminal",
      },
      {
        t: "ul",
        items: [
          "**Original travel documents** for everyone. Photocopies and phone photos do not work.",
          "**Your boarding pass**, printed or digital. One per stateroom.",
          "**A credit card** for your onboard account.",
          "**Luggage tags** on every bag.",
        ],
      },
      {
        t: "p",
        x: "Entry rules are set by governments and the cruise line, and they can change. I will confirm the documents for your exact itinerary before you pay, and the cruise line's own pre-cruise instructions are the final word.",
      },
      {
        t: "callout",
        h: "A free cruise guide has your checklist",
        x: "Every personal guide I build includes a passport check and a dated countdown to sailing day, based on your actual sailing.",
      },
      { t: "cta" },
    ],
  },
  {
    slug: "western-caribbean-ports-on-margaritaville-at-sea",
    title: "Your Western Caribbean ports, explained: what to do in Cozumel, Belize, Roatan, and more",
    short: "Western Caribbean ports, explained",
    category: "Ports",
    date: "2026-10-08",
    image: "/deals/islander-1200.jpg",
    imageAlt: "Margaritaville at Sea Islander",
    excerpt:
      "A first-timer's cheat sheet to the Western Caribbean ports Margaritaville at Sea visits, with what to do ashore and a link to book excursions for each.",
    body: [
      {
        t: "p",
        x: "Western Caribbean itineraries are the heart of Margaritaville at Sea's Tampa and Galveston sailings. Each port has a different personality, so here is a quick read on six of them, with ideas for your day ashore.",
      },
      {
        t: "ports",
        keys: ["Cozumel", "Belize", "Roatan", "Progreso", "Grand Cayman", "Montego Bay"],
      },
      {
        t: "h2",
        x: "How to plan a port day",
      },
      {
        t: "ul",
        items: [
          "**Pick one headline activity per port.** A relaxed beach day and a full-day tour are very different, so decide which kind of day you want.",
          "**Book the big ones early.** Cave tubing in Belize, Chichen Itza from Progreso, and Stingray City at Grand Cayman fill up.",
          "**Watch the all-aboard time.** Be back on the ship with room to spare. It sails on schedule.",
          "**Know your tender ports.** At a tender port, small boats carry you ashore, which adds time on both ends.",
          "**Pack for the water.** Reef-safe sunscreen and water shoes are worth bringing for the snorkel ports.",
        ],
      },
      {
        t: "p",
        x: "Want the exact ports, in order, for the sailing you are considering? Build a [free personal cruise guide](/plan/) and it will list each port for your dates, with what to do ashore.",
      },
      { t: "cta" },
    ],
  },
  {
    slug: "how-group-rates-work-on-margaritaville-at-sea",
    title: "How group rates work on Margaritaville at Sea, and when it pays to book a group",
    short: "How group rates work",
    category: "Groups",
    date: "2026-10-08",
    image: "/deals/paradise.jpg",
    imageAlt: "Margaritaville at Sea Paradise",
    imagePosition: "center 62%",
    excerpt:
      "Reunions, birthdays, weddings, and clubs can sail together for less. Here is how a group block works, what the perks are, and how deposits are handled.",
    body: [
      {
        t: "p",
        x: "If you are planning a trip with family or friends, a group booking can lower the price for everyone and make the planning far easier. Here is how it works on Margaritaville at Sea.",
      },
      {
        t: "h2",
        x: "What counts as a group",
      },
      {
        t: "p",
        x: "Groups typically start around 6 cabins, which is 12 guests. Everyone books under one group, so the cruise line prices the block together and your guests sail on the same itinerary.",
      },
      {
        t: "h2",
        x: "What you get",
      },
      {
        t: "ul",
        items: [
          "**Reduced group pricing.** Book enough cabins together and everyone can sail for less than booking on their own.",
          "**Onboard perks and amenities.** Group amenity points can go toward onboard credit, a cocktail party, or other extras for your group.",
          "**Flexible deposits.** Hold a block of cabins with a group deposit, and let guests pay their own way before the final due date.",
        ],
      },
      {
        t: "h2",
        x: "Who books this way",
      },
      {
        t: "ul",
        items: [
          "Family reunions",
          "Birthdays and milestones",
          "Weddings and honeymoons",
          "Bachelor and bachelorette trips",
          "Corporate and team incentives",
          "Clubs and friend groups",
        ],
      },
      {
        t: "h2",
        x: "How it works in practice",
      },
      {
        t: "ul",
        items: [
          "**You tell me the sailing and a rough headcount.**",
          "**I hold the block** and set up the group with the cruise line.",
          "**Guests book and pay their own way** against the held block, so you are not collecting money from friends.",
          "**I handle the details** up to sailing day.",
        ],
      },
      {
        t: "p",
        x: "Group rates and perks vary by sailing and change over time. See the [group rates page](/group-rates/) for the details, or look at the [current group cruises](/deals/) already open for booking.",
      },
      {
        t: "callout",
        h: "Thinking about a group?",
        x: "Tell me the occasion, rough headcount, and a few dates that could work. I will tell you honestly which sailings make sense.",
      },
      { t: "cta" },
    ],
  },
];

export function getPost(slug) {
  return posts.find((p) => p.slug === slug);
}

export function sortedPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

// Plain-text word count of a post, for the reading time.
export function wordCount(post) {
  const words = [];
  post.body.forEach((b) => {
    if (b.x) words.push(b.x);
    if (b.h) words.push(b.h);
    if (b.items) words.push(...b.items);
  });
  return words.join(" ").replace(/[*\[\]()]/g, " ").split(/\s+/).filter(Boolean).length;
}

export function readMinutes(post) {
  // Port cards are short; count each as about 60 words.
  const extra = post.body
    .filter((b) => b.t === "ports")
    .reduce((n, b) => n + b.keys.length * 60, 0);
  return Math.max(2, Math.round((wordCount(post) + extra) / 210));
}
