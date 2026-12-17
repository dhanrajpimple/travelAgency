import { Link, useLoaderData, type LoaderFunctionArgs, type MetaArgs } from "react-router";
import Navigation from "~/componets/Navbar";
import Footer from "~/components/Footer";
import FaqList, { breadcrumbSchema, faqSchema, PageGraph } from "~/components/FaqList";
import PopularTourLinks from "~/components/PopularTourLinks";
import TripEnquiryForm from "~/components/TripEnquiryForm";
import WhatsAppButton from "~/components/WhatsAppButton";
import { CONFIG } from "~/config/constants";
import { generateSEOTags } from "~/config/seo";
import { cityPages, holidayGuides } from "~/data/holidayGuides";

export function loader({ request }: LoaderFunctionArgs) {
  const path = new URL(request.url).pathname.replace(/\/$/, "");
  const page = cityPages.find(item => item.path === path);
  if (!page) throw new Response("Page not found", { status: 404 });
  return page;
}

export function meta({ data }: MetaArgs<typeof loader>) {
  return data ? generateSEOTags({ title: data.title, description: data.description, keywords: data.keywords, url: data.path }) : [];
}

const card = "bg-white rounded-lg shadow-lg p-6 md:p-8";
const heading = "text-2xl font-bold mb-4 text-gray-800";

export default function TravelAgencyPage() {
  const page = useLoaderData<typeof loader>();
  const { city, guideCity } = page;
  const siteUrl = CONFIG.SITE_URL.replace(/\/+$/, "");
  const message = `Hello, I would like a tour quote from ${city}.`;
  return <div className="min-h-screen bg-gray-50">
    <Navigation />
    <PageGraph graph={[
      breadcrumbSchema(siteUrl, `Tour packages from ${city}`, page.path),
      { "@type": "Service", name: `Tour packages from ${city}`, serviceType: "Travel agency", description: page.description, url: siteUrl + page.path, areaServed: city, provider: { "@id": `${siteUrl}/#travel-agency` } },
      faqSchema(page.faqs)
    ]} />
    <main className="pt-16 lg:pt-20">
      <header className="bg-[#1A2B4A] px-4 py-14 md:py-20 text-white">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-blue-100"><Link to="/" className="underline">Home</Link> / Tours from {city}</nav>
          <h1 className="max-w-4xl text-3xl md:text-5xl font-bold leading-tight text-white">{page.heading}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-blue-50">{page.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#enquiry" className="rounded-full bg-[#D4AF37] px-7 py-3 font-bold text-[#1A2B4A]">Get custom quote</a>
            <a href={`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`} className="rounded-full border border-white px-7 py-3 font-bold text-white">WhatsApp now</a>
          </div>
        </div>
      </header>

      <PopularTourLinks heading={`Tour packages from ${city}`} city={city} />

      <div className="max-w-7xl mx-auto px-4 pb-12 space-y-6">
        {guideCity && <section className={card}>
          <h2 className={heading}>How to reach each destination from {city}</h2>
          <div className="grid gap-x-8 gap-y-5 md:grid-cols-2">
            {Object.entries(holidayGuides).map(([slug, guide]) => <div key={slug}>
              <h3 className="font-bold text-gray-800"><Link to={`/packages/${slug}#from-${guideCity}`} className="text-blue-600 hover:text-blue-700">{city} to {guide.place}</Link></h3>
              <p className="mt-1 leading-relaxed text-gray-700">{guide.from[guideCity]}</p>
            </div>)}
          </div>
        </section>}

        <section className={card}>
          <h2 className={heading}>Planning your trip from {city}</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {page.planning.map(([title, text]) => <div key={title}><h3 className="font-bold text-gray-800">{title}</h3><p className="mt-2 leading-relaxed text-gray-700">{text}</p></div>)}
          </div>
        </section>

        <section className={card}>
          <h2 className={heading}>Talk to our travel team</h2>
          <p className="max-w-3xl leading-relaxed text-gray-700">{page.service}</p>
          <dl className="mt-5 grid gap-5 md:grid-cols-3 text-gray-700">
            <div><dt className="font-bold text-gray-800">Head office, Indore</dt><dd>{CONFIG.CORPORATE_OFFICE.address}</dd></div>
            <div><dt className="font-bold text-gray-800">Branch, Mumbai</dt><dd>{CONFIG.BRANCH_OFFICE.address}</dd></div>
            <div><dt className="font-bold text-gray-800">Phone</dt><dd><a href={`tel:${CONFIG.PHONE_PRIMARY.replace(/\s/g, "")}`} className="text-blue-600">{CONFIG.PHONE_PRIMARY}</a></dd></div>
          </dl>
        </section>

        <FaqList title={`Questions from ${city} travellers`} faqs={page.faqs} />

        <section id="enquiry" className={`${card} mx-auto max-w-3xl scroll-mt-28`}>
          <h2 className={heading}>Request a tour quote from {city}</h2>
          <TripEnquiryForm key={page.path} initialMessage={`I'm planning a trip from ${city}.\nDestination:\nTravel dates:\nNumber of travellers:`} />
        </section>
      </div>
    </main>
    <Footer />
    <WhatsAppButton />
  </div>;
}
