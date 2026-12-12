// A limited-time offer line shown at the top of a guide (screen only, it does not
// print). The line shows itself until the end of `ends` (Eastern time) and then
// disappears on its own, so nothing has to be removed afterwards; delete the entry
// when you tidy up.
//
// Keys, most specific first (the first one that is still running wins):
//   "<itinerary id>|<YYYY-MM-DD>"  one sailing
//   "<itinerary id>|*"             every date of one itinerary
//   "<Ship>|*"                     every sailing of one ship (Paradise, Islander, Beachcomber)
//   "*"                            every guide
// Each entry: { ends: "YYYY-MM-DD", text: "...", href: "/deals/.../", cta: "..." }
// Only put an offer here that is true for every sailing the key covers.
export const GUIDE_OFFERS = {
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
export function guideOffer(sailingId, depISO, ship = "", now = Date.now(), offers = GUIDE_OFFERS) {
  const keys = [sailingId + "|" + depISO, sailingId + "|*"];
  if (ship) keys.push(ship + "|*");
  keys.push("*");
  for (const k of keys) {
    const o = offers[k];
    if (!o) continue;
    // -04:00 is Eastern daylight time; use -05:00 once the offer date is in winter time.
    const end = new Date(`${o.ends}T23:59:59-05:00`).getTime();
    if (Number.isNaN(end) || now > end) continue;
    return { ...o, endsLabel: label(o.ends) };
  }
  return null;
}
