import type { Route } from "./+types/guides.$slug";
import { Link, useParams, redirect } from "react-router";
import CphiSupportPage, { buildSupportPageSchema } from "~/components/CphiSupportPage";
import ChinaplasSupportPage, { buildChinaplasSupportPageSchema } from "~/components/ChinaplasSupportPage";
import Footer from "~/components/Footer";
import Navigation from "~/componets/Navbar";
import { generateSEOTags } from "~/config/seo";
import { getSupportSeoPageBySlug } from "~/data/cphiSeo";
import { getChinaplasSupportSeoPageBySlug } from "~/data/chinaplasSeo";
import { guideRedirects } from "~/data/yearRedirects";

export function loader({ params }: Route.LoaderArgs) {
  const target = guideRedirects[params.slug];
  if (target) throw redirect(`/guides/${target}`, 301);
  return null;
}

export function meta({ params }: Route.MetaArgs) {
  const cphiPage = getSupportSeoPageBySlug(params.slug || "");
  if (cphiPage) {
    return generateSEOTags({
      title: cphiPage.metaTitle,
      description: cphiPage.metaDescription,
      keywords: `${cphiPage.keyword}, pharma exhibition, Frankfurt travel packages, Germany visa, business travel`,
      url: `/guides/${cphiPage.slug}`,
      type: "article",
    });
  }

  const chinaplasPage = getChinaplasSupportSeoPageBySlug(params.slug || "");
  if (chinaplasPage) {
    return generateSEOTags({
      title: chinaplasPage.metaTitle,
      description: chinaplasPage.metaDescription,
      keywords: `${chinaplasPage.keyword}, CHINAPLAS 2027, Shenzhen plastics exhibition, China M visa, business travel from India`,
      url: `/guides/${chinaplasPage.slug}`,
      type: "article",
    });
  }

  return generateSEOTags({
    title: "Trade Fair Guide | Flexi Global Holidays",
    description: "Trade fair travel guide for CPHI, CHINAPLAS, and business travel from India.",
    url: `/guides/${params.slug || ""}`,
    type: "article",
  });
}

export default function GuideRoute() {
  const { slug } = useParams();
  const cphiPage = getSupportSeoPageBySlug(slug || "");
  const chinaplasPage = cphiPage ? undefined : getChinaplasSupportSeoPageBySlug(slug || "");

  if (cphiPage) {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSupportPageSchema(cphiPage)) }} />
        <CphiSupportPage page={cphiPage} />
      </>
    );
  }

  if (chinaplasPage) {
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildChinaplasSupportPageSchema(chinaplasPage)) }} />
        <ChinaplasSupportPage page={chinaplasPage} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="text-4xl font-bold text-gray-900">Guide not found</h1>
        <p className="mt-4 text-gray-600">The guide you requested is not available.</p>
        <Link to="/blog" className="mt-8 inline-block rounded-full bg-[#D4AF37] px-6 py-3 font-semibold text-[#1A2B4A]">
          Back to Blog
        </Link>
      </main>
      <Footer />
    </div>
  );
}
