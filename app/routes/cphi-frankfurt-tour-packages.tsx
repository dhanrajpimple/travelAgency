import type { Route } from "./+types/cphi-frankfurt-tour-packages";
import CphiLandingPage, { buildMainPageSchema } from "~/components/CphiLandingPage";
import { generateSEOTags } from "~/config/seo";
import { getMainSeoPageBySlug } from "~/data/cphiSeo";

const page = getMainSeoPageBySlug("/cphi-frankfurt-tour-packages")!;

export function meta({}: Route.MetaArgs) {
  return generateSEOTags({
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: `${page.keyword}, pharma exhibition, Frankfurt travel packages, Germany visa, business travel, pharma conference travel`,
    url: page.slug,
    type: "website",
  });
}

export default function RouteComponent() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildMainPageSchema(page)) }} />
      <CphiLandingPage page={page} />
    </>
  );
}
