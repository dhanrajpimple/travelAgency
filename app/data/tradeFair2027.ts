import records from "./exhibitions2027.json";

export const exhibitions = records;
export type Exhibition = typeof records[number];
export const hub = "/trade-fair-tours-2027";
export const combo = "/trade-fair-tours/achema-gifa-2027-germany-combo";
export const eventPath = (event: Exhibition) => "/trade-fair-tours/" + event.slug;
export const gulfood = {
  slug: "gulfood-2027-dubai-tour-from-india", name: "Gulfood 2027",
  start: "2027-03-15", end: "2027-03-19", dates: "15–19 March 2027",
  city: "Dubai", country: "UAE", sector: "Food and beverage sourcing",
  path: "/trade-fair-tours/gulfood-2027-dubai-tour-from-india",
  source: "https://www.gulfood.com/",
};
export const cphiChina = {
  slug: "cphi-china-2027", name: "CPHI & PMEC China 2027",
  start: "2027-06-16", end: "2027-06-18", dates: "16–18 June 2027",
  city: "Shanghai", country: "China", sector: "Pharmaceutical ingredients and machinery",
  path: "/trade-fair/cphi-china", source: "https://www.cphi.com/china/",
};
// Two events have custom pages. Only the other six use the generated visitor guides.
export const calendar = [
  gulfood, cphiChina,
  ...exhibitions.map(({slug, name, start, end, dates, city, country, sector, source}) =>
    ({slug, name, start, end, dates, city, country, sector, source, path: "/trade-fair-tours/" + slug})),
].sort((a, b) => a.start.localeCompare(b.start));

export const guidePath = (event: Exhibition) => "/blog/" + event.slug.replace("-tour-from-india", "-visitor-guide");
export const planningGuidePath = (event: Exhibition) => guidePath(event).replace("-visitor-guide", "-travel-planning");
export const visaPath = (country: string) => country === "China" ? "/visa/china-business-visa-for-indians" : "/visa/germany-schengen-business-visa-for-indians";
export const missions = {
  Germany: "https://india.diplo.de/in-en/2674160-2674160",
  China: "https://in.china-embassy.gov.cn/eng/lsfw/qz/"
};

