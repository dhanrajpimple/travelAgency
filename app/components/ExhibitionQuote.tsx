import { Form, useActionData, useNavigation } from "react-router";
import { useEffect, useRef } from "react";
import Button from "./ui/Button";
import { calendar, type FairPage } from "~/data/tradeFair2027";
import { tripDetails } from "~/data/exhibitionQuote";
import type { ContactActionData } from "~/routes/contact";

const inputClass = "mt-1 block w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-base text-gray-900 focus:border-[#D4AF37]";
export default function ExhibitionQuote({page}: {page: FairPage}) {
  const result = useActionData<ContactActionData>();
  const navigation = useNavigation();
  const form = useRef<HTMLFormElement>(null);
  const reported = useRef<ContactActionData | undefined>(undefined);
  useEffect(() => {
    if (result?.ok && reported.current !== result) {
      reported.current = result;
      const exhibition = form.current?.elements.namedItem("event") as HTMLSelectElement | null;
      const analytics = window as Window & {gtag?: (...args: unknown[]) => void};
      analytics.gtag?.("event", "generate_lead", {exhibition: exhibition?.value || page.event?.slug});
      form.current?.reset();
    }
  }, [result, page.event?.slug]);
  return <section id="enquiry" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-12">
    <Form ref={form} method="post" action={page.path+"#enquiry"} preventScrollReset className="rounded-3xl border border-gray-100 bg-white p-6 shadow-xl md:p-9">
      <h2 className="text-2xl font-bold text-[#1A2B4A]">{page.event ? "Plan your "+page.event.name+" trip" : "Request an exhibition travel quote"}</h2>
      <p className="my-3 text-gray-600">Tell us where your team is starting and which services to include in your quotation.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {([["name","Name","text","name"],["phone","Mobile / WhatsApp","tel","tel"],["email","Email","email","email"]] as const).map(([name,label,type,complete]) =>
          <label key={name} className="font-semibold text-sm">{label} *
            <input className={inputClass} type={type} autoComplete={complete} name={name} maxLength={150} required minLength={name==="name"?3:undefined}/>
            {result?.fieldErrors?.[name] && <span className="text-red-700">{result.fieldErrors[name]}</span>}
          </label>)}
        <label className="font-semibold text-sm">Exhibition *
          <select className={inputClass} name="event" required defaultValue={page.event?.slug || (page.kind==="combo" ? "combo" : "")}>
            <option value="" disabled>Select an exhibition</option>
            {(page.event ? [page.event] : calendar.filter(e => !page.country || e.country === page.country)).map(e=><option key={e.slug} value={e.slug}>{e.name}</option>)}
            {page.kind==="combo" && <option value="combo">ACHEMA + GIFA 2027</option>}
          </select>
        </label>
        {tripDetails.map(([key,label]) => <label key={key} className="text-sm font-semibold">{label}{key==="city" && " *"}
          {key==="visa" ? <select className={inputClass} name={key}><option value="">Select if needed</option><option>Yes</option><option>No</option></select> :
          <input className={inputClass} name={key} defaultValue={key==="city"?page.city:undefined} required={key==="city"} type={key==="travellers"?"number":key==="passport"?"month":"text"} min={key==="travellers"?1:undefined} maxLength={150}/>}
        </label>)}
      </div>
      <label className="my-4 block text-sm font-semibold">Travel notes<textarea name="notes" rows={3} maxLength={2500} className={inputClass} placeholder="For example, exhibition days, supplier visits or airport transfers"/></label>
      <label className="flex items-start gap-2 text-sm text-gray-700"><input className="mt-1" type="checkbox" name="consent" value="yes" required/>I agree that Flexi Global Holidays may contact me about this travel enquiry.</label>
      <details id="enquiry-privacy" className="my-3 text-sm text-gray-600"><summary className="cursor-pointer underline">Privacy information for this enquiry</summary><p>Your contact and trip details are sent to our enquiry database and email service so the travel team can prepare and follow up on your quote. Please leave passport numbers and identity documents out of this form.</p></details>
      {result && <p role="status" className={result.ok?"text-green-800 my-3":"text-red-700 my-3"}>{result.message}</p>}
      <Button type="submit" className="w-full" isLoading={navigation.state!=="idle"}>Send enquiry</Button>
    </Form>
  </section>;
}
