import type { Route } from "./+types/chinaplas-tour-packages";
import ChinaplasLandingPage, { buildChinaplasMainPageSchema } from "~/components/ChinaplasLandingPage";
import { generateSEOTags } from "~/config/seo";
import { getChinaplasMainSeoPageBySlug } from "~/data/chinaplasSeo";

const page = getChinaplasMainSeoPageBySlug("/chinaplas-tour-packages")!;

export function meta({}: Route.MetaArgs) {
  return generateSEOTags({
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: `${page.keyword}, CHINAPLAS 2027 tour package from India, plastics and rubber exhibition Shenzhen, China business visa, Canton Fair combined tour`,
    url: page.slug,
    type: "website",
  });
}

export default function RouteComponent() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildChinaplasMainPageSchema(page)) }} />
      <ChinaplasLandingPage page={page} />
    </>
  );
}
