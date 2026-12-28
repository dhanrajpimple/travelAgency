import { gulfood, pages } from "~/data/tradeFair2027";
import { CONFIG } from "~/config/constants";
import { packages } from "~/data/packages";
import { cityPages, holidayGuides } from "~/data/holidayGuides";
import { tripPages } from "~/data/tripPages";
import { blogPosts } from "~/data/blogData";
import { mainSeoPages, supportSeoPages } from "~/data/cphiSeo";
import { chinaplasMainSeoPages, chinaplasSupportSeoPages } from "~/data/chinaplasSeo";

export async function loader() {
  const siteUrl = CONFIG.SITE_URL.replace(/\/+$/, "");

  // Static routes with priorities
  const staticRoutes = [
    { path: "/", priority: "1.0", changefreq: "daily" },
    { path: "/about", priority: "0.8", changefreq: "monthly" },
    { path: "/contact", priority: "0.9", changefreq: "monthly" },
    { path: "/hotels", priority: "0.8", changefreq: "weekly" },
    { path: "/visa", priority: "0.8", changefreq: "weekly" },
    { path: gulfood.path, priority: "0.9", changefreq: "weekly", lastModified: "2026-12-23" },
    { path: "/trade-fair", priority: "0.8", changefreq: "weekly" },
    { path: "/trade-fair/cphi-china", priority: "0.95", changefreq: "weekly" },
    { path: "/cphi-package-tour-from-india", priority: "0.95", changefreq: "weekly" },
    { path: "/mice", priority: "0.7", changefreq: "monthly" },
    { path: "/blog", priority: "0.7", changefreq: "weekly" },
    { path: "/terms", priority: "0.5", changefreq: "monthly" },
    { path: "/pay-online", priority: "0.6", changefreq: "monthly" },
    { path: "/sitemap", priority: "0.4", changefreq: "monthly" },
  ];

  // Package routes
  const packageRoutes = packages.map(pkg => ({
    path: `/packages/${pkg.slug}`,
    ...(holidayGuides[pkg.slug] && { lastModified: ["malaysia-tour-packages", "sri-lanka-tour-packages"].includes(pkg.slug) ? "2026-12-27" : "2026-12-23" }),
    priority: holidayGuides[pkg.slug] ? "0.95" : "0.8",
    changefreq: "weekly"
  }));

  // Package detail routes
  const packageDetailRoutes = packages.filter(pkg => !holidayGuides[pkg.slug]).map(pkg => ({
    path: `/packages/${pkg.slug}/details`,
    priority: "0.7",
    changefreq: "weekly"
  }));

  // Blog post routes
  const blogRoutes = blogPosts.map(post => ({
    path: `/blog/${post.slug}`,
    lastModified: post.updated,
    priority: "0.6",
    changefreq: "monthly"
  }));

  const cphiGuideRoutes = supportSeoPages.map((page) => ({
    path: `/guides/${page.slug}`,
    lastModified: page.updated,
    priority: "0.8",
    changefreq: "weekly",
  }));

  const cphiLandingRoutes = mainSeoPages.map((page) => ({
    path: page.slug,
    priority: "0.9",
    changefreq: "weekly",
  }));

  const chinaplasGuideRoutes = chinaplasSupportSeoPages.map((page) => ({
    path: `/guides/${page.slug}`,
    priority: "0.8",
    changefreq: "weekly",
  }));

  const chinaplasLandingRoutes = chinaplasMainSeoPages.map((page) => ({
    path: page.slug,
    priority: "0.9",
    changefreq: "weekly",
  }));

  // Combine all routes
  const allRoutes = [
    ...staticRoutes,
    ...pages.map(({ path, kind, event }) => ({
      path,
      priority: kind === "hub" || kind === "event" ? "0.95" : kind === "combo" || kind === "visa" ? "0.9" : "0.8",
      changefreq: "weekly",
      lastModified: event?.published ?? (event || kind === "combo" ? "2026-11-27" : "2026-12-17")
    })),
    ...cityPages.map(({ path, id }) => ({ path, priority: "0.9", changefreq: "weekly", lastModified: ["indore", "bhopal", "madhya-pradesh"].includes(id) ? "2026-12-27" : "2026-12-23" })),
    ...tripPages.map(({ path }) => ({ path, priority: "0.9", changefreq: "weekly", lastModified: "2026-12-27" })),
    ...cphiLandingRoutes,
    ...chinaplasLandingRoutes,
    ...packageRoutes,
    ...packageDetailRoutes,
    ...blogRoutes,
    ...cphiGuideRoutes,
    ...chinaplasGuideRoutes,
  ];

  // Generate XML
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${allRoutes.map(route => {
    const url = route.path === "/" ? `${siteUrl}/` : `${siteUrl}${route.path}`;
    return `  <url>
    <loc>${url}</loc>${"lastModified" in route && route.lastModified ? "\n    <lastmod>" + route.lastModified + "</lastmod>" : ""}
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`;
  }).join('\n')}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

