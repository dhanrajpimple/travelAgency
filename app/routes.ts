import { type RouteConfig, index, route } from "@react-router/dev/routes";

import { gulfood, pages } from "./data/tradeFair2027";
import { cityPages } from "./data/holidayGuides";
import { tripPages } from "./data/tripPages";

export default [
  ...pages.map(({ path }) => route(path.slice(1), "routes/exhibition-2027.tsx", { id: "exhibition2027/" + path.slice(1) })),
  ...cityPages.map(({ id, path }) => route(path.slice(1), "routes/travel-agency.tsx", { id: "travelAgency/" + id })),
  ...tripPages.map(({ path }) => route(path.slice(1), "routes/trip-page.tsx", { id: "tripPage" + path })),
  index("routes/home.tsx"),
  route("contact", "routes/contact.tsx"),
  route("terms", "routes/terms.tsx"),
  route("hotels", "routes/hotels.tsx"),
  route("visa", "routes/visa.tsx"),
  route("cphi-tour-packages", "routes/cphi-tour-packages.tsx"),
  route("cphi-2026", "routes/cphi-2026.tsx"),
  route("cphi-2027", "routes/cphi-2027.tsx"),
  route("cphi-milan-tour-packages", "routes/cphi-milan-tour-packages.tsx"),
  route("cphi-frankfurt-tour-packages", "routes/cphi-frankfurt-tour-packages.tsx"),
  route("cphi-package-tour-from-india", "routes/cphi-package-tour-from-india.tsx"),
  route("chinaplas-tour-packages", "routes/chinaplas-tour-packages.tsx"),
  route("chinaplas-2027", "routes/chinaplas-2027.tsx"),
  route("chinaplas-shenzhen-tour-packages", "routes/chinaplas-shenzhen-tour-packages.tsx"),
  route("guides/:slug", "routes/guides.$slug.tsx"),
  route(gulfood.path.slice(1), "routes/gulfood.tsx"),
  route("trade-fair", "routes/trade-fair.tsx"),
  route("trade-fair/cphi-china", "routes/trade-fair.cphi-china.tsx"),
  route("mice", "routes/mice.tsx"),
  route("pay-online", "routes/pay-online.tsx"),
  route("about", "routes/about.tsx"),
  route("blog", "routes/blog.tsx"),
  route("blog/:slug", "routes/blog.$slug.tsx"),
  route("sitemap", "routes/sitemap.tsx"),
  route("sitemap.xml", "routes/sitemap.xml.tsx"),
  route("robots.txt", "routes/robots.txt.tsx"),
  route("packages/:slug", "routes/packages.$slug.tsx"),
  route("packages/:slug/details", "routes/packages.$slug.details.tsx"),
] satisfies RouteConfig;
