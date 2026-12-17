import type { QA } from "~/data/holidayGuides";

export default function FaqList({ title, faqs }: { title: string; faqs: QA[] }) {
  return <section className="bg-white rounded-lg shadow-lg p-6 md:p-8">
    <h2 className="text-2xl font-bold mb-4 text-gray-800">{title}</h2>
    <div className="divide-y divide-gray-200">
      {faqs.map(([question, answer]) => <details key={question} className="py-4">
        <summary className="cursor-pointer font-semibold text-gray-800">{question}</summary>
        <p className="mt-2 max-w-3xl leading-relaxed text-gray-700">{answer}</p>
      </details>)}
    </div>
  </section>;
}

export function PageGraph({ graph }: { graph: object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />;
}

export const faqSchema = (faqs: QA[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } }))
});

export const breadcrumbSchema = (siteUrl: string, name: string, path: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], [name, path]].map(([label, url], index) => ({ "@type": "ListItem", position: index + 1, name: label, item: siteUrl + url }))
});