const cities: [city: string, description: string, departurePlan: string][] = [
  ["Mumbai","Business teams from Mumbai and Navi Mumbai can compare flight options to Frankfurt, Düsseldorf and Guangzhou. We arrange group departures with separate return dates for colleagues staying on for supplier meetings. Mumbai is India's commercial capital — ideal launchpad for trade fair travel to Germany and China.","Compare arriving in Frankfurt for the opening of ACHEMA with returning from Düsseldorf after GIFA. Ask for separate return quotes for Mumbai colleagues who only need the first fair."],
  ["Delhi NCR","Companies in Delhi, Gurugram and Noida can request one group quotation with individual pickup points and a common international departure from IGI Airport. Delhi has excellent direct connectivity to Frankfurt and Guangzhou, making it a prime departure hub for Hannover Messe, ACHEMA, GIFA and Canton Fair trips.","For a Hannover machinery demonstration on 5 April, work backwards from the stand appointment. Give the flight desk separate pickup times for Noida and Gurugram travellers and agree on one meeting point at Delhi airport."],
  ["Bengaluru","Engineering and IT teams from Bengaluru can build their Hannover Messe or ACHEMA visit around supplier demonstrations. Direct flights to Frankfurt and connections to Hannover and Düsseldorf make Bengaluru a convenient departure city for German trade fairs.","For an engineering team visiting Hannover, price arrival in Hannover against arrival in Frankfurt with onward rail. Allow a hotel night before the first live demonstration in either itinerary."],
  ["Chennai","Chennai automotive, component and manufacturing buyers can compare the cost of sending a technical team for the full metals week at GIFA with a shorter procurement visit. Chennai has strong connectivity to major European hubs via Middle Eastern carriers.","For a Chennai automotive supplier visiting GIFA, reserve demonstration times with casting-equipment exhibitors first. Compare the full Düsseldorf stay with a shorter stay covering those appointments."],
  ["Hyderabad","Pharma teams from Hyderabad — India's bulk drug capital — can group their CPHI Frankfurt hotel nights while allowing different return dates for procurement and regulatory colleagues. Hyderabad delegations are among the highest-intent groups for CPHI and ACHEMA.","For a Hyderabad API team at CPHI, plan a Frankfurt arrival on 8 November. Give regulatory and procurement colleagues separate return options if supplier reviews run beyond 11 November."],
  ["Kolkata","Foundries in Howrah and sourcing teams in Kolkata can compare GIFA Düsseldorf machinery meetings with a separate Canton Fair Guangzhou supplier trip. We coordinate group travel from Kolkata with connections via Delhi or Mumbai.","For a Howrah foundry delegation, set one Kolkata airport meeting time after allowing for the road transfer. Plan to reach Düsseldorf on 20 June for GIFA and group furnace demonstrations on the opening day."],
  ["Ahmedabad","Ahmedabad pharma and chemical manufacturing delegations can request a common meeting hotel for CPHI or ACHEMA even when colleagues join from Vadodara, Ankleshwar or other Gujarat cities. Gujarat's strong pharma and chemical cluster makes this a key departure point.","For an Ahmedabad group visiting ACHEMA, agree where Vadodara colleagues will join before quoting rooms. Use 13 June as the proposed Frankfurt check-in and reserve the first fair morning for pre-booked supplier meetings."],
  ["Pune","Allow for the road journey if a Pune team chooses a Mumbai flight. We also offer direct connection itineraries starting from Pune airport. Pune's automotive, engineering and pharma sectors have strong interest in GIFA, ACHEMA and CPHI.","Compare starting at Pune airport with a road transfer to Mumbai for the international departure. Include the cost of a positioning night and baggage transfer in both quotes before choosing."],
  ["Jaipur","For a Jaipur sourcing trip to Canton Fair Guangzhou, identify your buying phase first and include any domestic connection in the arrival-day plan. Jaipur's gem, textile and handicraft exporters find Canton Fair particularly valuable for sourcing.","For Jaipur textile or handicraft buyers visiting Guangzhou, ask each supplier for its phase and hall. Set the hotel dates around the overlapping appointments before choosing a domestic connection."],
  ["Kochi","A Kochi delegation with travellers joining from elsewhere in Kerala can request staggered airport transfers and one shared hotel itinerary. Kochi's spice trade and manufacturing sectors align well with Canton Fair sourcing.","For a Kochi food-sourcing team, confirm the supplier’s Canton Fair phase before arranging flights. Group Kerala arrivals by landing time so a later connection does not hold up the first airport transfer."],
  ["Lucknow","Teams starting from Lucknow can compare a through itinerary with a domestic positioning flight via Delhi and an overnight buffer before the international leg. UP's growing industrial base has increasing interest in German trade fairs.","For a Lucknow team bound for Hannover, compare a through itinerary with travelling to Delhi the previous evening. Include a Delhi room and fresh baggage check-in when pricing separate tickets."],
  ["Chandigarh","Companies around Chandigarh, Baddi and the pharma manufacturing belt can coordinate a local departure or a Delhi connection around their first Frankfurt pharma appointment at CPHI or ACHEMA. Baddi's pharma cluster is a key CPHI audience.","For Baddi pharma teams leaving via Chandigarh, compare a domestic feeder with a shared road transfer to Delhi. Protect the night of 8 November in Frankfurt before the first CPHI meetings."],
  ["Coimbatore","Coimbatore's foundry and engineering cluster has strong interest in GIFA Düsseldorf for casting and metalworking equipment. We arrange group departures from Coimbatore via Chennai or Bengaluru connections to Germany.","For a Coimbatore pump manufacturer visiting GIFA, compare connections through Chennai and Bengaluru on the same baggage allowance. Plan the Düsseldorf arrival before the first booked casting demonstration."],
  ["Vadodara","Vadodara's chemical and pharma companies can join Ahmedabad delegations or arrange independent travel for ACHEMA Frankfurt. We coordinate Gujarat-based groups across cities for a single Germany visa appointment window.","For a Vadodara chemicals team heading to ACHEMA, compare joining colleagues in Ahmedabad with booking from Vadodara. Agree on a Frankfurt hotel meeting point if the groups arrive on different flights."],
  ["Rajkot","Rajkot's foundry and engineering cluster is one of India's largest. We offer dedicated GIFA group packages from Rajkot with shared flights via Mumbai and block hotel bookings in Düsseldorf.","For Rajkot machinery buyers, compare a feeder to Mumbai with a positioning night there. Ask GIFA exhibitors for demonstration slots before deciding whether everyone needs all five fair days."],
  ["Bhopal","Plan 2027 trade fair travel from Bhopal to Germany or China. Compare flights, venue transfers and hotels for CPHI Frankfurt, ACHEMA or CHINAPLAS.","For a Bhopal team sharing a stand with colleagues from Indore, work back from the first setup slot. Compare meeting at the international departure airport with arriving separately at the exhibition hotel. Share each traveller’s baggage needs if the team is carrying product samples."],
  ["Indore","Central India's growing industrial hub can reach Frankfurt and Düsseldorf via Delhi or Mumbai connections. We arrange ACHEMA, GIFA and CPHI packages from Indore with connecting flight coordination.","For an Indore delegation attending both German fairs, request a Frankfurt arrival and Düsseldorf departure on the same quote. Include the weekend rail leg and compare return options via Delhi and Mumbai."],
  ["Kolhapur","Kolhapur's renowned foundry industry makes GIFA a must-attend event. We organise cluster-level group departures from Kolhapur via Mumbai, with shared hotel and visa coordination for foundry delegations.","For a Kolhapur foundry group, work backwards from the Mumbai check-in time to choose a road departure or positioning night. Keep the Düsseldorf arrival day clear for badge collection and setup."],
  ["Surat","Surat's textile, diamond and chemical industries align with Canton Fair sourcing and ACHEMA. We connect Surat travellers through Mumbai or Ahmedabad departures with competitive group rates.","For Surat textile buyers heading to Guangzhou, confirm which phase includes your fabric suppliers. Compare Mumbai and Ahmedabad departures including the first ground transfer from Surat."],
  ["Visakhapatnam","Vizag's pharma SEZ and steel industry teams can join CPHI or GIFA packages via Hyderabad or Chennai connections. We coordinate AP-based delegations for German trade fairs.","For a Visakhapatnam delegation split between pharma and steel, quote CPHI in November and GIFA in June as separate trips. Compare Hyderabad and Chennai connections for each team’s actual meeting dates."],
  ["Nagpur","Central India's orange city serves as a hub for Vidarbha's industrial sector. We route Nagpur delegations through Mumbai or Delhi for Hannover Messe, ACHEMA, GIFA and CPHI trips.","For a Nagpur industrial team attending Hannover, price a Delhi connection alongside a Mumbai connection. Ask how a delayed feeder would affect the onward ticket before committing to an opening-day appointment."]
];

