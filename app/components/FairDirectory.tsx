import { Link } from "react-router";
import { exhibitions, eventPath, guidePath, planningGuidePath, hub } from "~/data/tradeFair2027";

export default function FairDirectory({guides = false, country}: {guides?: boolean; country?: string}) {
  return <section className="max-w-7xl mx-auto px-4 py-10">
    <h2 className="text-3xl font-bold mb-6 text-[#1A2B4A]">{guides ? "2027 exhibition visitor guides" : "2027 exhibition travel packages"}</h2>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {exhibitions.filter(event => !country || event.country === country).map(event =>
        <div key={event.slug} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg"><Link to={guides ? guidePath(event) : eventPath(event)} className="block">
          <span className="text-sm text-gray-600">{event.dates} · {event.city}</span>
          <h3 className="mt-2 font-bold text-lg text-[#1A2B4A]">{guides ? event.guide : event.name}</h3>
          <p className="mt-2 text-gray-600">{event.sector}</p>
        </Link>{guides && <Link className="mt-3 block text-sm font-semibold text-[#0066CC]" to={planningGuidePath(event)}>{event.secondGuide} →</Link>}</div>)}
    </div>
    <Link className="mt-5 inline-block font-semibold text-[#0066CC]" to={hub}>All 2027 trade fair tours →</Link>
  </section>;
}
