import { CONFIG } from "~/config/constants";

export async function loader() {
  const siteUrl = CONFIG.SITE_URL.replace(/\/+$/, "");

  const robotsTxt = `User-agent: *
Allow: /

# Search and user-requested retrieval
User-agent: Googlebot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: YouBot
Allow: /

# Keep the site's existing permissions for other agents
User-agent: Google-Extended
User-agent: GPTBot
User-agent: Claude-Web
User-agent: FacebookBot
Allow: /

# Block some aggressive/useless crawlers
User-agent: CCBot
Disallow: /

User-agent: MJ12bot
Disallow: /

User-agent: PetalBot
Disallow: /

# Sitemap location
Sitemap: ${siteUrl}/sitemap.xml
`;

  return new Response(robotsTxt, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400"
    }
  });
}

