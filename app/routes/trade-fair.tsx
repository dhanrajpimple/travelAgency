import { calendar, combo } from "~/data/tradeFair2027";
import React from 'react';
import Navigation from '~/componets/Navbar';
import Footer from '~/components/Footer';
import WhatsAppButton from '~/components/WhatsAppButton';
import { Link } from 'react-router';
import type { Route } from "./+types/trade-fair";
import { generateSEOTags } from "~/config/seo";

export function meta({}: Route.MetaArgs) {
  return generateSEOTags({
    title: "Trade Fair Travel Packages from India 2027 | Flexi Global Holidays",
    description: "Search 2027 trade fairs by city, sector or month. Compare Gulfood, CPHI, Canton Fair, CHINAPLAS and German exhibition packages from across India.",
    keywords: "trade fair travel packages from India, Hannover Messe 2027, CHINAPLAS 2027, CHINAPLAS tour package from India, Canton Fair 2027, ACHEMA Frankfurt 2027, GIFA Düsseldorf 2027, CPHI Frankfurt 2027, exhibition travel India, trade fair tour agent India, business trip Germany China from India",
    url: "/trade-fair",
    type: "website"
  });
}

export default function TradeFair() {
  const [query, setQuery] = React.useState("");
  const filteredFairs = calendar.filter(fair =>
    [fair.name, fair.city, fair.country, fair.sector, fair.dates].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <Navigation />
    <div className="min-h-screen py-16 bg-gradient-to-b from-gray-50 to-white">
    
      {/* Hero Section with Parallax Effect */}
      <section className="relative h-[500px] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80"
            alt="Trade Fair"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A2B4A]/95 via-[#1A2B4A]/80 to-[#0066CC]/70" />
        </div>
        
        <div className="relative h-full max-w-7xl mx-auto px-4 flex flex-col items-center justify-center text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Trade Fair Tours from India
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#FFD700] mt-2">
                2027
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-8 leading-relaxed">
              Plan exhibition travel from anywhere in India
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="flex items-center gap-2 text-white bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                <svg className="w-5 h-5 text-[#D4AF37]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"/>
                </svg>
                <span className="font-semibold">{calendar.length} events</span>
              </div>
              <div className="flex items-center gap-2 text-white bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                <svg className="w-5 h-5 text-[#D4AF37]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                </svg>
                <span className="font-semibold">Dubai, China and Germany</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-br from-[#0D1F38] to-[#1A2B4A]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D4AF37]">Coming in 2027</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white">2027 Trade Fair Tour Packages from India</h2>
            <label className="mx-auto mt-6 block max-w-lg text-left text-blue-100">
              Search by event, city, industry or month
              <input type="search" value={query} onChange={event => setQuery(event.target.value)}
                className="mt-2 w-full rounded-xl bg-white px-4 py-3 text-gray-900" placeholder="Try Dubai, pharma or June" />
            </label>
            <p role="status" className="mt-3 text-blue-100">{filteredFairs.length ? filteredFairs.length + " of " + calendar.length + " exhibitions" : "No matches. Try another city or clear the search."}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredFairs.map(fair => (
              <Link key={fair.path} to={fair.path} className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition-all hover:scale-[1.02]">
                <h3 className="text-xl font-bold text-white">{fair.name}</h3>
                <p className="mt-1 text-sm font-semibold text-[#D4AF37]">{fair.dates}</p>
                <p className="mt-2 text-sm text-blue-200">{fair.city}, {fair.country}</p>
                <p className="mt-1 text-xs text-blue-300">{fair.sector}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#D4AF37]">View package →</span>
              </Link>
            ))}
          </div>
          <nav aria-label="Exhibition itineraries" className="mt-8 flex flex-wrap justify-center gap-5 font-semibold text-amber-200 underline">
            <Link to="/trade-fair-tours-2027#departure-cities">Choose your departure city in India</Link>
            <Link to={combo}>Combine ACHEMA and GIFA</Link>
          </nav>
          <div className="mt-10 text-center">
            <Link to="/trade-fair-tours-2027" className="rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C9A634] px-8 py-4 font-bold text-[#1A2B4A] text-lg hover:shadow-lg transition-all">View All 2027 Trade Fair Tours →</Link>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">CPHI 2027 travel pages built for Indian pharma teams</h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              If your focus is CPHI 2027, use our dedicated pages for Frankfurt &amp; Europe packages, dates, visa guidance, hotel zones, business travel planning, and pharma conference travel support.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "CPHI Tour Packages",
                copy: "Package-first planning with flights, hotels, Schengen visa support, transfers, and CTA-led enquiry flow.",
                href: "/cphi-tour-packages",
              },
              {
                title: "CPHI Frankfurt 2027",
                copy: "Confirmed date-driven planning around the 9-11 November 2027 Frankfurt event window and business travel budgeting.",
                href: "/trade-fair-tours/cphi-frankfurt-2027-tour-from-india",
              },
              {
                title: "CPHI Travel Planning",
                copy: "Dedicated hotel zones, airport routing, venue access, and pharma exhibition travel guidance for 2027.",
                href: "/cphi-2027",
              },
            ].map((item) => (
              <Link key={item.href} to={item.href} className="rounded-3xl border border-gray-100 bg-gray-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-700">{item.copy}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[#0066CC]">Open page <span>→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">CHINAPLAS 2027 travel pages built for Indian plastics teams</h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Attending CHINAPLAS 2027 (13–16 April 2027) in Shenzhen? Explore our dedicated pages for Bao&apos;an hotels, China M visa guidance, Canton Fair extensions, and plastics industry travel planning.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "CHINAPLAS Tour Packages",
                copy: "Package-first planning with Bao'an hotels, China M visa support, airport transfers, and Canton Fair add-ons.",
                href: "/chinaplas-tour-packages",
              },
              {
                title: "CHINAPLAS Shenzhen Packages",
                copy: "Venue-focused Shenzhen stays along Metro Lines 12 & 20 with daily fairground transfers and Indian meals.",
                href: "/chinaplas-shenzhen-tour-packages",
              },
              {
                title: "CHINAPLAS 2027 Travel Planning",
                copy: "Confirmed 13–16 April 2027 roadmap covering Halls 1–20, budget bands, and 8 April pre-registration.",
                href: "/chinaplas-2027",
              },
            ].map((item) => (
              <Link key={item.href} to={item.href} className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-700">{item.copy}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[#0066CC]">Open page <span>→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-[#1A2B4A] to-[#0066CC]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Book With Us?
            </h2>
            <p className="text-xl text-gray-200">
              Complete trade fair travel solutions tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                ),
                title: "Best Service",
                description: "Quality packages with no hidden fees"
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                ),
                title: "Visa Assistance",
                description: "Complete visa support and documentation help"
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                ),
                title: "Hotel Bookings",
                description: "Premium accommodation near exhibition centers"
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                ),
                title: "24/7 Support",
                description: "Round-the-clock assistance during your trip"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all transform hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] rounded-full flex items-center justify-center mb-4 mx-auto">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {feature.icon}
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 text-center">{feature.title}</h3>
                <p className="text-gray-200 text-center">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-50 via-white to-blue-50 rounded-3xl p-12 shadow-xl text-center border border-blue-100">
            <div className="w-20 h-20 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
              Ready to Book Your Trade Fair Package?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Contact us for customized packages including flights, hotels, visa assistance, and exhibition registration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-[#D4AF37] to-[#C9A634] text-white px-10 py-4 rounded-xl hover:shadow-lg transition-all font-bold text-lg transform hover:scale-105 flex items-center justify-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Us Now
              </button>
              <button className="bg-white border-2 border-[#0066CC] text-[#0066CC] px-10 py-4 rounded-xl hover:bg-[#0066CC] hover:text-white transition-all font-bold text-lg transform hover:scale-105 flex items-center justify-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Get a Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>

     
    </div>
     <Footer />
     <WhatsAppButton />
    </>
  );
}
