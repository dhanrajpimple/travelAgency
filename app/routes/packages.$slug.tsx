import type { Route } from "./+types/packages.$slug";
import Navigation from "~/componets/Navbar";
import Footer from "~/components/Footer";
import WhatsAppButton from "~/components/WhatsAppButton";
import ImageLightbox from "~/components/ImageLightbox";
import { redirect, useParams, Link } from "react-router";
import { findPackage } from "~/data/packages";
import { useState } from "react";
import { generateSEOTags } from "~/config/seo";
import { departureCities, holidayGuides } from "~/data/holidayGuides";
import HolidayGuideSections from "~/components/HolidayGuideSections";

export function loader({ params }: Route.LoaderArgs) {
  const slug = params.slug.toLowerCase();
  const pkg = findPackage(slug);
  const target = pkg ? slug : `${slug}-tour-packages`;
  if (!pkg && !findPackage(target)) throw new Response("Package not found", { status: 404 });
  if (target !== params.slug) throw redirect(`/packages/${target}`, 301);
  return null;
}

export function meta({ params }: Route.MetaArgs) {
  const slug = params.slug || '';
  const pkg = slug ? (findPackage(slug) ?? null) : null;
  
  const guide = holidayGuides[slug];
  if (pkg && guide) {
    return generateSEOTags({
      title: `${guide.place} Tour Packages from Indore & Bhopal | Madhya Pradesh`,
      description: guide.description,
      keywords: guide.keywords,
      url: `/packages/${slug}`,
      type: "website",
      image: pkg.images[0],
      imageAlt: `${guide.place} tour packages`
    });
  }
  if (pkg) {
    const category = pkg.category === 'international' ? 'International' : 'India';
    return generateSEOTags({
      title: `${pkg.name} - ${category} Tour Package | Flexi Global Holidays`,
      description: `${pkg.shortDescription} Book ${pkg.name} with Flexi Global Holidays. ${pkg.duration} package including ${pkg.includes.slice(0, 3).join(', ')}. Best deals and expert travel planning.`,
      keywords: `${pkg.name.toLowerCase()}, ${category.toLowerCase()} tour packages, ${pkg.location.toLowerCase()} tour, ${pkg.duration} tour package, travel package, holiday package, ${pkg.category === 'international' ? 'international travel' : 'domestic travel'}`,
      url: `/packages/${slug}`,
      type: "website",
      image: pkg.images[0]
    });
  }
  
  return [];
}