export type FairPage = {
  path: string; title: string; description: string;
  kind: "hub" | "event" | "guide" | "combo" | "visa" | "city";
  event?: Exhibition; planningGuide?: boolean; city?: string; departurePlan?: string; country?: "Germany" | "China";
  keywords?: string;
};

export const pages: FairPage[] = [
  {
    path: hub,
    kind: "hub",
    title: "2027 Trade Fair Tour Packages from India",
    description: "Compare 2027 exhibitions in Dubai, China and Germany. Plan flights, hotels and transfers from any city in India.",
    keywords: "trade fair tours 2027 from India, exhibition travel packages India 2027, Germany trade fair 2027, China trade fair 2027, business trip abroad from India, trade fair travel agent India, Hannover Messe CHINAPLAS Canton Fair ACHEMA GIFA CPHI, CHINAPLAS 2027 tour package"
  },
  ...exhibitions.flatMap((event): FairPage[] => [
    {
      path: eventPath(event),
      kind: "event",
      event,
      title: event.name + " Tour Package from India",
      description: "Plan your " + event.name + " visit from India. Compare hotels, transfers and delegate travel options in " + event.city + " and request a tailored quote.",
      keywords: event.keywords
    },
    {
      path: guidePath(event),
      kind: "guide",
      event,
      title: event.guide,
      description: "Plan your visit to " + event.name + " in " + event.city + ". Read practical guidance on meeting suppliers, choosing hotels and travelling from India.",
      keywords: event.keywords
    },
    {
      path: planningGuidePath(event),
      kind: "guide",
      event,
      planningGuide: true,
      title: event.secondGuide,
      description: event.secondDescription,
      keywords: event.keywords
    }
  ]),
  {
    path: combo,
    kind: "combo",
    title: "ACHEMA and GIFA 2027 Germany Combo Tour from India",
    description: "Plan consecutive exhibition weeks in Frankfurt (ACHEMA 14–18 June) and Düsseldorf (GIFA 21–25 June) with a weekend transfer and one quote for your company's June 2027 travel.",
    keywords: "ACHEMA GIFA combo tour 2027, Germany June 2027 trade fair combo, Frankfurt Düsseldorf consecutive fairs, ACHEMA GIFA package from India, Germany dual exhibition tour, chemical foundry fair combo Germany"
  },
  ...(["Germany", "China"] as const).map((country): FairPage => ({
    kind: "visa",
    country,
    path: visaPath(country),
    title: country === "Germany"
      ? "Germany Schengen Business Visa for Indian Trade Fair Visitors"
      : "China Business Visa for Indian Canton Fair & CHINAPLAS Visitors",
    description: country === "Germany"
      ? "Complete guide to Germany Schengen visa for Indian business travellers attending trade fairs. Document checklist, appointment booking, fees and processing time for Hannover Messe, ACHEMA, GIFA and CPHI visitors."
      : "Complete guide to China business visa (M visa) for Indian travellers attending the Canton Fair in Guangzhou or CHINAPLAS in Shenzhen. Document checklist, consular fee guidance, application process and travel tips.",
    keywords: country === "Germany"
      ? "Germany Schengen visa for Indians, Germany business visa trade fair, Schengen visa for Hannover Messe, Germany visa documents checklist India, German embassy visa appointment India, Schengen visa for ACHEMA GIFA CPHI"
      : "China visa for Indians, China business visa Canton Fair, CHINAPLAS 2027 visa for Indians, China visa for Shenzhen exhibition, China M visa for Indians, Canton Fair visa documents, China visa fee for Indian passport, Chinese embassy visa India"
  })),
  ...cities.map(([city, description, departurePlan]): FairPage => ({
    kind: "city",
    city,
    departurePlan,
    path: "/trade-fair-tours/from/" + city.toLowerCase().replace(/ ncr$/, ""),
    title: "2027 Trade Fair Tour Packages from " + city,
    description,
    keywords: "trade fair travel from " + city + ", " + city + " to Germany business trip, " + city + " to China business trip, exhibition tour from " + city + " 2027, Hannover Messe from " + city + ", CHINAPLAS from " + city + ", Canton Fair from " + city + ", ACHEMA from " + city + ", GIFA from " + city + ", CPHI from " + city
  }))
];

export const pageByPath = new Map(pages.map(page => [page.path, page]));
