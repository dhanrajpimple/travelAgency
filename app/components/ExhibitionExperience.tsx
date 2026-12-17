import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, CalendarDays, MapPin, Clock, Users, Shield, Globe, CheckCircle, X } from "lucide-react";
import { CONFIG } from "~/config/constants";
import { combo, eventPath, guidePath, hub, planningGuidePath, visaPath, type Exhibition } from "~/data/tradeFair2027";
import FloatingEnquiryWidget from "./FloatingEnquiryWidget";
import TripEnquiryForm from "./TripEnquiryForm";

const gold = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 font-bold text-[#14243c] hover:bg-[#e6c65b] transition-colors";
const frame = "mx-auto w-full max-w-6xl px-4 sm:px-8 md:px-16";
const heading = "text-2xl font-bold text-[#1A2B4A] sm:text-4xl";
const subheading = "text-xl font-bold text-[#1A2B4A] sm:text-2xl";

type Props = {event: Exhibition; path: string; title: string; article: boolean; planning: boolean; faq: string[][]};

export default function ExhibitionExperience({event, path, title, article, planning, faq}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [enquiry, setEnquiry] = useState<{ option?: string } | null>(null);
  const close = useCallback(() => dialog.current?.close(), []);
  const finished = useCallback(() => {
    const analytics = window as Window & {gtag?: (...args: unknown[]) => void};
    analytics.gtag?.("event", "generate_lead", {exhibition: event.slug});
    close();
  }, [close,event.slug]);
  useEffect(() => {
    if (!enquiry) return;
    dialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [enquiry]);
  const open = (option?: string) => setEnquiry({option});
  const sections = planning ? event.secondSections : event.sections;
  const message = "Hello, I would like a travel quote for "+event.name+".";
  const guides = [[guidePath(event),event.guide],[planningGuidePath(event),event.secondGuide]];
  const visaCountry = event.country;
  const visaLink = visaPath(visaCountry);
  const useFaqs = event.faqs && event.faqs.length > 0 ? event.faqs : faq;

  return <>
    <main className="bg-white text-[#1A2B4A] [overflow-wrap:anywhere]">
      {/* Hero Section */}
      <header className={"relative isolate grid items-center overflow-hidden bg-[#14243c] text-white "+(article?"min-h-[44svh]":"min-h-[72svh]")}>
        <img src={event.heroImage} alt={event.name + " exhibition venue"} fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover"/>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101e33]/95 via-[#13283d]/80 to-[#11263d]/45"/>
        <div className={frame+" py-16 sm:py-24"}>
          <p className="mb-4 font-semibold text-[#f2cf61]">{event.dates} · {event.city}, {event.country}</p>
          <h1 className="max-w-4xl text-balance text-[clamp(2rem,5.5vw,4.75rem)] font-bold leading-[1.08] text-white">{title}</h1>
          <p className="my-6 max-w-2xl text-base leading-relaxed text-blue-50 sm:text-xl">{article ? (planning?event.secondDescription:event.sector) : (event.shortIntro || event.intro)}</p>
          <div className="flex flex-wrap gap-3">
            <button id="enquiry" className={gold} onClick={()=>open()}>Get custom quote <ArrowRight size={17}/></button>
            <a className="rounded-full border border-white px-6 py-3 font-semibold text-white hover:bg-white/10 transition-colors" href={"https://wa.me/"+CONFIG.WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)}>WhatsApp now</a>
          </div>
        </div>
        {event.heroCredit && <a href={event.heroCredit.url} rel="noopener noreferrer" className="absolute bottom-16 left-4 text-xs text-white/80 underline md:bottom-3">{event.heroCredit.text}</a>}
      </header>

      {/* Breadcrumb */}
      <div className={frame+" py-6 text-sm"}>
        <Link to="/" className="underline">Home</Link> / <Link to="/trade-fair" className="underline">Trade fairs</Link> / <Link to={hub} className="underline">2027 tours</Link> / {article ? <Link to={eventPath(event)} className="underline">{event.name}</Link> : <span>{event.name}</span>}
      </div>


      {article ? <article className={frame+" grid gap-8 pb-12 lg:grid-cols-[15rem_minmax(0,1fr)]"}>
        <nav aria-label="Article contents" className="self-start rounded-2xl bg-gray-50 p-5 lg:sticky lg:top-24"><h2 className="mb-3 font-bold">In this guide</h2>{sections.map(([name],i)=><a className="block border-l-2 border-[#D4AF37] py-2 pl-3 text-sm" key={name} href={"#section-"+i}>{name}</a>)}</nav>
        <div className="max-w-prose"><p className="mb-6 text-sm text-gray-600">Flexi Global Holidays · {event.lastVerified || "24 November 2026"}</p>{sections.map(([name,body],i)=><section key={name} id={"section-"+i} className="mb-9 scroll-mt-24"><h2 className="mb-3 text-2xl font-bold">{name}</h2><p className="leading-8 text-gray-700">{body}</p></section>)}<Link to={eventPath(event)} className="font-bold text-[#0066CC]">See the {event.name} package →</Link></div>
      </article> : <>

        {/* Key Facts Table */}
        <section className={frame+" pb-8 pt-2"}>
          <h2 className={heading}>Exhibition Details — {event.name}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-200">
              <div className="space-y-4">
                <div className="flex gap-3 items-start"><CalendarDays className="shrink-0 text-[#D4AF37]" size={22}/><div><p className="font-semibold">Dates</p><p className="text-gray-700">{event.dates}</p>{event.hours && <p className="text-sm text-gray-500">{event.hours}</p>}</div></div>
                <div className="flex gap-3 items-start"><MapPin className="shrink-0 text-[#D4AF37]" size={22}/><div><p className="font-semibold">Venue</p><p className="text-gray-700">{event.venue}, {event.city}</p>{event.venueAddress && <p className="text-sm text-gray-500">{event.venueAddress}</p>}</div></div>
                <div className="flex gap-3 items-start"><Globe className="shrink-0 text-[#D4AF37]" size={22}/><div><p className="font-semibold">Sector</p><p className="text-gray-700">{event.sector}</p></div></div>
                <div className="flex gap-3 items-start"><Users className="shrink-0 text-[#D4AF37]" size={22}/><div><p className="font-semibold">Organiser</p><p className="text-gray-700">{event.organiser}</p></div></div>
              </div>
              <a className="mt-5 inline-flex items-center gap-2 font-semibold text-[#0066CC]" href={event.registration} rel="noopener noreferrer">Visitor registration ↗</a>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-[#1A2B4A] to-[#2A3B5A] p-6 text-white shadow-sm">
              <h3 className="text-lg font-bold text-[#f2cf61] mb-4">Quick Stats</h3>
              <div className="space-y-3 text-sm">
                {event.scale && <p>📊 {event.scale}</p>}
                {event.partnerCountry && <p>🤝 Partner country: {event.partnerCountry}</p>}
                {event.colocated && <p>🔗 {event.colocated}</p>}
                {event.frequency && <p>🔄 {event.frequency}</p>}
                {event.hallCount && <p>🏛️ {event.hallCount}</p>}
                {event.edition && <p>📋 {event.edition}</p>}
                {event.expectedAttendance && <p>👥 {event.expectedAttendance}</p>}
                {event.nextEdition && <p>📅 Next edition: {event.nextEdition}</p>}
                {event.newZones && <p>🆕 {event.newZones}</p>}
              </div>
              <p className="mt-4 text-xs text-blue-200">Source: <a className="underline" href={event.source} rel="noopener noreferrer">Official site</a></p>
            </div>
          </div>
        </section>

        {/* What is this event — long form intro for SEO */}
        <section className="bg-gray-50">
          <div className={frame+" py-10"}>
            <h2 className={heading}>What is {event.name}?</h2>
            <p className="mt-4 max-w-4xl leading-8 text-gray-700">{event.intro}</p>
            {event.sessionInfo && <p className="mt-3 max-w-4xl leading-7 text-gray-600">{event.sessionInfo}</p>}
            {event.autumnSession && <p className="mt-2 max-w-4xl leading-7 text-gray-600">{event.autumnSession}</p>}
            {event.dateCorrection && <p className="mt-3 rounded-lg border border-orange-200 bg-orange-50 p-3 text-sm text-orange-900"><strong>Date correction:</strong> {event.dateCorrection}</p>}
          </div>
        </section>

        {/* Who should go */}
        {event.whoShouldGo && <section className={frame+" py-10"}>
          <h2 className={heading}>Who Should Attend {event.name}?</h2>
          <p className="mt-4 max-w-4xl leading-8 text-gray-700">{event.whoShouldGo}</p>
        </section>}

        {/* Travel Options / Package Cards */}
        <section className="bg-gray-50">
          <div className={frame+" py-10"}>
            <h2 className={heading}>Tour Packages for {event.name} from India</h2>
            <p className="mt-2 text-gray-600">Choose a package or request a custom itinerary for your team.</p>
            {event.packages && event.packages.length > 0 ? (
              <div className="mt-6 grid gap-5 lg:grid-cols-3">
                {event.packages.map((pkg) => (
                  <div key={pkg.name} className="flex flex-col rounded-2xl border border-gray-200 border-t-4 border-t-[#D4AF37] bg-white p-6 shadow-sm hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-bold text-[#1A2B4A]">{pkg.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-[#D4AF37]">{pkg.duration}</p>
                    <p className="my-3 grow leading-relaxed text-gray-600">{pkg.description}</p>
                    {pkg.highlights && <ul className="mb-4 space-y-1.5">{pkg.highlights.map((h: string) => <li key={h} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle className="mt-0.5 shrink-0 text-green-600" size={16}/>{h}</li>)}</ul>}
                    <button onClick={()=>open(pkg.name)} className="self-start font-semibold text-[#0066CC] hover:underline">Enquire about this package →</button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 grid gap-4 lg:grid-cols-3">{event.travelOptions.map(([name,body])=><div key={name} className="flex flex-col rounded-2xl border border-gray-200 border-t-4 border-t-[#D4AF37] bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold">{name}</h3><p className="my-4 grow leading-relaxed text-gray-600">{body}</p><button onClick={()=>open(name)} className="self-start font-semibold text-[#0066CC]">Enquire about this option →</button></div>)}</div>
            )}
          </div>
        </section>

        {/* Why book with us */}
        {event.whyBookWithUs && <section className={frame+" py-10"}>
          <h2 className={heading}>Why Book Your {event.name} Trip With Us?</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {event.whyBookWithUs.map((reason: string, i: number) => (
              <div key={i} className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                <Shield className="mt-0.5 shrink-0 text-[#D4AF37]" size={22}/>
                <p className="text-gray-700 leading-relaxed">{reason}</p>
              </div>
            ))}
          </div>
        </section>}

        {/* Your visit to the city */}
        <section className="bg-gray-50"><div className={frame+" grid gap-8 py-10 lg:grid-cols-2"}>
          <div><h2 className={heading}>Your Visit to {event.city}</h2><p className="mt-4 leading-7">{event.stay}</p><p className="my-4 leading-7">{event.option}</p><button onClick={()=>open()} className={gold}>Request my itinerary</button></div>
          <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-7"><h2 className="mb-4 text-xl font-bold">Exhibition Details</h2>
            <p className="mb-3 flex gap-3"><CalendarDays className="shrink-0" size={20}/>{event.dates}</p>
            <p className="mb-3 flex gap-3"><MapPin className="shrink-0" size={20}/>{event.venue}, {event.city}</p>
            <p className="my-3">{event.sector}</p>
            <p className="text-sm text-gray-600">Organised by {event.organiser}{event.hours && " · "+event.hours}</p>
            <a className="mt-4 inline-block font-semibold text-[#0066CC]" href={event.registration}>Visitor registration ↗</a>
          </div>
        </div></section>

        {/* Internal links section */}
        <section className={frame+" py-10"}>
          <h2 className={subheading}>Related Pages</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to={hub} className="rounded-full border border-[#1A2B4A] px-4 py-2 text-sm font-semibold text-[#1A2B4A] hover:bg-[#1A2B4A] hover:text-white transition-colors">All 2027 Trade Fair Tours</Link>
            <Link to={visaLink} className="rounded-full border border-[#1A2B4A] px-4 py-2 text-sm font-semibold text-[#1A2B4A] hover:bg-[#1A2B4A] hover:text-white transition-colors">{visaCountry} Visa Guide</Link>
            {event.start.startsWith("2027-06") && <Link to={combo} className="rounded-full border border-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1A2B4A] transition-colors">ACHEMA + GIFA Combo</Link>}
            <Link to={guidePath(event)} className="rounded-full border border-[#0066CC] px-4 py-2 text-sm font-semibold text-[#0066CC] hover:bg-[#0066CC] hover:text-white transition-colors">{event.guide}</Link>
            <Link to={planningGuidePath(event)} className="rounded-full border border-[#0066CC] px-4 py-2 text-sm font-semibold text-[#0066CC] hover:bg-[#0066CC] hover:text-white transition-colors">{event.secondGuide}</Link>
          </div>
        </section>

        {/* FAQ Section — enhanced with all FAQs from blueprint */}
        <section className="bg-gray-50">
          <div className={frame+" py-10"}>
            <h2 className={heading}>Frequently Asked Questions — {event.name}</h2>
            <div className="mt-6 divide-y divide-gray-200">
              {useFaqs.map(([q,a]) => (
                <details key={q} className="group py-5">
                  <summary className="cursor-pointer font-semibold text-lg text-[#1A2B4A] group-open:text-[#D4AF37] transition-colors flex items-center justify-between">
                    {q}
                    <span className="ml-2 shrink-0 text-gray-400 group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="mt-3 max-w-prose leading-7 text-gray-700">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </>}

      {/* Travel guides */}
      <section className="bg-[#1A2B4A] text-white"><div className={frame+" py-12"}><h2 className="mb-5 text-2xl font-bold text-white">{event.name} Travel Guides</h2>
        <div className="grid gap-4 sm:grid-cols-2">{guides.filter(([url])=>url!==path).map(([url,name])=><Link key={url} to={url} className="rounded-xl border border-white/25 p-5 font-semibold hover:bg-white/10 transition-colors">{name} →</Link>)}</div></div></section>
    </main>

    <FloatingEnquiryWidget onEnquire={()=>open()} whatsappMessage={message}/>
    <dialog ref={dialog} aria-label={"Quick travel enquiry for "+event.name} onClose={()=>setEnquiry(null)}
      onClick={ev=>{if(ev.target===ev.currentTarget)close();}}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[min(28rem,calc(100%-1.5rem))] max-w-none overflow-y-auto overscroll-contain rounded-3xl bg-white p-0 text-[#1A2B4A] shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm">
      <div className="relative border-t-4 border-[#D4AF37] px-4 py-6 sm:px-6">
        <button type="button" aria-label="Close enquiry" onClick={close} className="absolute right-2 top-2 grid size-9 place-items-center rounded-full bg-gray-50 text-gray-600"><X size={18}/></button>
        {enquiry && <TripEnquiryForm compact action={path} tripName={event.name} initialMessage={enquiry.option ? "I'm interested in the "+enquiry.option+" option. " : undefined} onSuccess={finished}/>}
      </div>
    </dialog>
  </>;
}
