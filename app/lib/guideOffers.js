// A limited-time offer line shown at the top of one sailing's guide (screen only,
// it does not print). Keyed by "<itinerary id>|<sailing date>". The line shows
// itself until the end of `ends` (Eastern time) and then disappears on its own,
// so nothing has to be removed afterwards; delete the entry when you tidy up.
export const GUIDE_OFFERS = {
  "beachcomber-miami-8-southern-caribbean--aru-bon-pp|2027-02-19": {
    ends: "2026-11-29",
    text: "My rate for this sailing is $2,381.70 for two on a balcony, gratuities included, with a $75 onboard credit.",
    href: "/deals/miami-southern-caribbean-feb-2027/",
    cta: "See the side-by-side",
  },
};

const label = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d, 12).toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
};

// Returns the offer for this sailing while it is still running, else null.
export function guideOffer(sailingId, depISO, now = Date.now()) {
  const o = GUIDE_OFFERS[sailingId + "|" + depISO];
  if (!o) return null;
  // -04:00 is Eastern daylight time; use -05:00 once the offer date is in winter time.
  const end = new Date(`${o.ends}T23:59:59-05:00`).getTime();
  if (Number.isNaN(end) || now > end) return null;
  return { ...o, endsLabel: label(o.ends) };
}
