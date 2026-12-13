import { destinations } from "./data/destinations";
import { featuredDeals } from "./data/featuredDeals";
import { posts } from "./data/posts";
import { todayISO } from "./lib/guide.js";
import { SHIP_ORDER, liveItineraries, sailingPath, shipSlug } from "./lib/sailingPages.js";

const BASE = "https://mvascruisedeals.com";

export default function sitemap() {
  const staticPaths = [
    { path: "/", priority: 1 },
    { path: "/deals/", priority: 0.9 },
    { path: "/sailings/", priority: 0.9 },
    { path: "/group-rates/", priority: 0.8 },
    { path: "/cruises/", priority: 0.7 },
    { path: "/palm-beach-cruises/", priority: 0.7 },
    { path: "/tampa-cruises/", priority: 0.7 },
    { path: "/miami-cruises/", priority: 0.7 },
    { path: "/galveston-cruises/", priority: 0.7 },
    { path: "/faq/", priority: 0.6 },
    { path: "/about/", priority: 0.5 },
    { path: "/contact/", priority: 0.6 },
    { path: "/plan/", priority: 0.8 },
    { path: "/booking-review/", priority: 0.7 },
    { path: "/blog/", priority: 0.7 },
    { path: "/trends/", priority: 0.8 },
    { path: "/this-week/", priority: 0.8 },
    { path: "/ships/", priority: 0.7 },
    { path: "/zac-brown-nassau/", priority: 0.7 },
    { path: "/jamaica-excursions/", priority: 0.7 },
    { path: "/privacy/", priority: 0.3 },
    { path: "/cookies/", priority: 0.3 },
  ];

  const dest = destinations.map((d) => ({
    path: `/cruises/${d.slug}/`,
    priority: 0.6,
  }));

  const dealPages = featuredDeals
    .filter((d) => d.landing)
    .map((d) => ({ path: `/deals/${d.landing.slug}/`, priority: 0.8 }));

  const shipPages = SHIP_ORDER.map((s) => ({ path: `/ships/${shipSlug(s)}/`, priority: 0.7 }));
  const sailingPages = liveItineraries(todayISO()).map((it) => ({ path: sailingPath(it), priority: 0.6 }));

  const blogPosts = posts.map((p) => ({ path: `/blog/${p.slug}/`, priority: 0.6 }));

  return [...staticPaths, ...dealPages, ...dest, ...shipPages, ...sailingPages, ...blogPosts].map(({ path, priority }) => ({
    url: `${BASE}${path}`,
    changeFrequency: "weekly",
    priority,
  }));
}
