import type { Route } from "./+types/chinaplas-shenzhen-tour-packages";
import ChinaplasLandingPage, { buildChinaplasMainPageSchema } from "~/components/ChinaplasLandingPage";
import { generateSEOTags } from "~/config/seo";
import { getChinaplasMainSeoPageBySlug } from "~/data/chinaplasSeo";

const page = getChinaplasMainSeoPageBySlug("/chinaplas-shenzhen-tour-packages")!;

export function meta({}: Route.MetaArgs) {
  return generateSEOTags({
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: `${page.keyword}, CHINAPLAS Shenzhen tour package, hotels near Shenzhen World, Bao'an hotels CHINAPLAS, Shenzhen exhibition travel from India`,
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
