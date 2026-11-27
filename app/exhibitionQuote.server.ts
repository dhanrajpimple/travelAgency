import { exhibitions, pageByPath } from "./data/tradeFair2027";
import { tripDetails } from "./data/exhibitionQuote";
import { submitContact } from "./contactDelivery.server";

export async function submitExhibitionQuote(request: Request) {
  const page = pageByPath.get(new URL(request.url).pathname.replace(/\/$/, ""));
  if (!page) throw new Response("Page not found", {status:404});
  const data = await request.formData();
  if (page.event) {
    return submitContact(data, "Exhibition: " + page.event.name + "\nEnquiry page: " + page.path);
  }
  const value = (key: string) => String(data.get(key) || "").trim();
  const event = exhibitions.find(item => item.slug === value("event"));
  const combination = page.kind === "combo" && value("event")==="combo";
  if ((!event && !combination) || !value("city") || value("consent") !== "yes") {
    return {ok:false,message:"Choose your exhibition, enter your departure city and confirm permission to contact you."};
  }
  const travellers = value("travellers");
  if (travellers && !/^[1-9]\d{0,4}$/.test(travellers)) return {ok:false,message:"Enter a positive group size of up to 99,999."};
  const message = [
    "Exhibition: "+(event?.name || "ACHEMA + GIFA 2027"), "Enquiry page: "+page.path,
    ...tripDetails.filter(([key]) => value(key)).map(([key,label]) => label+": "+value(key).slice(0,150)),
    "Contact consent: Yes", value("notes").slice(0,2500)
  ].filter(Boolean).join("\n");
  data.set("message",message);
  return submitContact(data);
}
