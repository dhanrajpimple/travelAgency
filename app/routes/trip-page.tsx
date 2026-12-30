import { Link, useLoaderData, type LoaderFunctionArgs, type MetaArgs } from "react-router";
import Navigation from "~/componets/Navbar";
import Footer from "~/components/Footer";
import FaqList, { breadcrumbSchema, faqSchema, PageGraph } from "~/components/FaqList";
import TripEnquiryForm from "~/components/TripEnquiryForm";
import WhatsAppButton from "~/components/WhatsAppButton";
import { CONFIG } from "~/config/constants";
import { generateSEOTags } from "~/config/seo";
import { cityPages, holidayGuides } from "~/data/holidayGuides";
import { tripPages } from "~/data/tripPages";

export function loader({ request }: LoaderFunctionArgs) {
  const path = new URL(request.url).pathname.replace(/\/$/, "");
  const page = tripPages.find(item => item.path === path);
  if (!page) throw new Response("Page not found", { status: 404 });
  return page;
}

export function meta({ data }: MetaArgs<typeof loader>) {
  return data ? generateSEOTags({ title: data.title, description: data.description, keywords: data.keywords, url: data.path }) : [];
}

const card = "bg-white rounded-lg shadow-lg p-6 md:p-8";
const heading = "text-2xl font-bold mb-4 text-gray-800";

export default function TripPage() {
  const page = useLoaderData<typeof loader>();
  const siteUrl = CONFIG.SITE_URL.replace(/\/+$/, "");
  const message = `Hello, I am looking at ${page.label.toLowerCase().replace("indore", "Indore").replace("bhopal", "Bhopal")}. Please help me plan.`;
  const related = [
    ...tripPages.filter(item => item.path !== page.path),
    ...cityPages.filter(item => ["indore", "bhopal", "madhya-pradesh"].includes(item.id)).map(item => ({ path: item.path, label: `Tours from ${item.city}` }))
  ];
  return <div className="min-h-screen bg-gray-50">
    <Navigation />
    <PageGraph graph={[
      breadcrumbSchema(siteUrl, page.label, page.path),
      { "@type": "ItemList", name: page.compareTitle, itemListElement: page.rows.map(([slug], index) => ({ "@type": "ListItem", position: index + 1, name: `${holidayGuides[slug].place} tour packages`, url: `${siteUrl}/packages/${slug}` })) },
      faqSchema(page.faqs)
    ]} />
    <main className="pt-16 lg:pt-20">
      <header className="bg-[#1A2B4A] px-4 py-14 md:py-20 text-white">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-blue-100"><Link to="/" className="underline">Home</Link> / {page.label}</nav>
          <h1 className="max-w-4xl text-3xl md:text-5xl font-bold leading-tight text-white">{page.heading}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-blue-50">{page.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#enquiry" className="rounded-full bg-[#D4AF37] px-7 py-3 font-bold text-[#1A2B4A]">Get custom quote</a>
            <a href={`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`} className="rounded-full border border-white px-7 py-3 font-bold text-white">WhatsApp now</a>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-10 space-y-6">
        <section className={card}>
          <h2 className={heading}>{page.compareTitle}</h2>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={page.compareTitle}>
            <table className="w-full min-w-[640px] text-left text-gray-700">
              <thead><tr className="border-b-2 border-gray-200 text-gray-800">{["Destination", ...page.columns].map(column => <th key={column} scope="col" className="py-3 pr-4 font-bold">{column}</th>)}</tr></thead>
              <tbody>{page.rows.map(([slug, ...cells]) => <tr key={slug} className="border-b border-gray-200 align-top">
                <th scope="row" className="py-4 pr-4 font-semibold"><Link to={`/packages/${slug}`} className="text-blue-700 hover:underline">{holidayGuides[slug].place} tour packages</Link>
                  {holidayGuides[slug].quote && (page.from === "Indore" || page.from === "Bhopal") && (
                    <Link className="mt-2 block text-sm font-normal text-blue-700 underline" to={`/packages/${slug}#from-${page.from.toLowerCase()}`}>{page.from} to {holidayGuides[slug].place}</Link>
                  )}
                </th>
                {cells.map((cell, index) => <td key={index} className="py-4 pr-4 leading-relaxed">{cell}</td>)}
              </tr>)}</tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-gray-500">Flight schedules and entry rules change. Confirm both for your dates before you book.</p>
        </section>

        {page.sections.map(section => <section key={section.title} className={card}>
          <h2 className={heading}>{section.title}</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {section.items.map(([name, text]) => <div key={name}><h3 className="font-bold text-gray-800">{name}</h3><p className="mt-2 leading-relaxed text-gray-700">{text}</p></div>)}
          </div>
        </section>)}

        <FaqList title={`Questions from ${page.from} travellers`} faqs={page.faqs} />

        <section id="enquiry" className={`${card} mx-auto max-w-3xl scroll-mt-28`}>
          <h2 className={heading}>Ask for a quote</h2>
          <TripEnquiryForm key={page.path} initialMessage={`${page.label}\nStarting city:\nDestination:\nTravel dates:\nNumber of travellers:`} />
        </section>

        <nav aria-label="Related pages" className="flex flex-wrap gap-x-6 gap-y-3">
          {related.map(item => <Link key={item.path} to={item.path} className="font-semibold text-blue-600 hover:text-blue-700">{item.label} →</Link>)}
        </nav>
      </div>
    </main>
    <Footer />
    <WhatsAppButton />
  </div>;
}
