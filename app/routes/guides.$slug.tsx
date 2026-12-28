import type { Route } from "./+types/guides.$slug";
import { useParams, redirect } from "react-router";
import CphiSupportPage, { buildSupportPageSchema } from "~/components/CphiSupportPage";
import ChinaplasSupportPage, { buildChinaplasSupportPageSchema } from "~/components/ChinaplasSupportPage";
import { generateSEOTags } from "~/config/seo";
import { getSupportSeoPageBySlug } from "~/data/cphiSeo";
import { getChinaplasSupportSeoPageBySlug } from "~/data/chinaplasSeo";
import { guideRedirects } from "~/data/yearRedirects";

export function loader({ params }: Route.LoaderArgs) {
  const target = guideRedirects[params.slug];
  if (target) throw redirect(`/guides/${target}`, 301);
  if (!getSupportSeoPageBySlug(params.slug) && !getChinaplasSupportSeoPageBySlug(params.slug)) {
    throw new Response("Guide not found", { status: 404 });
  }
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

  return null;
}
