import { Link, useLoaderData, type LoaderFunctionArgs, type ActionFunctionArgs, type MetaArgs } from "react-router";
import Navigation from "~/componets/Navbar";
import Footer from "~/components/Footer";
import ExhibitionExperience from "~/components/ExhibitionExperience";
import ExhibitionQuote from "~/components/ExhibitionQuote";
import FairDirectory from "~/components/FairDirectory";
import { calendar, combo, eventPath, exhibitions, guidePath, hub, missions, pageByPath, pages, planningGuidePath, visaPath, type FairPage } from "~/data/tradeFair2027";
import { CONFIG } from "~/config/constants";
import { generateSEOTags } from "~/config/seo";
import { submitExhibitionQuote } from "~/exhibitionQuote.server";
import expo from "~/assets/sxpo.webp";

export function loader({request}: LoaderFunctionArgs) {
  const page = pageByPath.get(new URL(request.url).pathname.replace(/\/$/,""));
  if (!page) throw new Response("Page not found",{status:404});
  return page;
}
export function action({request}: ActionFunctionArgs) {
  return submitExhibitionQuote(request);
}
export function meta({data}: MetaArgs<typeof loader>) {
  if (!data) return [];
  return generateSEOTags({
    title: data.title,
    description: data.description,
    url: data.path,
    keywords: data.keywords || "trade fair travel India 2027, exhibition tour packages, " + (data.event?.name || ""),
    image: new URL(data.event?.heroImage || expo, CONFIG.SITE_URL).href,
    type: data.kind === "guide" ? "article" : "website"
  });
}

const linkStyle = "font-semibold text-[#0066CC] hover:underline";
const heading = "mb-4 text-2xl md:text-3xl font-bold text-[#1A2B4A]";
const card = "rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8";

function questions(page: FairPage) {
  const e = page.event;
  if (e && e.faqs && e.faqs.length > 0) return e.faqs;
  return e ? [
    ["When and where is "+e.name+"?", e.dates+" at "+e.venue+", "+e.city+"."],
    ["How many nights should our team request?",e.stay],
    ["How do we arrange admission?","Use the organiser's registration page to confirm your pass, eligibility and badge collection. Tell us if you need help aligning travel dates with your pass."]
  ] : [];
}

function PageSchema({page}: {page: FairPage}) {
  const e = page.event, base = CONFIG.SITE_URL, url = new URL(page.path,base).href;
  const trail: [string,string][] = [["Home","/"],[" Trade Fairs","/trade-fair"],["2027 Trade Fair Tours",hub]];
  if (page.kind==="guide" && e) trail.push([e.name,eventPath(e)]);
  if (page.kind!=="hub") trail.push([page.title,page.path]);
  const graph: object[] = [{"@type":"BreadcrumbList",itemListElement:trail.map(([name,path],i)=>({"@type":"ListItem",position:i+1,name,item:new URL(path,base).href}))}];
  if (e && page.kind==="event") {
    graph.push(
      {"@type":"Event",name:e.name,startDate:e.start,endDate:e.end,description:e.intro,"@id":url+"#event",url,sameAs:e.source,eventAttendanceMode:"https://schema.org/OfflineEventAttendanceMode",eventStatus:"https://schema.org/EventScheduled",location:{"@type":"Place",name:e.venue,address:{"@type":"PostalAddress",streetAddress:e.venueAddress || "",addressLocality:e.city,addressCountry:e.country==="China"?"CN":"DE"}},organizer:{"@type":"Organization",name:e.organiser,url:e.registration},image:new URL(e.heroImage,base).href},
      {"@type":"FAQPage",mainEntity:(e.faqs || questions(page)).map(([name,text]: string[])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}
    );
  }
  if (page.kind==="guide") graph.push({"@type":"BlogPosting",headline:page.title,description:page.description,mainEntityOfPage:url,image:new URL(e?.heroImage || expo,base).href,author:{"@type":"Organization",name:CONFIG.BUSINESS_NAME},datePublished:e?.published || "2026-11-24",dateModified:e?.published || "2026-11-24"});
  if (page.kind==="hub") {
    graph.push({"@type":"ItemList",name:"2027 Trade Fair Tour Packages from India",itemListElement:calendar.map((ev,i)=>({"@type":"ListItem",position:i+1,name:ev.name+" Tour from India",url:new URL(ev.path,base).href}))});
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}}/>;
}

