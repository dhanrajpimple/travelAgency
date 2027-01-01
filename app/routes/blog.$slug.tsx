import type { Route } from "./+types/blog.$slug";
import Navigation from "~/componets/Navbar";
import Footer from "~/components/Footer";
import WhatsAppButton from "~/components/WhatsAppButton";
import { useParams, Link, redirect } from "react-router";
import { generateSEOTags } from "~/config/seo";
import { holidayGuides } from "~/data/holidayGuides";
import { blogPosts } from "~/data/blogData";
import { CONFIG } from "~/config/constants";
import { blogRedirects } from "~/data/yearRedirects";

export function loader({ params }: Route.LoaderArgs) {
  const target = blogRedirects[params.slug];
  if (target) throw redirect(`/blog/${target}`, 301);
  if (!blogPosts.some(post => post.slug === params.slug)) {
    throw new Response("Post not found", { status: 404 });
  }
  return null;
}

export function meta({ params }: Route.MetaArgs) {
  const slug = params.slug || '';
  const post = blogPosts.find(p => p.slug === slug);

  if (post) {
    // Convert date string to ISO format for publishedTime
    let publishedDate = new Date().toISOString();
    try {
      publishedDate = new Date(post.date).toISOString();
    } catch (e) { }

    return generateSEOTags({
      title: `${post.title} | Travel Blog - Flexi Global Holidays`,
      description: post.excerpt,
      keywords: `travel blog, ${post.title.toLowerCase()}, travel tips, travel guide, travel advice, ${slug.replace(/-/g, ', ')}, Indian travel agency, best travel deals, holiday packages India, international tour packages, domestic tour packages`,
      url: `/blog/${slug}`,
      type: "article",
      image: post.image,
      publishedTime: publishedDate,
      modifiedTime: post.updated
    });
  }

  return generateSEOTags({
    title: "Travel Blog Post - Flexi Global Holidays",
    description: "Read travel tips, guides, and stories from Flexi Global Holidays travel blog.",
    keywords: "travel blog, travel tips, travel guides, travel stories",
    url: `/blog/${slug}`,
    type: "article"
  });
}

// Words too common in slugs to show that two posts share a topic
const commonWords = new Set("2027 a and best booking business companies for from guide in india indian planning the to tour travel trip visitor with".split(" "));
const topicWords = (slug: string) => slug.split("-").filter(word => !commonWords.has(word));

function relatedPosts(slug: string) {
  const topic = topicWords(slug);
  return blogPosts
    .filter(item => item.slug !== slug)
    .map(item => ({ item, score: topicWords(item.slug).filter(word => topic.includes(word)).length }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ item }) => item);
}

// Post content is plain text. "## Heading" lines and short lines ending in a colon become headings.
function PostContent({ content }: { content: string }) {
  const blocks: { heading: boolean; text: string }[] = [];
  for (const line of content.split("\n")) {
    const heading = line.startsWith("## ") || (line.length <= 60 && /^[A-Z].*:$/.test(line));
    const last = blocks[blocks.length - 1];
    if (heading) blocks.push({ heading, text: line.replace(/^## |:$/g, "") });
    else if (last && !last.heading) last.text += "\n" + line;
    else blocks.push({ heading, text: line });
  }
  return blocks.map(({ heading, text }, index) => heading
    ? <h2 key={index} className="mt-8 mb-3 text-2xl font-bold text-gray-900">{text}</h2>
    : text.trim() && <div key={index} className="whitespace-pre-wrap text-gray-700 leading-relaxed">{text.trim()}</div>);
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) return null;

  const publishedDate = new Date(post.date).toISOString();
  const related = relatedPosts(post.slug);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: new URL(post.image, CONFIG.SITE_URL).href,
    datePublished: publishedDate,
    dateModified: post.updated ?? publishedDate,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Flexi Global Holidays",
      logo: {
        "@type": "ImageObject",
        url: `${CONFIG.SITE_URL}/logo.png`,
      },
    },
    mainEntityOfPage: `${CONFIG.SITE_URL}/blog/${post.slug}`,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <main className="py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <nav className="mb-8 text-sm font-medium">
            <Link to="/blog" className="text-[#D4AF37] hover:underline">Blog</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-600 truncate inline-block max-w-[200px] align-bottom">{post.title}</span>
          </nav>

          <header className="mb-10 text-center">
            <span className="bg-[#1A2B4A] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-4 inline-block">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center justify-center gap-4 text-gray-500 text-sm">
              <span>{post.date}</span>
              <span>•</span>
              <span>By {post.author}</span>
            </div>
          </header>

          <div className="mb-12 rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-[300px] md:h-[500px] object-cover"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8">
              <article className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100 prose prose-lg max-w-none">
                <PostContent content={post.content} />
              </article>
              {post.slug === "best-international-tour-packages-from-india" && (
                <section className="mt-8 rounded-xl bg-blue-50 p-6">
                  <h2 className="text-xl font-bold text-gray-900">International holidays from Madhya Pradesh</h2>
                  <p className="my-3 text-gray-700">Compare flight connections from <Link className="text-blue-700 underline" to="/international-tour-packages-from-indore">Indore</Link> or <Link className="text-blue-700 underline" to="/international-tour-packages-from-bhopal">Bhopal</Link>, then check what each itinerary includes.</p>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {Object.entries(holidayGuides).filter(([, guide]) => guide.place !== "Goa").map(([slug, guide]) =>
                      <li key={slug}><Link className="font-semibold text-blue-700 hover:underline" to={`/packages/${slug}#package-cost`}>{guide.place} package costs and flights</Link></li>
                    )}
                  </ul>
                </section>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-8">
              {post.aiInsight && (
                <div className="bg-gradient-to-br from-[#1A2B4A] to-[#2A3B5A] text-white rounded-3xl p-6 shadow-xl border border-white/10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <span className="text-6xl">✨</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <span>✨</span> AI Smart Tip
                  </h3>
                  <p className="text-blue-100 text-sm leading-relaxed italic">
                    "{post.aiInsight}"
                  </p>
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <p className="text-[10px] text-white/50 uppercase tracking-widest font-bold">
                      Powered by Global Insights AI
                    </p>
                  </div>
                </div>
              )}

              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold mb-4 text-gray-900">Need a Quote?</h3>
                <p className="text-sm text-gray-600 mb-6">
                  Inspired by this story? Let us help you plan your next trip!
                </p>
                <Link
                  to="/contact"
                  className="block w-full bg-[#D4AF37] text-white text-center py-4 rounded-xl font-bold hover:bg-[#B1922D] transition-colors shadow-lg shadow-[#D4AF37]/20"
                >
                  Get Free Consultation
                </Link>
              </div>

              {post.relatedRoute && post.relatedLabel && (
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold mb-4 text-gray-900">Related Service</h3>
                  <p className="text-sm text-gray-600 mb-6">
                    Explore the dedicated travel support page connected to this article.
                  </p>
                  <Link
                    to={post.relatedRoute}
                    className="block w-full bg-[#1A2B4A] text-white text-center py-4 rounded-xl font-bold hover:bg-[#243554] transition-colors"
                  >
                    {post.relatedLabel}
                  </Link>
                </div>
              )}
            </aside>
          </div>

          {related.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold text-gray-900">Related articles</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {related.map(item => (
                  <Link key={item.slug} to={`/blog/${item.slug}`} className="rounded-2xl border border-gray-100 bg-white p-5 font-semibold text-[#1A2B4A] hover:border-[#D4AF37]">
                    {item.title}
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="mt-16 text-center">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[#1A2B4A] font-bold hover:text-[#D4AF37] transition-all group"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span>
              Back to all articles
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
