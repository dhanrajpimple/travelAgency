import { Link } from "react-router";
import { cityPages, featuredGuides, holidayGuides } from "~/data/holidayGuides";
import { tripPages } from "~/data/tripPages";
import { getPackageBySlug } from "~/data/packages";

export default function PopularTourLinks({ heading = "Tour packages from Madhya Pradesh", city }: { heading?: string; city?: string }) {
  return <section className="py-10 md:py-14 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">{heading}</h2>
      {!city && <p className="mb-6 text-gray-700">
        Compare holidays from Indore and Bhopal, or <Link to="/tour-packages-from-madhya-pradesh#departures" className="font-semibold text-blue-700 underline">plan from another city in Madhya Pradesh</Link>. Departures from Delhi and Mumbai are also available.
      </p>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(city ? holidayGuides : featuredGuides).map(([slug, guide]) => {
          const pkg = getPackageBySlug(slug);
          return <Link key={slug} to={`/packages/${slug}`} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
            {pkg && <img src={pkg.images[0].replace("w=1200", "w=600")} alt={`${guide.place} tour package`} loading="lazy" className="h-40 w-full object-cover" />}
            <div className="p-4">
              <h3 className="font-bold text-lg text-gray-800">{guide.place} tour package{city && ` from ${city}`}</h3>
              <p className="my-2 text-sm leading-relaxed text-gray-700">{city === "Madhya Pradesh" ? guide.quote.route : guide.summary}</p>
              <p className="mt-1 text-sm text-gray-600">{pkg?.duration} · Best time: {pkg?.bestTime}</p>
            </div>
          </Link>;
        })}
      </div>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
        {tripPages.map(page => <Link key={page.path} to={page.path} className="font-semibold text-blue-600 hover:text-blue-700">{page.label} →</Link>)}
        {cityPages.filter(page => page.city !== city).map(page => <Link key={page.path} to={page.path} className="font-semibold text-blue-600 hover:text-blue-700">Tours from {page.city} →</Link>)}
      </div>
    </div>
  </section>;
}
