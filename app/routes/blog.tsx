import FairDirectory from "~/components/FairDirectory";
import type { Route } from "./+types/blog";
import Navigation from "~/componets/Navbar";
import Footer from "~/components/Footer";
import { Link } from "react-router";
import { generateSEOTags } from "~/config/seo";
import WhatsAppButton from "~/components/WhatsAppButton";
import { blogPosts } from "~/data/blogData";
import { supportSeoPages } from "~/data/cphiSeo";
import { chinaplasSupportSeoPages } from "~/data/chinaplasSeo";

export function meta({ }: Route.MetaArgs) {
  return generateSEOTags({
    title: "Travel Blog - Expert Travel Tips & Guides | Flexi Global Holidays",
    description: "Explore the Flexi Global Holidays travel blog for expert advice on international tours, domestic packages, and travel hacks. Get AI-powered travel insights and plan your perfect trip.",
    keywords: "travel blog, travel tips, international tours blog, domestic travel guide, AI travel suggestions, Flexi Global Holidays blog, holiday planning tips, Indian travel agency blog, best travel agency in India tips, travel hacks India, Hindi travel blog, international travel guide for Indians, budget travel tips, luxury travel guide",
    url: "/blog",
    type: "website"
  });
}

export default function Blog() {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navigation />

      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Our Travel Blog</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Expert insights, travel guides, and AI-powered recommendations to help you explore the world.
            </p>
          </div>

          {/* 2027 Trade Fair Travel Hub */}
          <div className="mb-16 rounded-3xl bg-gradient-to-br from-[#1A2B4A] to-[#0D1F38] p-8 text-white shadow-xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">2027 Trade Fair Travel Guides</p>
                <h2 className="mt-3 text-3xl font-bold">International Trade Fair Tours from India — 2027</h2>
                <p className="mt-4 text-sm leading-7 text-blue-100">
                  Explore complete travel guides for Hannover Messe, CHINAPLAS, Canton Fair, ACHEMA, GIFA Düsseldorf and CPHI Frankfurt. Flights, hotels, visa support and delegate packages from any Indian city.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/trade-fair-tours-2027" className="rounded-full bg-[#D4AF37] px-5 py-3 font-semibold text-[#1A2B4A]">All 2027 Tours</Link>
                <Link to="/trade-fair-tours/achema-gifa-2027-germany-combo" className="rounded-full border border-white/20 px-5 py-3 font-semibold text-white">ACHEMA + GIFA Combo</Link>
              </div>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {[
                {to: "/trade-fair-tours/hannover-messe-2027-tour-from-india", label: "Hannover Messe 2027 · 5–8 Apr"},
                {to: "/trade-fair-tours/chinaplas-2027-shenzhen-tour-from-india", label: "CHINAPLAS 2027 · 13–16 Apr"},
                {to: "/trade-fair-tours/canton-fair-2027-tour-from-india", label: "Canton Fair 2027 · 15 Apr–5 May"},
                {to: "/trade-fair-tours/achema-2027-frankfurt-tour-from-india", label: "ACHEMA 2027 · 14–18 Jun"},
                {to: "/trade-fair-tours/gifa-2027-dusseldorf-tour-from-india", label: "GIFA 2027 · 21–25 Jun"},
                {to: "/trade-fair-tours/cphi-frankfurt-2027-tour-from-india", label: "CPHI Frankfurt 2027 · 9–11 Nov"},
                {to: "/visa/germany-schengen-business-visa-for-indians", label: "Germany Schengen Visa Guide"},
              ].map((item) => (
                <Link key={item.to} to={item.to} className="rounded-2xl bg-white/8 p-4 text-sm font-semibold text-white hover:bg-white/12 transition-colors">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* CPHI Frankfurt cluster */}
          <div className="mb-16 rounded-3xl bg-[#1A2B4A] p-8 text-white shadow-xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">Featured SEO cluster</p>
                <h2 className="mt-3 text-3xl font-bold">CPHI 2027 travel guides for Indian business travellers</h2>
                <p className="mt-4 text-sm leading-7 text-blue-100">
                  Explore our dedicated CPHI tour packages, CPHI 2027, Schengen visa, hotel, and business travel content built for pharma exhibition planning.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/cphi-tour-packages" className="rounded-full bg-[#D4AF37] px-5 py-3 font-semibold text-[#1A2B4A]">CPHI Tour Packages</Link>
                <Link to="/cphi-2027" className="rounded-full border border-white/20 px-5 py-3 font-semibold text-white">CPHI 2027</Link>
                <Link to="/trade-fair-tours/cphi-frankfurt-2027-tour-from-india" className="rounded-full border border-white/20 px-5 py-3 font-semibold text-white">CPHI Frankfurt 2027</Link>
              </div>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {supportSeoPages.slice(0, 6).map((post) => (
                <Link key={post.slug} to={`/guides/${post.slug}`} className="rounded-2xl bg-white/8 p-4 text-sm font-semibold text-white hover:bg-white/12">
                  {post.title}
                </Link>
              ))}
            </div>
          </div>

          {/* CHINAPLAS 2027 cluster */}
          <div className="mb-16 rounded-3xl bg-[#0D1F38] p-8 text-white shadow-xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">Featured SEO cluster</p>
                <h2 className="mt-3 text-3xl font-bold">CHINAPLAS 2027 travel guides for Indian plastics businesses</h2>
                <p className="mt-4 text-sm leading-7 text-blue-100">
                  Explore our dedicated CHINAPLAS 2027 tour packages, Shenzhen Bao&apos;an hotel guides, China M visa checklists, and Canton Fair combo resources.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/chinaplas-tour-packages" className="rounded-full bg-[#D4AF37] px-5 py-3 font-semibold text-[#1A2B4A]">CHINAPLAS Packages</Link>
                <Link to="/chinaplas-2027" className="rounded-full border border-white/20 px-5 py-3 font-semibold text-white">CHINAPLAS 2027</Link>
                <Link to="/chinaplas-shenzhen-tour-packages" className="rounded-full border border-white/20 px-5 py-3 font-semibold text-white">CHINAPLAS Shenzhen</Link>
              </div>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {chinaplasSupportSeoPages.slice(0, 6).map((post) => (
                <Link key={post.slug} to={`/guides/${post.slug}`} className="rounded-2xl bg-white/8 p-4 text-sm font-semibold text-white hover:bg-white/12">
                  {post.title}
                </Link>
              ))}
            </div>
          </div>

          <FairDirectory guides />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {blogPosts.map((post, index) => (
              <article
                key={index}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col md:flex-row"
              >
                <Link to={`/blog/${post.slug}`} className="md:w-2/5 relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#1A2B4A] text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                      {post.category}
                    </span>
                  </div>
                </Link>

                <div className="p-6 md:p-8 md:w-3/5 flex flex-col">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3 font-medium">
                    <span>{post.date}</span>
                    <span className="text-[#D4AF37]">•</span>
                    <span>By {post.author}</span>
                  </div>

                  <Link to={`/blog/${post.slug}`}>
                    <h2 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-[#D4AF37] transition-colors line-clamp-2 leading-tight">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="text-gray-600 mb-6 line-clamp-3 text-sm leading-relaxed">
                    {post.excerpt}
                  </p>

                  {post.aiInsight && (
                    <div className="bg-blue-50/50 border-l-4 border-[#D4AF37] p-4 mb-6 rounded-r-lg group-hover:bg-blue-50 transition-colors">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">✨</span>
                        <span className="text-[10px] font-bold text-[#1A2B4A] uppercase tracking-widest">AI Travel Insight</span>
                      </div>
                      <p className="text-xs text-[#1A2B4A]/80 italic leading-relaxed">
                        {post.aiInsight}
                      </p>
                    </div>
                  )}

                  <div className="mt-auto">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-[#1A2B4A] font-bold hover:text-[#D4AF37] transition-all group/link text-sm"
                    >
                      Read Full Article
                      <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
