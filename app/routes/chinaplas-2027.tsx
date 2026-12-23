import type { Route } from "./+types/chinaplas-2027";
import ChinaplasLandingPage, { buildChinaplasMainPageSchema } from "~/components/ChinaplasLandingPage";
import { generateSEOTags } from "~/config/seo";
import { getChinaplasMainSeoPageBySlug } from "~/data/chinaplasSeo";

const page = getChinaplasMainSeoPageBySlug("/chinaplas-2027")!;

export function meta({}: Route.MetaArgs) {
  return generateSEOTags({
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: `${page.keyword}, CHINAPLAS 2027 Shenzhen, plastics exhibition China 2027, China M visa, Shenzhen World Exhibition and Convention Center, CHINAPLAS tour from India`,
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
