import { useState } from "react";
import { Link } from "react-router";
import { CONFIG } from "~/config/constants";
import { cityPages, departureCities, guidesReviewed, holidayGuides, mpDepartures, type HolidayGuide } from "~/data/holidayGuides";
import { tripPages } from "~/data/tripPages";
import type { Package } from "~/data/packages";
import FaqList, { breadcrumbSchema, faqSchema, PageGraph } from "./FaqList";
import TripEnquiryForm from "./TripEnquiryForm";

const card = "bg-white rounded-lg shadow-lg p-6 md:p-8";
const heading = "text-2xl font-bold mb-4 text-gray-800";

export default function HolidayGuideSections({ pkg, guide }: { pkg: Package; guide: HolidayGuide }) {
  const { place } = guide;
  const [trip, setTrip] = useState("");
  const [departure, setDeparture] = useState("");
  const siteUrl = CONFIG.SITE_URL.replace(/\/+$/, "");
  const path = `/packages/${pkg.slug}`;
  return <div className="max-w-7xl mx-auto px-4 pb-12 space-y-6">
    <PageGraph graph={[
      breadcrumbSchema(siteUrl, pkg.name, path),
      { "@type": "TouristTrip", name: pkg.name, description: guide.description, url: siteUrl + path, image: pkg.images.map(image => new URL(image, siteUrl).href), provider: { "@id": `${siteUrl}/#travel-agency` },
        itinerary: { "@type": "ItemList", itemListElement: pkg.itinerary.map(day => ({ "@type": "ListItem", position: day.day, name: day.title, description: day.description })) } },
      faqSchema(guide.faqs)
    ]} />

    <section id="package-cost" className={`${card} scroll-mt-28`}>
      <h2 className={heading}>{place} tour package cost from Indore or Bhopal</h2>
      <p className="font-semibold text-blue-800">{guide.quote.route}</p>
      <p className="mt-3 text-gray-700">The sample package excludes {place === "Goa" ? "train and flight fares" : "airfare"}. For a total price per person, send your departure city, dates, room sharing preference and children’s ages. Ask for flights and checked baggage to be shown separately.</p>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div><h3 className="font-bold text-gray-800">What changes the price?</h3><p className="mt-2 leading-relaxed text-gray-700">{guide.quote.costs}</p></div>
        <div><h3 className="font-bold text-gray-800">How arrival times affect your itinerary</h3><p className="mt-2 leading-relaxed text-gray-700">{guide.quote.timing}</p></div>
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        {["Indore", "Bhopal"].map(city => <a key={city} href="#enquiry" onClick={() => setDeparture(city)} className="rounded-full bg-blue-700 px-5 py-3 font-semibold text-white">Get a quote from {city}</a>)}
      </div>
    </section>

    <section id="trip-types" className={`${card} scroll-mt-28`}>
      <h2 className={heading}>Which {place} tour package is best for you?</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {guide.trips.map(([name, length, plan]) => <div key={name} className="rounded-lg border border-gray-200 p-5">
          <h3 className="text-lg font-bold text-gray-800">{name}</h3>
          <p className="mt-1 text-sm font-semibold text-blue-600">{length}</p>
          <p className="mt-3 leading-relaxed text-gray-700">{plan}</p>
          <a href="#enquiry" onClick={() => setTrip(name)} className="mt-4 inline-block font-semibold text-blue-700 hover:underline">Enquire about this trip →</a>
        </div>)}
      </div>
    </section>

    <section id="mp-departures" className={`${card} scroll-mt-28`}>
      <h2 className={heading}>{place} tour packages from Madhya Pradesh</h2>
      <p className="mb-4 leading-relaxed text-gray-700">{guide.quote.mp}</p>
      <p className="mb-5 text-gray-700"><Link to="/tour-packages-from-madhya-pradesh#departures" className="font-semibold text-blue-700 hover:underline">Compare starting points in Madhya Pradesh →</Link></p>
      <p className="mb-5 flex flex-wrap gap-x-6 gap-y-2">{tripPages.filter(page => page.rows.some(([slug]) => slug === pkg.slug)).map(page => <Link key={page.path} to={page.path} className="font-semibold text-blue-600 hover:text-blue-700">{page.label} →</Link>)}</p>
      {[true, false].map(regional => <div key={String(regional)}>
        {!regional && <h2 className="my-5 text-xl font-bold text-gray-800">Other departure cities</h2>}
        <div className="grid gap-5 md:grid-cols-2">
        {departureCities.filter(([id]) => (id === "indore" || id === "bhopal") === regional).map(([id, city]) => <div key={id} id={`from-${id}`} className="scroll-mt-28 rounded-lg border border-gray-200 p-5">
          <h3 className="text-lg font-bold text-gray-800">{place} tour package from {city}</h3>
          <p className="mt-2 leading-relaxed text-gray-700">{guide.from[id]}</p>
          <a href="#enquiry" onClick={() => setDeparture(city)} className="mt-3 mr-5 inline-block font-semibold text-blue-700 hover:underline">Plan from {city} →</a>
          <Link to={cityPages.find(page => page.guideCity === id)!.path} className="mt-3 inline-block font-semibold text-blue-600 hover:text-blue-700">All tours from {city} →</Link>
        </div>)}
        </div>
      </div>)}
    </section>

    <div className="grid gap-6 lg:grid-cols-2">
      <section className={card}>
        <h2 className={heading}>Where to stay in {place}</h2>
        <dl className="space-y-3">{guide.stay.map(([area, why]) => <div key={area}><dt className="font-semibold text-gray-800">{area}</dt><dd className="text-gray-700">{why}</dd></div>)}</dl>
      </section>
      <section className={card}>
        <h2 className={heading}>{place === "Goa" ? "Travel documents for Goa" : `${place} visa for Indian travellers`}</h2>
        <p className="leading-relaxed text-gray-700">{guide.visa}</p>
        <p className="mt-3 text-sm text-gray-500">{guide.entrySource ? <a href={guide.entrySource} className="text-blue-700 underline">Official entry guidance for {place}</a> : `Reviewed ${guide.reviewed ?? guidesReviewed}.`} Entry rules can change, so confirm them with the official authority before you book.</p>
        {place !== "Goa" && <Link to="/visa" className="mt-3 inline-block font-semibold text-blue-600 hover:text-blue-700">See our visa services →</Link>}
      </section>
    </div>

    <FaqList title={`${place} trip questions`} faqs={guide.faqs} />

    <section id="enquiry" className={`${card} mx-auto max-w-3xl scroll-mt-28`}>
      <h2 className={heading}>Get a {place} quote</h2>
      <p className="mb-4 text-gray-700" aria-live="polite">{trip || guide.quote.route}</p>
      <TripEnquiryForm tripName={place} initialMessage={`I'm interested in a ${place} tour package.\nTravel dates:\nNumber of travellers:`}>
        <label className="block text-sm font-semibold text-gray-800">
          Departure city
          <input name="departureCity" list="departure-options" value={departure} onChange={event => setDeparture(event.target.value)}
            placeholder="Choose or type your city" maxLength={80}
            className="mt-2 block w-full rounded-xl border border-gray-200 px-3 py-2 text-sm font-normal" />
        </label>
        <datalist id="departure-options">
          {mpDepartures.map(({ city }) => <option key={city} value={city} />)}
          <option value="Delhi" /><option value="Mumbai" />
        </datalist>
        <input type="hidden" name="holidayPlan" value={trip || guide.quote.route} />
      </TripEnquiryForm>
    </section>

    <nav aria-label="Other tour packages" className="flex flex-wrap gap-x-6 gap-y-3">
      {Object.entries(holidayGuides).filter(([slug]) => slug !== pkg.slug).map(([slug, other]) => <Link key={slug} to={`/packages/${slug}`} className="font-semibold text-blue-600 hover:text-blue-700">{other.place} tour packages →</Link>)}
    </nav>
  </div>;
}