function PlanningLinks({page}: {page: FairPage}) {
  const cityPages = pages.filter(item=>item.kind==="city");
  return <section id="departure-cities" className={card+" scroll-mt-24"}><h2 className={heading}>Depart from Your City</h2>
    <p className="mb-4 text-gray-600">We arrange trade fair travel across India. Choose a city below or enter your town in the enquiry form.</p>
    <div className="flex flex-wrap gap-x-5 gap-y-3">{cityPages.map(item=><Link key={item.path} className={linkStyle} to={item.path}>{item.city}</Link>)}</div>
    <div className="mt-6 flex flex-wrap gap-4 border-t border-gray-100 pt-4">
      {["Germany","China"].map(country=><Link key={country} className={linkStyle} to={visaPath(country)}>{country} visa guidance</Link>)}
      {page.path!==combo && <Link className={linkStyle} to={combo}>ACHEMA + GIFA combo itinerary</Link>}
    </div></section>;
}

function TravelPlanning({page}: {page: FairPage}) {
  if (page.kind==="combo") return <section className={card}>
    <h2 className={heading}>Germany June 2027: Two Exhibitions in One Trip</h2>
    <p className="leading-8 text-gray-700">Arrive in Frankfurt on 13 June for <strong>ACHEMA (14–18 June)</strong> at Messe Frankfurt — the world forum for chemical and process engineering. Use 19–20 June to travel by ICE train to Düsseldorf before <strong>GIFA (21–25 June)</strong> — the Bright World of Metals. A departure on 26 June gives a full-show itinerary of 13 hotel nights.</p>
    <p className="mt-4 leading-7 text-gray-600">The weekend between fairs is perfect for Rhine valley sightseeing, Cologne Cathedral visit, or business preparation. We coordinate a single Schengen visa for both fairs, block hotel bookings in both cities, and arrange the inter-city rail transfer.</p>
    <h3 className="mt-6 text-xl font-bold text-[#1A2B4A]">Full itinerary · 13 nights, 14 days</h3>
    <ul className="mt-3 space-y-2 text-gray-700">
      <li className="flex items-start gap-2"><span className="font-semibold text-[#D4AF37]">Day 1:</span> Arrive Frankfurt, hotel check-in</li>
      <li className="flex items-start gap-2"><span className="font-semibold text-[#D4AF37]">Days 2–6:</span> ACHEMA exhibition (14–18 June)</li>
      <li className="flex items-start gap-2"><span className="font-semibold text-[#D4AF37]">Day 7:</span> Weekend — Rhine valley / Cologne day trip</li>
      <li className="flex items-start gap-2"><span className="font-semibold text-[#D4AF37]">Day 8:</span> Train to Düsseldorf, hotel check-in</li>
      <li className="flex items-start gap-2"><span className="font-semibold text-[#D4AF37]">Days 9–13:</span> GIFA exhibition (21–25 June)</li>
      <li className="flex items-start gap-2"><span className="font-semibold text-[#D4AF37]">Day 14 (26 June):</span> Departure from Düsseldorf</li>
    </ul>
    <div className="mt-6 flex flex-wrap gap-4">{exhibitions.filter(e=>e.start.startsWith("2027-06")).map(e=><Link key={e.slug} className={linkStyle} to={eventPath(e)}>{e.name} →</Link>)}</div>
  </section>;

  if (page.kind==="visa" && page.country) return <section className={card}>
    <h2 className={heading}>{page.country === "Germany" ? "Germany Schengen Visa for Indian Trade Fair Visitors" : "China Business Visa (M Visa) for Indian Trade Fair Visitors"}</h2>
    {page.country === "Germany" ? <>
      <p className="leading-8 text-gray-700">Indian passport holders need a <strong>Schengen short-stay visa</strong> to attend trade fairs in Germany. One Schengen visa covers visits to multiple German cities (Hannover, Frankfurt, Düsseldorf) during a single trip.</p>
      <h3 className="mt-6 text-lg font-bold">Document Checklist</h3>
      <ul className="mt-3 space-y-2">
        {["Valid passport (minimum 6 months validity, 2 blank pages)","Completed Schengen visa application form","Passport-size photographs (as per Schengen specifications)","Trade fair registration confirmation or invitation letter","Company letter stating purpose of visit and financial guarantee","Bank statements (last 6 months)","Travel medical insurance (minimum €30,000 coverage)","Flight reservation and hotel booking","Income tax returns (last 2–3 years)","Cover letter explaining the visit purpose"].map(item => (
          <li key={item} className="flex items-start gap-2 text-gray-700"><span className="mt-1 shrink-0 text-green-600">✓</span>{item}</li>
        ))}
      </ul>
      <h3 className="mt-6 text-lg font-bold">Key Points</h3>
      <ul className="mt-3 space-y-2 text-gray-700">
        <li>• Apply at least 4–6 weeks before travel; appointments fill up fast during peak season</li>
        <li>• Book appointments through the VFS Global portal or the German Embassy website</li>
        <li>• Allow time for VFS to forward your documents. Processing starts when the German visa section receives your application.</li>
        <li>• Fees and processing times change — verify current rates on the official German mission pages</li>
      </ul>
      <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
        <strong>Compliance note:</strong> We assist with documentation and appointments. Visa approval is decided by the embassy. We never promise visa approval.
      </div>
    </> : <>
      <p className="leading-8 text-gray-700">For a trade visit to Guangzhou or Shenzhen, Indian buyers can apply for an <strong>M visa</strong>. Ask the fair organiser or your supplier for an invitation covering your business visit.</p>
      <h3 className="mt-6 text-lg font-bold">Visa Types</h3>
      <ul className="mt-3 space-y-2 text-gray-700">
        <li><strong>M (Business) Visa:</strong> For trade fair visits, supplier meetings and business activities. This is the recommended visa for Canton Fair and CHINAPLAS visitors.</li>
        <li><strong>L (Tourist) Visa:</strong> For general tourism. Not suitable for trade fair business activities.</li>
      </ul>
      <h3 className="mt-6 text-lg font-bold">Visa fees for your trip</h3>
      <p className="mt-2 text-gray-700">Check the Chinese Embassy’s fee schedule for your passport and number of entries. Use the rate in force when you apply.</p>
      <h3 className="mt-6 text-lg font-bold">Document Checklist</h3>
      <ul className="mt-3 space-y-2">
        {["Valid passport (minimum 6 months validity, 2 blank pages)","Completed Chinese visa application form","Passport-size photographs (as per Chinese visa specifications)","Business invitation from the fair organiser or your trading partner","Company letter and business registration proof","Bank statements (last 6 months)","Flight reservation and hotel booking","Previous Chinese visas (if any)"].map(item => (
          <li key={item} className="flex items-start gap-2 text-gray-700"><span className="mt-1 shrink-0 text-green-600">✓</span>{item}</li>
        ))}
      </ul>
      <h3 className="mt-6 text-lg font-bold">Key Points</h3>
      <ul className="mt-3 space-y-2 text-gray-700">
        <li>• Complete the online visa application and upload the documents for review.</li>
        <li>• After online review, submit your passport and supporting documents at the mission. Your pickup slip gives the expected collection date.</li>
        <li>• Complete your Canton Fair buyer or CHINAPLAS visitor pre-registration before applying for a visa</li>
        <li>• Use the embassy’s residence-based jurisdiction instructions to select New Delhi or Mumbai.</li>
      </ul>
      <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
        <strong>Compliance note:</strong> We assist with documentation and appointments. Visa approval is decided by the embassy. We never promise visa approval.
      </div>
    </>}
    <p className="my-4"><a className={linkStyle} href={missions[page.country]}>Official {page.country} visa instructions for applicants in India ↗</a></p>
    <h3 className="mt-6 text-lg font-bold">Trade Fairs in {page.country} — 2027</h3>
    <div className="mt-3 grid gap-3 sm:grid-cols-2">
      {exhibitions.filter(ev => ev.country === page.country).map(ev => (
        <Link key={ev.slug} to={eventPath(ev)} className="rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
          <p className="font-semibold text-[#1A2B4A]">{ev.name}</p>
          <p className="text-sm text-gray-600">{ev.dates} · {ev.city}</p>
        </Link>
      ))}
    </div>
  </section>;

  if (page.kind==="city") return <section className={card}>
    <h2 className={heading}>Trade Fair Travel from {page.city}</h2>
    <p className="leading-8 text-gray-700">{page.description}</p>
    <h3 className="mt-6 text-xl font-bold">Suggested departure plan</h3>
    <p className="mt-2 leading-7 text-gray-700">{page.departurePlan}</p>
    <h3 className="mt-6 text-lg font-bold">2027 Trade Fairs You Can Attend from {page.city}</h3>
    <div className="mt-3 grid gap-3 sm:grid-cols-2">
      {calendar.map(ev => (
        <Link key={ev.slug} to={ev.path} className="rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
          <p className="font-semibold text-[#1A2B4A]">{ev.name}</p>
          <p className="text-sm text-gray-600">{ev.dates} · {ev.city}, {ev.country}</p>
          <p className="mt-1 text-xs text-gray-500">{ev.sector}</p>
        </Link>
      ))}
    </div>
  </section>;

  if (page.kind==="hub") return <section className={card}>
    <h2 className={heading}>2027 Trade Fair Calendar</h2>
    <p className="mb-6 text-gray-600">Select a fair to compare travel options. If your team is attending two shows, check for overlapping dates before booking flights.</p>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead><tr className="border-b border-gray-200 text-[#1A2B4A]">
          <th className="pb-3 font-bold">Event</th><th className="pb-3 font-bold">Dates</th><th className="pb-3 font-bold">City</th><th className="pb-3 font-bold">Sector</th>
        </tr></thead>
        <tbody>
          {calendar.map(ev => (
            <tr key={ev.slug} className="border-b border-gray-100">
              <td className="py-3"><Link to={ev.path} className={linkStyle}>{ev.name}</Link></td>
              <td className="py-3 whitespace-nowrap">{ev.dates}</td>
              <td className="py-3">{ev.city}, {ev.country}</td>
              <td className="py-3 text-gray-600">{ev.sector}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>;

  return null;
}

export default function ExhibitionPage() {
  const page = useLoaderData<typeof loader>(), e = page.event;
  const message = "Hello, I would like a travel quote for "+(e?.name || page.title)+".";
  if (e) return <div className="min-w-0 pb-20 md:pb-0"><Navigation/><PageSchema page={page}/>
    <ExhibitionExperience key={page.path} event={e} path={page.path} title={page.title} article={page.kind==="guide"} planning={!!page.planningGuide} faq={questions(page)}/>
    <Footer/></div>;
  return <div className="min-h-screen bg-gray-50 text-gray-800"><Navigation/><PageSchema page={page}/>
    <main><header className="relative isolate overflow-hidden bg-[#1A2B4A] px-4 py-20 text-center md:py-28">
      <img src={expo} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover"/>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1A2B4A]/95 via-[#1A2B4A]/85 to-[#1A2B4A]/75"/>
      <div className="mx-auto max-w-5xl"><p className="mb-4 text-sm font-bold uppercase tracking-widest text-[#D4AF37]">Trade fair travel · 2027</p>
        <h1 className="text-4xl font-bold leading-tight text-white sm:text-6xl">{page.title}</h1>
        <p className="mx-auto my-6 max-w-3xl text-lg text-blue-100">{page.kind==="city"?"Compare exhibition dates and request a group itinerary from "+page.city+".":page.description}</p>
        <div className="flex flex-wrap justify-center gap-4"><a href="#enquiry" className="rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C9A634] px-7 py-3 font-bold text-[#1A2B4A]">Get custom quote</a>
        <a href={"https://wa.me/"+CONFIG.WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)} className="rounded-full border-2 border-white px-7 py-3 font-bold text-white">WhatsApp now</a></div></div>
    </header>
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 leading-relaxed">
      <nav aria-label="Breadcrumb" className="text-sm"><Link className={linkStyle} to="/">Home</Link> / <Link className={linkStyle} to="/trade-fair">Trade fairs</Link> / <Link className={linkStyle} to={hub}>2027 tours</Link></nav>


      <TravelPlanning page={page}/>
      {page.kind !== "city" && page.kind !== "hub" && <FairDirectory country={page.country}/>}
      {page.kind==="hub" && <>
        <FairDirectory guides/>
        {/* SEO content block for hub page */}
        <section className={card}>
          <h2 className={heading}>Why Travel to International Trade Fairs in 2027?</h2>
          <p className="leading-8 text-gray-700">International trade fairs give Indian businesses direct access to global suppliers, buyers and technology partners. In 2027, exhibitions across Germany, China and the UAE offer opportunities for manufacturers, importers, pharma companies, plastics processors, foundry owners and engineering teams to source equipment, build relationships and explore new markets.</p>
          <p className="mt-4 leading-8 text-gray-700">Flexi Global Holidays is your single point of contact for flights, hotels, visa support, airport transfers and fair registration guidance — from any Indian city. Whether you are sending a solo buyer or a 50-person delegation, we tailor the itinerary to your exhibition schedule and budget.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {icon: "✈️", label: "Flights + Hotels", text: "Bundled packages from all Indian cities"},
              {icon: "📋", label: "Visa Support", text: "Germany Schengen & China visa guidance"},
              {icon: "🏭", label: calendar.length+" trade fairs", text: "Dubai, Germany and China"},
              {icon: "👥", label: "Group Travel", text: "Corporate delegations from 2 to 100+ people"}
            ].map(item => (
              <div key={item.label} className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-center">
                <p className="text-3xl">{item.icon}</p>
                <p className="mt-2 font-bold text-[#1A2B4A]">{item.label}</p>
                <p className="mt-1 text-sm text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </>}
      <PlanningLinks page={page}/>
      <p className="text-sm text-gray-500">Travel information reviewed 24 November 2026. <Link to={hub} className="underline">View all 2027 trade fair tours</Link>.</p>
    </div>
    <ExhibitionQuote key={page.path} page={page}/></main><Footer/>
  </div>;
}
