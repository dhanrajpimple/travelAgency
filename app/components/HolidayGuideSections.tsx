import { Link } from "react-router";
import { CONFIG } from "~/config/constants";
import { cityPages, departureCities, guidesReviewed, holidayGuides, type HolidayGuide } from "~/data/holidayGuides";
import type { Package } from "~/data/packages";
import FaqList, { breadcrumbSchema, faqSchema, PageGraph } from "./FaqList";
import TripEnquiryForm from "./TripEnquiryForm";

const card = "bg-white rounded-lg shadow-lg p-6 md:p-8";
const heading = "text-2xl font-bold mb-4 text-gray-800";

export default function HolidayGuideSections({ pkg, guide }: { pkg: Package; guide: HolidayGuide }) {
  const { place } = guide;
  const siteUrl = CONFIG.SITE_URL.replace(/\/+$/, "");
  const path = `/packages/${pkg.slug}`;
  return <div className="max-w-7xl mx-auto px-4 pb-12 space-y-6">
    <PageGraph graph={[
      breadcrumbSchema(siteUrl, pkg.name, path),
      { "@type": "TouristTrip", name: pkg.name, description: guide.description, url: siteUrl + path, image: pkg.images, provider: { "@id": `${siteUrl}/#travel-agency` },
        itinerary: { "@type": "ItemList", itemListElement: pkg.itinerary.map(day => ({ "@type": "ListItem", position: day.day, name: day.title, description: day.description })) } },
      faqSchema(guide.faqs)
    ]} />

    <section className={card}>
      <h2 className={heading}>Choose your {place} trip</h2>
      <div className="grid gap-5 md:grid-cols-3">
        {guide.trips.map(([name, length, plan]) => <div key={name} className="rounded-lg border border-gray-200 p-5">
          <h3 className="text-lg font-bold text-gray-800">{name}</h3>
          <p className="mt-1 text-sm font-semibold text-blue-600">{length}</p>
          <p className="mt-3 leading-relaxed text-gray-700">{plan}</p>
        </div>)}
      </div>
    </section>

    <section className={card}>
      <h2 className={heading}>{place} tour packages from your city</h2>
      <div className="grid gap-5 md:grid-cols-2">
        {departureCities.map(([id, city]) => <div key={id} id={`from-${id}`} className="scroll-mt-28 rounded-lg border border-gray-200 p-5">
          <h3 className="text-lg font-bold text-gray-800">{place} tour package from {city}</h3>
          <p className="mt-2 leading-relaxed text-gray-700">{guide.from[id]}</p>
          <Link to={cityPages.find(page => page.guideCity === id)!.path} className="mt-3 inline-block font-semibold text-blue-600 hover:text-blue-700">All tours from {city} →</Link>
        </div>)}
      </div>
      <p className="mt-5 text-gray-700">Starting from Ujjain, Gwalior, Jabalpur or another city? See <Link to="/tour-packages-from-madhya-pradesh" className="font-semibold text-blue-600">tour packages from Madhya Pradesh</Link>.</p>
    </section>

    <div className="grid gap-6 lg:grid-cols-2">
      <section className={card}>
        <h2 className={heading}>Where to stay in {place}</h2>
        <dl className="space-y-3">{guide.stay.map(([area, why]) => <div key={area}><dt className="font-semibold text-gray-800">{area}</dt><dd className="text-gray-700">{why}</dd></div>)}</dl>
      </section>
      <section className={card}>
        <h2 className={heading}>{place === "Goa" ? "Travel documents for Goa" : `${place} visa for Indian travellers`}</h2>
        <p className="leading-relaxed text-gray-700">{guide.visa}</p>
        <p className="mt-3 text-sm text-gray-500">Reviewed {guidesReviewed}. Entry rules can change, so confirm them with the official authority before you book.</p>
        {place !== "Goa" && <Link to="/visa" className="mt-3 inline-block font-semibold text-blue-600 hover:text-blue-700">See our visa services →</Link>}
      </section>
    </div>

    <FaqList title={`${place} trip questions`} faqs={guide.faqs} />

    <section id="enquiry" className={`${card} mx-auto max-w-3xl scroll-mt-28`}>
      <h2 className={heading}>Get a {place} quote</h2>
      <TripEnquiryForm key={pkg.slug} tripName={place} initialMessage={`I'm interested in a ${place} tour package.\nDeparture city:\nTravel dates:\nNumber of travellers:`} />
    </section>

    <nav aria-label="Other tour packages" className="flex flex-wrap gap-x-6 gap-y-3">
      {Object.entries(holidayGuides).filter(([slug]) => slug !== pkg.slug).map(([slug, other]) => <Link key={slug} to={`/packages/${slug}`} className="font-semibold text-blue-600 hover:text-blue-700">{other.place} tour packages →</Link>)}
    </nav>
  </div>;
}
