import { mainSeoPages, supportSeoPages } from "~/data/cphiSeo";
import { chinaplasMainSeoPages, chinaplasSupportSeoPages } from "~/data/chinaplasSeo";
import { cityPages } from "~/data/holidayGuides";
import { tripPages } from "~/data/tripPages";
import type { Route } from "./+types/sitemap";
import Navigation from "~/componets/Navbar";
import Footer from "~/components/Footer";
import WhatsAppButton from "~/components/WhatsAppButton";
import { Link } from "react-router";
import { generateSEOTags } from "~/config/seo";
import { packages } from "~/data/packages";
import { gulfood, pages } from "~/data/tradeFair2027";
import { blogPosts } from "~/data/blogData";

export function meta({}: Route.MetaArgs) {
  return generateSEOTags({
    title: "Sitemap - Site Map | Flexi Global Holidays",
    description: "Browse the complete sitemap of Flexi Global Holidays website. Find all pages, tour packages, services, and travel information in one place.",
    keywords: "sitemap, site map, website navigation, travel agency sitemap",
    url: "/sitemap",
    type: "website"
  });
}

export default function Sitemap() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">Sitemap</h1>
          
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">Main Pages</h2>
              <ul className="space-y-2">
                <li><Link to="/" className="text-blue-600 hover:text-blue-700">Home</Link></li>
                <li><Link to="/about" className="text-blue-600 hover:text-blue-700">About</Link></li>
                <li><Link to="/contact" className="text-blue-600 hover:text-blue-700">Contact</Link></li>
                <li><Link to="/blog" className="text-blue-600 hover:text-blue-700">Blog</Link></li>
                <li><Link to="/terms" className="text-blue-600 hover:text-blue-700">Terms of Use</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">2027 Trade Fair Tours &amp; Visa Guides</h2>
              <ul className="space-y-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {pages.filter(p => p.kind !== "city").map(p => (
                  <li key={p.path}>
                    <Link to={p.path} className="text-blue-600 hover:text-blue-700 hover:underline transition-colors">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <h3 className="text-lg font-semibold mt-6 mb-3 text-gray-700">CPHI and CHINAPLAS travel guides</h3>
              <ul className="grid gap-3 sm:grid-cols-2 text-blue-700">
                <li><Link to="/cphi-package-tour-from-india">CPHI package tour from India</Link></li>
                <li><Link to={gulfood.path}>Gulfood Dubai 2027</Link></li>
                <li><Link to="/trade-fair/cphi-china">CPHI and PMEC China in Shanghai</Link></li>
                {[...mainSeoPages, ...chinaplasMainSeoPages].map(page =>
                  <li key={page.slug}><Link to={page.slug}>{page.title}</Link></li>
                )}
                {[...supportSeoPages, ...chinaplasSupportSeoPages].map(page =>
                  <li key={page.slug}><Link to={`/guides/${page.slug}`}>{page.title}</Link></li>
                )}
              </ul>
              <h3 className="text-lg font-semibold mt-6 mb-3 text-gray-700">Tours by departure city</h3>
              <ul className="space-y-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                {pages.filter(p => p.kind === "city").map(p => (
                  <li key={p.path}>
                    <Link to={p.path} className="text-blue-600 hover:text-blue-700 hover:underline transition-colors text-sm">
                      From {p.city}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">Blog Articles</h2>
              <ul className="space-y-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {blogPosts.map(post => (
                  <li key={post.slug}>
                    <Link to={`/blog/${post.slug}`} className="text-blue-600 hover:text-blue-700 hover:underline transition-colors text-sm">
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">Services</h2>
              <ul className="space-y-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <li><Link to="/hotels" className="text-blue-600 hover:text-blue-700 hover:underline transition-colors">Hotels Booking</Link></li>
                <li><Link to="/visa" className="text-blue-600 hover:text-blue-700 hover:underline transition-colors">Visa Services</Link></li>
                <li><Link to="/trade-fair" className="text-blue-600 hover:text-blue-700 hover:underline transition-colors">Trade Fair Packages</Link></li>
                <li><Link to="/mice" className="text-blue-600 hover:text-blue-700 hover:underline transition-colors">MICE Services</Link></li>
                <li><Link to="/pay-online" className="text-blue-600 hover:text-blue-700 hover:underline transition-colors">Pay Online</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">Tour Packages by City</h2>
              <ul className="space-y-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {tripPages.map(page => <li key={page.path}><Link to={page.path} className="text-blue-600 hover:text-blue-700 hover:underline transition-colors">{page.label}</Link></li>)}
                {cityPages.map(page => <li key={page.path}><Link to={page.path} className="text-blue-600 hover:text-blue-700 hover:underline transition-colors">Tour packages from {page.city}</Link></li>)}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">India Tour Packages</h2>
              <ul className="space-y-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {packages
                  .filter(pkg => pkg.category === 'india')
                  .map(pkg => (
                    <li key={pkg.id}>
                      <Link 
                        to={`/packages/${pkg.slug}`} 
                        className="text-blue-600 hover:text-blue-700 hover:underline transition-colors"
                      >
                        {pkg.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-gray-800">International Tour Packages</h2>
              <ul className="space-y-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {packages
                  .filter(pkg => pkg.category === 'international')
                  .map(pkg => (
                    <li key={pkg.id}>
                      <Link 
                        to={`/packages/${pkg.slug}`} 
                        className="text-blue-600 hover:text-blue-700 hover:underline transition-colors"
                      >
                        {pkg.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

