import { Link } from "react-router";
import Navigation from "~/componets/Navbar";
import Footer from "~/components/Footer";
import FloatingEnquiryWidget from "~/components/FloatingEnquiryWidget";
import { CONFIG } from "~/config/constants";
import type { MainSeoPage, SupportSeoPage } from "~/data/cphiSeo";
import { getMainSeoPageBySlug, mainSeoPages, supportSeoPages } from "~/data/cphiSeo";

export function buildSupportPageSchema(page: SupportSeoPage) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.title,
      description: page.metaDescription,
      ...(page.updated && { dateModified: page.updated }),
      author: {
        "@type": "Organization",
        name: "Flexi Global Holidays",
      },
      publisher: {
        "@type": "Organization",
        name: "Flexi Global Holidays",
        logo: {
          "@type": "ImageObject",
          url: `${CONFIG.SITE_URL}/logo.png`,
        },
      },
      mainEntityOfPage: `${CONFIG.SITE_URL}/guides/${page.slug}`,
    },
  ];
}

function targetPage(path: MainSeoPage["slug"]) {
  return getMainSeoPageBySlug(path) ?? mainSeoPages[0];
}

export default function CphiSupportPage({ page }: { page: SupportSeoPage }) {
  const primaryLink = targetPage(page.targetPage);
  const supportingLinks = page.internalLinks
    .map((item) => getMainSeoPageBySlug(item))
    .filter((item): item is MainSeoPage => Boolean(item) && item !== primaryLink);
  // Same topic first, then the guides that follow this one, so every guide gets links from others.
  const position = supportSeoPages.indexOf(page);
  const others = [...supportSeoPages.slice(position + 1), ...supportSeoPages.slice(0, position)];
  const relatedGuides = [
    ...others.filter((item) => item.category === page.category),
    ...others.filter((item) => item.category !== page.category),
  ].slice(0, 5);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-900">
      <Navigation />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-10">
          <nav className="text-sm font-medium text-gray-500">
            <Link to="/blog" className="text-[#0066CC]">Blog</Link>
            <span className="mx-2">/</span>
            <span>{page.title}</span>
          </nav>

          <header className="mt-6 max-w-4xl">
            <span className="rounded-full bg-[#1A2B4A] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white">{page.category}</span>
            <h1 className="mt-5 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">{page.title}</h1>
            <p className="mt-5 text-lg leading-8 text-gray-700">
              {page.whyItMatters}
            </p>
          </header>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
            <article className="space-y-10">
              <section className="rounded-3xl border border-[#D4AF37]/20 bg-[#fffaf0] p-6">
                <h2 className="text-2xl font-bold text-gray-900">{page.primaryQuestion}</h2>
                <p className="mt-3 leading-8 text-gray-700">{page.quickAnswer}</p>
                <p className="mt-3 leading-8 text-gray-700">{page.costRange}</p>
              </section>

              {page.sections?.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-3xl font-bold text-gray-900">{section.heading}</h2>
                  {section.body.map((text) => (
                    <p key={text} className="mt-4 leading-8 text-gray-700">{text}</p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-gray-700">
                      {section.bullets.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                </section>
              ))}

              <div className="rounded-3xl bg-[#1A2B4A] p-6 text-white">
                <h2 className="text-2xl font-bold">Planning a CPHI Frankfurt trip?</h2>
                <p className="mt-3 text-sm leading-7 text-blue-100">Send your city of departure, traveller count, and expected stay length. We will convert that into a package-ready recommendation you can actually use.</p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Link to="/contact" className="rounded-full bg-[#D4AF37] px-5 py-3 text-center font-semibold text-[#1A2B4A]">Get Quote</Link>
                  <a
                    href={`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello, I need help with ${page.keyword}.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/30 px-5 py-3 text-center font-semibold text-white"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </div>

              <section>
                <h2 className="text-3xl font-bold text-gray-900">Practical checklist for Indian travellers</h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {page.checklist.map((item) => (
                    <div key={item} className="rounded-3xl border border-gray-100 bg-gray-50 p-5 text-sm leading-7 text-gray-700">
                      {item}
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-3xl font-bold text-gray-900">Related travel guides</h2>
                <div className="mt-6 space-y-3">
                  {relatedGuides.map((item) => (
                    <Link key={item.slug} to={`/guides/${item.slug}`} className="block rounded-2xl border border-gray-100 p-4 text-sm font-semibold text-[#1A2B4A] hover:border-[#D4AF37]">
                      {item.title}
                    </Link>
                  ))}
                  {supportingLinks.map((item) => (
                    <Link key={item.slug} to={item.slug} className="block rounded-2xl border border-gray-100 p-4 text-sm font-semibold text-[#1A2B4A] hover:border-[#D4AF37]">
                      {item.title}
                    </Link>
                  ))}
                  <Link to={primaryLink.slug} className="block rounded-2xl border border-[#D4AF37]/30 bg-[#fffaf0] p-4 text-sm font-semibold text-[#1A2B4A]">
                    {primaryLink.title}
                  </Link>
                </div>
              </section>

              <section>
                <h2 className="text-3xl font-bold text-gray-900">FAQs</h2>
                <div className="mt-6 space-y-4">
                  {page.faq.map((item) => (
                    <div key={item.question} className="rounded-3xl border border-gray-100 bg-gray-50 p-6">
                      <h3 className="text-xl font-bold text-gray-900">{item.question}</h3>
                      <p className="mt-3 text-sm leading-7 text-gray-700">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            </article>

            <aside className="space-y-6">
              <div className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-black/5">
                <h2 className="text-2xl font-bold text-gray-900">Main package page</h2>
                <p className="mt-3 text-sm leading-7 text-gray-600">Compare hotel locations, travel dates and transfer options for your delegation.</p>
                <Link to={primaryLink.slug} className="mt-5 block rounded-full bg-[#D4AF37] px-5 py-3 text-center font-semibold text-[#1A2B4A]">
                  {primaryLink.title}
                </Link>
              </div>

              <div className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-black/5">
                <h2 className="text-2xl font-bold text-gray-900">About our travel team</h2>
                <div className="mt-4 space-y-3 text-sm text-gray-700">
                  <p className="rounded-2xl bg-gray-50 p-4">India-focused visa planning support</p>
                  <p className="rounded-2xl bg-gray-50 p-4">Years of business travel coordination</p>
                  <p className="rounded-2xl bg-gray-50 p-4">WhatsApp-first response for urgent queries</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingEnquiryWidget />
    </div>
  );
}