export default function PackageDetail() {
  const { slug } = useParams();
  const pkg = slug ? (findPackage(slug) ?? null) : null;
  const guide = slug ? holidayGuides[slug] : undefined;
  const bookingLink = guide ? "#enquiry" : "/contact";
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!pkg) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4 text-gray-800">Package Not Found</h1>
            <p className="text-gray-600 mb-8">The package you're looking for doesn't exist.</p>
            <Link to="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Go to Home
            </Link>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <section className="pt-24 lg:pt-28 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm">
            <Link to="/" className="text-blue-600 hover:text-blue-700">Home</Link>
            <span className="mx-2 text-gray-500">/</span>
            <span className="text-gray-600">{pkg.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Image Gallery */}
              <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
                <div 
                  className="h-56 sm:h-96 bg-gradient-to-br from-blue-400 to-blue-600 relative cursor-pointer group"
                  onClick={() => {
                    setLightboxIndex(0);
                    setLightboxOpen(true);
                  }}
                >
                  <img fetchPriority="high"
                    src={pkg.images[0]} 
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 text-white font-semibold bg-black/50 px-4 py-2 rounded-lg transition-opacity">
                      Click to View Full Size
                    </span>
                  </div>
                </div>
                {pkg.images.length > 1 && (
                  <div className="grid grid-cols-3 gap-2 p-4">
                    {pkg.images.slice(1, 4).map((img, idx) => (
                      <div 
                        key={idx} 
                        className="h-24 bg-gray-200 rounded overflow-hidden cursor-pointer group relative"
                        onClick={() => {
                          setLightboxIndex(idx + 1);
                          setLightboxOpen(true);
                        }}
                      >
                        <img 
                          src={img} 
                          alt={`${pkg.name} ${idx + 2}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors"></div>
                      </div>
                    ))}
                    {pkg.images.length > 4 && (
                      <div 
                        className="h-24 bg-gray-300 rounded overflow-hidden cursor-pointer group relative flex items-center justify-center"
                        onClick={() => {
                          setLightboxIndex(0);
                          setLightboxOpen(true);
                        }}
                      >
                        <span className="text-gray-700 font-semibold group-hover:text-[#0066CC] transition-colors">
                          +{pkg.images.length - 4} More
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              {/* Package Info */}
              <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
                <h1 className="text-3xl font-bold mb-4 text-gray-800">{guide ? `${guide.place} Tour Packages from Indore and Bhopal` : pkg.name}</h1>
                <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-600">
                  <span className="flex items-center gap-2">
                    <span className="font-semibold">Duration:</span> {pkg.duration}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="font-semibold">Location:</span> {pkg.location}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="font-semibold">Best Time:</span> {pkg.bestTime}
                  </span>
                </div>
                
                {guide && <nav aria-label="Trip planning" className="mb-6 flex flex-wrap gap-2 text-sm font-semibold text-blue-800">
                  {guide.quote && <a href="#package-cost" className="rounded-full bg-blue-700 px-4 py-2 text-white hover:bg-blue-800">Cost and flights</a>}
                  <a href="#trip-types" className="rounded-full bg-blue-50 px-4 py-2 hover:bg-blue-100">Compare packages</a>
                  {departureCities.map(([id, city]) => <a key={id} href={`#from-${id}`} className="rounded-full bg-blue-50 px-4 py-2 hover:bg-blue-100">From {city}</a>)}
                </nav>}
                <p className="text-gray-700 mb-6 leading-relaxed">{pkg.shortDescription}</p>
                {guide && <p className="text-gray-700 mb-6 leading-relaxed">{guide.intro}</p>}
                
                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-4 text-gray-800">Highlights</h2>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {pkg.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 mt-1">✓</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-4 text-gray-800">What's Included</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {pkg.includes.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-700">
                        <span className="text-green-600">✓</span>
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h2 className="text-2xl font-bold mb-4 text-gray-800">What's Not Included</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {pkg.excludes.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-700">
                        <span className="text-red-600">✗</span>
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Read More Button */}
                <Link
                  to={guide ? "#enquiry" : `/packages/${pkg.slug}/details`}
                  className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  {guide ? "Request a custom quote →" : "Read More Details →"}
                </Link>
              </div>

              {/* Quick Itinerary Preview */}
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">{guide ? `Sample ${guide.place} itinerary (${pkg.duration})` : "Quick Itinerary Preview"}</h2>
                <div className="space-y-4">
                  {(guide ? pkg.itinerary : pkg.itinerary.slice(0, 3)).map((day, idx) => (
                    <div key={idx} className="border-l-4 border-blue-600 pl-4">
                      <h3 className="font-semibold text-gray-800">Day {day.day}: {day.title}</h3>
                      <p className="text-gray-600 text-sm mt-1">{day.description}</p>
                    </div>
                  ))}
                  {!guide && <Link
                    to={`/packages/${pkg.slug}/details`}
                    className="text-blue-600 hover:text-blue-700 font-semibold"
                  >
                    View Full Itinerary →
                  </Link>}
                </div>
              </div>
            </div>

            {/* Sidebar - Booking */}
            <div>
              <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Book Now</h3>
                <div className="space-y-4">
                  <div>
                    
                    <p className="text-sm text-gray-600">{pkg.minPax}</p>
                    <p className="text-sm text-gray-600 mt-2">{pkg.duration}</p>
                  </div>
                  
                  <div className="border-t pt-4">
                    <h4 className="font-semibold mb-3 text-gray-800">Package Includes:</h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      {pkg.includes.slice(0, 5).map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <span className="text-green-600">✓</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    to={bookingLink}
                    className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                  >
                    {guide?.quote ? "Request a custom quote" : "Book Now"}
                  </Link>
                  
                  <Link
                    to={guide?.quote ? "#package-cost" : bookingLink}
                    className="block w-full bg-gray-200 text-gray-800 text-center py-3 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
                  >
                    {guide?.quote ? "Flight and cost guide" : "Get Quote"}
                  </Link>

                  {!guide && <Link
                    to={`/packages/${pkg.slug}/details`}
                    className="block w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white text-center py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-colors font-semibold"
                  >
                    View Full Details
                  </Link>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {guide && <HolidayGuideSections key={pkg.slug} pkg={pkg} guide={guide} />}

      <ImageLightbox
        images={pkg.images}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        title={pkg.name}
      />

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
