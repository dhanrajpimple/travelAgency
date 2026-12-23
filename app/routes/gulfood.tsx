import { Link } from "react-router";
import Navigation from "~/componets/Navbar";
import Footer from "~/components/Footer";
import TripEnquiryForm from "~/components/TripEnquiryForm";
import { PageGraph, breadcrumbSchema, faqSchema } from "~/components/FaqList";
import FaqList from "~/components/FaqList";
import { CONFIG } from "~/config/constants";
import { generateSEOTags } from "~/config/seo";
import { gulfood, hub } from "~/data/tradeFair2027";
import type { QA } from "~/data/holidayGuides";

const site = CONFIG.SITE_URL.replace(/\/+$/, "");
const url = site + gulfood.path;
const description = "Plan Gulfood Dubai travel from India for 15–19 March 2027. Compare hotel locations, supplier meeting days and transfers between both venues.";
const image = "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200";
const venues = ["Dubai World Trade Centre", "Dubai Exhibition Centre, Expo City Dubai"];
const faqs: QA[] = [
  ["Which venue should I stay near?", "Ask each supplier for a hall and stand number. If most meetings are at Dubai World Trade Centre, compare hotels around Trade Centre. For several early starts at Dubai Exhibition Centre, consider a stay near Expo City."],
  ["Can a team split between both sites?", "Yes. Send both meeting schedules and the number of people in each group so we can plan separate pickups and a common return point."],
  ["Does a travel enquiry register me for Gulfood?", "No. Confirm your visitor registration with the organiser separately. We plan your travel around the days you intend to attend."]
];
export const meta = () => generateSEOTags({
  title: "Gulfood Dubai 2027 Tour Packages from India",
  description, image, imageAlt: "Dubai skyline", url: gulfood.path
});

export default function Gulfood() {
  return <div className="bg-gray-50 text-[#1A2B4A]">
    <Navigation />
    <PageGraph graph={[
      breadcrumbSchema(site, gulfood.name, gulfood.path), faqSchema(faqs),
      { "@type": "Event", "@id": url+"#event", url, sameAs: gulfood.source, name: gulfood.name,
        startDate: gulfood.start, endDate: gulfood.end, description, image,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        organizer: { "@type": "Organization", name: "Dubai World Trade Centre", url: gulfood.source },
        location: venues.map(name => ({ "@type": "Place", name, address: {
          "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE"
        }}))
      }
    ]} />
    <main className="pt-16">
      <header className="relative isolate bg-[#1A2B4A] px-5 py-20 text-white">
        <img src={image} alt="" fetchPriority="high" className="absolute inset-0 -z-10 size-full object-cover opacity-25"/>
        <div className="mx-auto max-w-5xl">
          <Link to={hub} className="underline">2027 trade fairs</Link>
          <p className="mt-8 font-bold text-amber-200">{gulfood.dates} · Dubai, UAE</p>
          <h1 className="my-5 max-w-3xl text-4xl font-bold md:text-5xl">Gulfood Dubai 2027 tour packages from India</h1>
          <p className="max-w-2xl text-lg">Plan your food and beverage sourcing trip around your suppliers at {venues.join(" and ")}.</p>
          <a href="#enquiry" className="mt-6 inline-block rounded-full bg-[#D4AF37] px-6 py-3 font-bold text-[#1A2B4A]">Plan my visit</a>
        </div>
      </header>
      <div className="mx-auto max-w-5xl space-y-8 px-4 py-10">
        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold">A six-night itinerary for the full show</h2>
          <dl className="my-5 grid gap-5 md:grid-cols-3">
            {[
              ["14 March · Arrival", "Fly from India to Dubai, allowing time for connections. Check in and confirm the venue for your first appointment."],
              ["15–19 March · Show days", "Group appointments by venue. Keep a separate block for product tastings and follow-up meetings so you can avoid crossing Dubai between appointments."],
              ["20 March · Departure", "Arrange the airport transfer around your return flight. Share separate departure times if colleagues are returning to different cities."]
            ].map(([label, text]) => <div key={label}><dt className="font-bold">{label}</dt><dd className="mt-2 leading-7 text-gray-700">{text}</dd></div>)}
          </dl>
          <p>For a shorter buyer visit, send your priority stands and preferred dates. Check the <a href={gulfood.source} className="text-blue-700 underline">official Gulfood schedule and registration</a> before confirming travel.</p>
        </section>
        <FaqList title="Planning a Gulfood visit" faqs={faqs}/>
        <section id="enquiry" className="mx-auto max-w-3xl scroll-mt-24 rounded-xl bg-white p-6 shadow-sm">
          <TripEnquiryForm tripName="Gulfood Dubai" initialMessage={"I’m attending Gulfood Dubai 2027.\nDeparture city:\nShow days and venues:\nNumber of delegates:"}/>
        </section>
        <Link to="/packages/dubai-tour-packages" className="inline-block font-semibold text-blue-700">Explore Dubai after the fair →</Link>
      </div>
    </main>
    <Footer />
  </div>;
}
