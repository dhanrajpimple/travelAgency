// Run after npm run build. Exercise the same server-rendered pages crawlers receive.
import { createRequestHandler } from "react-router";
import * as build from "../build/server/index.js";
import { existsSync } from "node:fs";
import { blogRedirects, guideRedirects } from "../app/data/yearRedirects.ts";
import { domesticDestinations, internationalDestinations, nameToSlug, getPackageBySlug } from "../app/data/packages.ts";
const handle = createRequestHandler(build, "production");
const get = url => handle(new Request(url, {headers: {"user-agent": "Googlebot"}}));
const xml = await (await get("https://localhost/sitemap.xml")).text();
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
if (!urls.length) throw Error("No sitemap URLs");
const origin = new URL(urls[0]).origin;
const inbound = new Set();
const descriptions = new Map(), titles = new Set(), links = new Set(), events = new Map();
function check(condition, ...details) {
  if (!condition) {
    console.error(...details);
    process.exitCode = 1;
  }
}
check(new Set(urls).size === urls.length, "Duplicate URLs in sitemap");
check((await (await get(origin+"/robots.txt")).text()).includes("Sitemap: "+origin+"/sitemap.xml"), "Missing sitemap declaration");
const packages = ["goa", "vietnam", "bali", "singapore", "sri-lanka", "dubai", "thailand", "malaysia", "europe"];
const mpHub = "/tour-packages-from-madhya-pradesh";
const mpCities = ["/travel-agency-in-indore", "/travel-agency-for-bhopal"];
const tripPages = ["/international-tour-packages-from-indore", "/international-tour-packages-from-bhopal", "/honeymoon-packages-from-indore"];
for (const path of [mpHub, ...mpCities, ...tripPages, "/trade-fair-tours/from/indore", "/trade-fair-tours/from/bhopal"]) {
  check(urls.includes(origin+path), "Missing regional page", path);
}
for (const [from, to] of [["/cphi-milan-tour-packages", "/cphi-frankfurt-tour-packages"], ["/cphi-2026", "/cphi-2027"]]) {
  const response = await get(origin+from);
  check(response.status === 301 && response.headers.get("location") === to && urls.includes(origin+to), "CPHI redirect", from);
}
for (const place of [...packages, "kerala", "andaman"]) {
  const path = "/packages/"+place+"-tour-packages";
  check(urls.includes(origin+path), "Missing package", path);
  for (const alias of [path+"/details", "/packages/"+place]) {
    const redirect = await get(origin+alias);
    check(redirect.status === 301 && redirect.headers.get("location") === path, "Check redirect", alias);
  }
}
// Unknown pages must be real 404s, and old URLs must reach a live page in one step.
for (const path of ["/blog/not-a-post", "/guides/not-a-guide", "/packages/not-a-package", "/packages/not-a-package/details"]) {
  check((await get(origin+path)).status === 404, "Expected 404", path);
}
for (const [prefix, redirects] of [["/blog/", blogRedirects], ["/guides/", guideRedirects]]) {
  for (const [from, to] of Object.entries(redirects)) {
    const redirect = await get(origin+prefix+from);
    check(redirect.status === 301 && redirect.headers.get("location") === prefix+to, "Check redirect", prefix+from);
    check(urls.includes(origin+prefix+to) && !urls.includes(origin+prefix+from), "Redirect target not in sitemap", prefix+from);
  }
}
for (const name of [...domesticDestinations, ...internationalDestinations]) {
  const slug = nameToSlug(name);
  if (getPackageBySlug(slug)) continue;
  const url = origin+"/packages/"+slug;
  const response = await get(url);
  const html = await response.text();
  check(response.status === 200 && !urls.includes(url) && html.includes('name="robots" content="noindex, follow"'), "Template package indexing", url);
}
for (const url of urls) {
  const response = await get(url);
  check(response.status === 200, response.status, url);
  const html = await response.text();
  if (url === origin+"/") {
    check(html.includes('href="'+mpHub+'#departures"'), "Missing MP departure link");
  }
  if (tripPages.some(path => url === origin+path)) {
    for (const place of packages) check(html.includes('href="/packages/'+place+'-tour-packages"'), "Missing destination link", place, url);
  }
  if (url === origin+mpHub) {
    for (const city of mpCities) check(html.includes('href="'+city+'"'), "Missing city link", city);
    check(html.match(/<title>.*Madhya Pradesh.*<\/title>/), "Regional title", url);
  }
  const main = html.match(/<main[^>]*>(.*?)<\/main>/s)?.[1] ?? "";
  for (const place of packages) {
    const path = "/packages/"+place+"-tour-packages";
    const regionalPages = [mpHub, ...mpCities, ...(place === "goa" ? tripPages.slice(2) : tripPages)];
    if (regionalPages.includes(new URL(url).pathname)) {
      check(main.includes('href="'+path+'"'), "Missing contextual package link", place, url);
    }
    if (url === origin+path) {
      check(main.includes('id="mp-departures"') && main.includes('href="#mp-departures"'), "Missing regional departures", url);
      check(main.includes('name="departureCity"') && main.includes('name="holidayPlan"'), "Missing quote fields", url);
      for (const city of ["Ujjain", "Jabalpur", "Gwalior", "Ratlam", "Rewa", "Sagar", "Dewas"]) {
        check(main.includes('value="'+city+'"'), "Missing departure option", city, url);
      }
      check(html.includes('id="package-cost"') && html.includes('href="#package-cost"'), "Missing cost guide", url);
      check(html.includes('id="enquiry"') && html.includes('action="/contact"'), "Missing enquiry", url);
      check(html.includes('"@type":"TouristTrip"') && html.includes('"@type":"BreadcrumbList"'), "Missing trip markup", url);
      check(!html.includes("Visit top attractions and landmarks"), "Placeholder itinerary", url);
      for (const city of ["Indore", "Bhopal"]) {
        check(html.includes("Get a quote from "+city) || html.includes("Get a quote from <!-- -->"+city), "Missing city quote", city, url);
      }
    }
  }
  if (packages.some(place => url.endsWith("/packages/"+place+"-tour-packages"))) {
    const content = html.replace(/<script[^>]*>.*?<\/script>/gs, "");
    check(content.includes(mpHub+"#departures") && /<title>.*Indore.*Bhopal.*Madhya Pradesh/.test(content), "MP package targeting", url);
    check(!/₹|(?:INR|Rs\.?|USD|\$)\s*\d/i.test(content), "Check displayed price", url);
    for (const city of ["indore", "bhopal", "mumbai"]) {
      check(content.includes('id="from-'+city+'"'), "Missing departure", city, url);
    }
  }
  if (url.includes("/packages/")) {
    check(!url.endsWith("/details") && html.includes('id="itinerary"'), "Missing consolidated itinerary", url);
    if (url.endsWith("/kerala-tour-packages") || url.endsWith("/andaman-tour-packages")) {
      check(html.match(/<h3[^>]*>Day /g)?.length === (url.includes("kerala") ? 7 : 6), "Incomplete itinerary", url);
    }
  }
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  check(description && !descriptions.has(description), "Missing or duplicate description", url, descriptions.get(description));
  descriptions.set(description, url);
  const visible = html.replace(/<script[^>]*>.*?<\/script>/gs, "");
  if (/\/(trade-fair|guides|cphi|chinaplas|blog)/.test(new URL(url).pathname)) {
    check(!/₹|INR\s*\d|\d+\.\d+ lakh/i.test(visible), "Check package estimate", url);
  }
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  check(title && !titles.has(title), "Missing or repeated title", url, title);
  titles.add(title);
  check(html.match(/<h1[ >]/g)?.length === 1, "Expected one h1", url);
  check(html.includes('<meta name="description" content="') && !html.includes('content="noindex'), "Check indexing", url);
  check(html.match(/rel="canonical"/g)?.length === 1 && html.includes('rel="canonical" href="'+url+'"'), "Canonical", url);
  check(html.includes('property="og:url" content="'+url+'"'), "Open Graph URL", url);
  for (const [,href] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) {
    const target = new URL(href, origin).pathname;
    links.add(target);
    if (url !== origin+"/sitemap" && url !== origin+target) inbound.add(target);
  }
  for (const [,json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    const data = JSON.parse(json);
    for (const item of [data["@graph"] ?? data].flat()) {
      if (item["@type"] !== "Event") continue;
      check(item.startDate && item.endDate >= item.startDate && [item.location].flat().every(place => place?.name && place.address?.addressCountry), "Event dates or location", url);
      check(title?.includes("India"), "India-wide exhibition title", url);
      check(item.url === url, "Event URL", url);
      const key = item.startDate + item.name;
      check(!events.has(key), "Repeated event", events.get(key), url);
      events.set(key,url);
    }
  }
}
check(events.size === 8, "Expected eight event pages");
for (const path of ["/trade-fair", "/trade-fair-tours-2027", "/trade-fair-tours/from/indore", "/trade-fair-tours/from/bhopal"]) {
  const page = (await (await get(origin+path)).text()).replace(/<nav\b.*?<\/nav>/gs, "");
  for (const url of events.values()) check(page.includes('href="'+new URL(url).pathname+'"'), "Missing event link", path, url);
}
for (const url of urls) check(inbound.has(new URL(url).pathname), "No internal link outside sitemap", url);
for (const path of links) {
  check(!blogRedirects[path.replace("/blog/", "")] && !guideRedirects[path.replace("/guides/", "")], "Link to a redirected page", path);
  if (urls.includes(origin+path) || existsSync("build/client"+path)) continue;
  const res = await get(origin+path);
  check(res.status === 200, "Internal link", res.status, path);
  await res.text();
}
console.log(urls.length, "sitemap URLs,", links.size, "internal paths,", events.size, "unique events");
