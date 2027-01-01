// Content for the destination pages (/packages/<slug>) and the departure-city pages.
// Visa notes were checked on 17 December 2026. Review them before peak travel seasons.
export const guidesReviewed = "17 December 2026";

export type CityId = "indore" | "bhopal" | "delhi" | "mumbai";
export type QA = [question: string, answer: string];

export type HolidayGuide = {
  place: string;
  summary: string;
  description: string;
  keywords: string;
  intro: string;
  trips: [name: string, length: string, plan: string][];
  stay: [area: string, why: string][];
  quote: { mp: string; route: string; costs: string; timing: string };
  visa: string;
  entrySource?: string;
  reviewed?: string;
  from: Record<CityId, string>;
  faqs: QA[];
};

const cityNames: Record<CityId, string> = { indore: "Indore", bhopal: "Bhopal", delhi: "Delhi", mumbai: "Mumbai" };
export const departureCities = Object.entries(cityNames) as [CityId, string][];

const keywordsFor = (place: string, extra: string) => [
  `${place} tour packages`, `${place} tour package from India`, `${place} holiday packages`, `${place} trip package`,
  `${place} honeymoon package`, `${place} family tour package`, `${place} group tour package`, `${place} travel agent`,
  ...Object.values(cityNames).flatMap(city => [`${place} tour packages from ${city}`, `${place} trip from ${city}`]),
  `${place} tour packages from Madhya Pradesh`, extra
].join(", ");

export const featuredGuides: Record<string, HolidayGuide> = {
  "bali-tour-packages": {
    place: "Bali",
    quote: {
      mp: "For a honeymoon starting in Ujjain or Dewas, compare a same-day drive to Indore with staying near the airport. Check the local arrival date in Bali before reserving a private villa for the first night.",
      route: "Ubud and South Bali • 5 nights",
      costs: "Compare a standard room with a private pool villa for just the two Ubud nights. For a Nusa Penida day trip, check whether the boat fare includes hotel pickup, island transport and lunch.",
      timing: "If you land late in Denpasar, start at the beach and move to Ubud after breakfast. Keep the last night close enough to the airport for your return flight."
    },
    summary: "Choose a pool villa in Ubud, a family resort in Nusa Dua or a group trip to Nusa Penida.",
    description: "Plan a Bali tour package from Indore and Bhopal with hotels, private transfers, Ubud, Kintamani and Nusa Penida. Ask for a custom quote.",
    keywords: keywordsFor("Bali", "Bali private pool villa package, Ubud and Seminyak tour, Nusa Penida tour, Bali visa on arrival for Indians"),
    intro: "Bali works best when you split the stay. Spend a few nights in Ubud for rice terraces, temples and waterfalls, then move south to Seminyak, Kuta or Nusa Dua for the beach. Roads are slow, so one well-placed hotel change saves more time than a long day trip.",
    trips: [
      ["Bali honeymoon", "5 to 6 nights", "Ubud with a private pool villa, then a beach stay in Seminyak or Nusa Dua. Add a candlelight dinner or a couples' spa session."],
      ["Family Bali trip", "5 nights", "One base in Kuta or Nusa Dua with a private car, Bali Safari, water sports at Tanjung Benoa and an easy Uluwatu sunset."],
      ["Friends and groups", "6 nights", "Seminyak nights, a Nusa Penida day by fast boat, and Mount Batur sunrise for those happy to start before dawn."]
    ],
    stay: [["Ubud", "Rice terraces, cafés and quiet villas"], ["Seminyak", "Beach clubs, shopping and restaurants"], ["Kuta and Legian", "Simple beach hotels close to the airport"], ["Nusa Dua", "Calm beaches and large family resorts"]],
    visa: "Indian passport holders need a visa for Indonesia. Tourists can use the 30-day visa on arrival or apply online for the e-VOA before flying. Bali also collects a separate tourist levy, and Indonesia asks travellers to complete an online arrival declaration.",
    from: {
      indore: "Indore travellers normally connect through Delhi, Mumbai, Bengaluru or a South-East Asian hub. Keep the domestic and international flights on one ticket where possible, so your bags and any missed connection are covered together.",
      bhopal: "From Bhopal, compare a connection through Delhi with one through Mumbai. If the timings leave a short layover, an overnight stop before the international flight is safer than a rushed transfer.",
      delhi: "Delhi gives you a choice of nonstop and one-stop flights to Denpasar. A night departure lands you in Bali with time for a gentle first afternoon, so book an early check-in if you arrive before noon.",
      mumbai: "From Mumbai, compare nonstop flights with one-stop options through Singapore or Kuala Lumpur. A one-stop ticket can also let you add a short city break on the way home."
    },
    faqs: [
      ["Which Bali package is best for a first trip?", "For five nights, spend two in Ubud and three by the beach. Couples can choose a pool villa in Ubud and a Seminyak hotel. Families who prefer one hotel can stay in Nusa Dua and visit Ubud by car."],
      ["How many days are enough for Bali?", "Five nights cover Ubud and one beach area at a comfortable pace. Choose six or seven nights if you want Nusa Penida, the Gili Islands or a slower honeymoon."],
      ["Do Indians need a visa for Bali?", "Yes. Indian tourists can get a 30-day visa on arrival or apply for the e-VOA online before travel. Carry a passport with at least six months' validity and a return ticket."],
      ["What is the best time to visit Bali?", "April to October is the drier season. December to March brings more rain, though showers are often short and hotels outside the holiday weeks are quieter."],
      ["Is vegetarian and Jain food available in Bali?", "Yes. Ubud, Kuta and Seminyak have many vegetarian and Indian restaurants. Tell us about Jain meals in advance so we can plan around your hotel and day tours."]
    ]
  },
  "sri-lanka-tour-packages": {
    place: "Sri Lanka",
    quote: {
      mp: "If family members leave from Jabalpur and Indore, compare meeting at a connecting airport with meeting in Colombo. Ask whether a single car can collect both groups before the drive to Kandy.",
      route: "Kandy, Ella and Unawatuna • 6 nights",
      costs: "Compare the driver and vehicle charges for the whole route, including the final airport drop. List temple and garden admission separately, especially for a family travelling with children.",
      timing: "For a late Colombo arrival, price a separate night in Negombo against shortening the coast stay. A late return flight can preserve the second beach night."
    },
    summary: "Combine the tea hills and Galle Fort, or follow a Ramayana route through Kandy and Nuwara Eliya.",
    description: "Compare Sri Lanka tour packages from Indore and Bhopal. Plan a family holiday, honeymoon or Ramayana tour with a custom itinerary.",
    keywords: keywordsFor("Sri Lanka", "Kandy Ella Galle itinerary, Sri Lanka Ramayana tour"),
    intro: "For a first trip, give the hills and the coast two nights each. With only four nights, choose either Kandy or Ella so you spend less of the holiday in the car.",
    trips: [
      ["Family holiday", "6 nights", "Pair the gardens in Kandy with a morning at Nine Arch Bridge. Leave the last two nights for the beach and a walk around Galle Fort."],
      ["Beach honeymoon", "5 nights", "Choose a hillside stay in Ella for two nights and a small beach hotel near Unawatuna for three. Keep a full day free between excursions."],
      ["Ramayana tour", "4 to 5 nights", "Build a route around Kandy, the Sri Bhakta Hanuman Temple at Ramboda and Seetha Amman Temple near Nuwara Eliya. Share your preferred temple stops before choosing hotels."]
    ],
    stay: [["Kandy", "Lake walks and easy access to the temple"], ["Ella", "Hill views and early starts for walks"], ["Unawatuna", "Beach time close to Galle Fort"], ["Negombo", "A convenient overnight stop for a late arrival or early flight"]],
    visa: "Indian tourists need an approved electronic travel authorisation (ETA) before flying to Sri Lanka. The 30-day tourist ETA is free for Indian tourists under the May 2026 scheme, but you still have to apply. Use your passport details when applying and keep any approval with your travel documents.",
    entrySource: "https://www.immigration.gov.lk/pages_s.php?id=60",
    from: {
      indore: "Compare connections from Indore via Mumbai and Bengaluru by arrival time in Colombo. For a late landing, start with a night near Negombo and leave for Kandy after breakfast.",
      bhopal: "Check the gap between your Bhopal flight and the Colombo departure, especially on separate tickets. If you need an overnight connection, count it separately from your six nights in Sri Lanka.",
      mumbai: "Look for a morning arrival in Colombo so you can reach Kandy on day one. On the return, a later flight to Mumbai makes it easier to spend the final night on the coast.",
      delhi: "For an overnight journey from Delhi, ask about early check-in. If the group wants to rest on arrival, start on the coast and follow the itinerary in reverse."
    },
    faqs: [
      ["Which Sri Lanka package is best for a family with young children?", "For fewer hotel changes, split five nights between Kandy and a beach resort. Add Ella when the family is happy with a longer drive through the hills."],
      ["Can we include a train ride to Ella?", "Ask for a rail option before confirming the hotels. Keep the road transfer as a backup until the train schedule and seats are confirmed."],
      ["Can we combine a Ramayana tour with a beach stay?", "Yes. Allow two extra nights after Nuwara Eliya for the drive to the coast and a full day at the beach."]
    ]
  },
  "singapore-tour-packages": {
    place: "Singapore",
    quote: {
      mp: "For a family travelling from Gwalior via Delhi, include the station-to-airport transfer when comparing routes. If you reach Singapore in the evening, book your first park visit for the next full day.",
      route: "Marina Bay, Universal Studios and Sentosa • 3 nights",
      costs: "The sample includes Universal Studios and selected Sentosa attractions. Ask which admissions and transfers are covered. For a family, compare the total for each child’s age and check whether the room needs an extra bed.",
      timing: "If a connection from Indore or Bhopal brings you in late, move Gardens by the Bay to another evening. Keep the two full days for the parks and check the airport pickup time before adding a city tour on day four."
    },
    summary: "Plan around Sentosa and the Night Safari, or extend your stay with a cruise.",
    description: "Singapore tour packages from Indore and Bhopal with Universal Studios, Sentosa, Gardens by the Bay, hotels and visa support. Get a quote.",
    keywords: keywordsFor("Singapore", "Singapore Malaysia tour package, Universal Studios Singapore package, Sentosa tour, Singapore cruise package, Singapore visa for Indians"),
    intro: "Singapore is one of the easiest first trips abroad for Indian families. Distances are short, the metro is simple and Indian food is easy to find. Three or four nights cover the main sights, and the city pairs well with Malaysia or a cruise.",
    trips: [
      ["Family with children", "4 nights", "Universal Studios, Sentosa, the Night Safari or Bird Paradise, and a free evening at Gardens by the Bay."],
      ["Singapore and Malaysia", "6 to 7 nights", "Three nights in Singapore followed by Kuala Lumpur and Genting Highlands, travelling by coach or a short flight."],
      ["Singapore and cruise", "5 to 6 nights", "City sightseeing joined to a short cruise. Sailing dates decide the plan, so choose the cruise before the flights."]
    ],
    stay: [["Little India", "Indian restaurants and a convenient metro station"], ["Bugis", "Central, with shopping and good transport"], ["Clarke Quay", "Riverside evenings and nightlife"], ["Sentosa", "Resorts close to Universal Studios"]],
    visa: "Indian passport holders need a visa before travelling to Singapore. Applications go through authorised visa agents or a local contact in Singapore. Every visitor also submits the free SG Arrival Card within three days before arrival.",
    from: {
      indore: "From Indore, plan one connection through Delhi, Mumbai, Bengaluru, Hyderabad or Chennai. Families often prefer an evening international flight so the domestic leg can leave Indore at a comfortable hour.",
      bhopal: "Bhopal travellers usually connect in Delhi or Mumbai. Start the visa file before paying for non-refundable tickets, because passports and photographs must match the application exactly.",
      delhi: "Delhi has nonstop flights to Singapore. An overnight departure gives you a full first day, so ask for a hotel that will hold your bags until check-in.",
      mumbai: "Mumbai also has nonstop Singapore flights. If you plan to add Malaysia, ask for an open-jaw ticket that lands in Singapore and returns from Kuala Lumpur."
    },
    faqs: [
      ["How many days do I need in Singapore?", "Three nights cover the highlights. Four nights are better with children, as Universal Studios and Sentosa each deserve most of a day."],
      ["Do Indians get a visa on arrival in Singapore?", "No. Indian tourists need an approved visa before departure. The SG Arrival Card is a separate free form and does not replace the visa."],
      ["Can we combine Singapore and Malaysia?", "Yes. Six or seven nights are comfortable for Singapore, Kuala Lumpur and Genting Highlands. Check the entry rules for both countries before booking."],
      ["When is the best time to visit Singapore?", "Singapore is warm all year, with short showers in any month. February to April is usually drier. School holidays are busier, so book attraction slots early."]
    ]
  },
  "vietnam-tour-packages": {
    place: "Vietnam",
    quote: {
      mp: "If you start in Rewa or Satna, plan both ends of the journey. Compare a return ticket to Hanoi with flying home from Ho Chi Minh City, including the onward train or flight back to MP.",
      route: "Hanoi, Ha Long Bay, Da Nang and Ho Chi Minh City • 6 nights",
      costs: "Ask for the Hanoi to Da Nang and Da Nang to Ho Chi Minh City fares with luggage. Compare the overnight cruise cabin with a day cruise plus a second Hanoi hotel night.",
      timing: "Allow time for the road journey from Ha Long Bay before the Da Nang flight. If the last suitable flight leaves too early, move the cruise or add a night in Hanoi."
    },
    summary: "Choose a Ha Long Bay cruise from Hanoi or a shorter beach break in Da Nang and Hoi An.",
    description: "Vietnam tour packages from Indore and Bhopal covering Hanoi, Ha Long Bay, Da Nang, Hoi An and Ho Chi Minh City. Request a custom quote.",
    keywords: keywordsFor("Vietnam", "Hanoi Ha Long Bay tour package, Da Nang Golden Bridge tour, Hoi An tour, Ho Chi Minh City package, Phu Quoc package, Vietnam e-visa for Indians"),
    intro: "Vietnam is a long, narrow country, so the route matters more than the number of sights. First-time visitors usually fly between Hanoi, Da Nang and Ho Chi Minh City. With less than a week, two regions are more enjoyable than three.",
    trips: [
      ["First trip to Vietnam", "6 to 7 nights", "Hanoi, an overnight Ha Long Bay cruise, Da Nang with Hoi An, and Ho Chi Minh City."],
      ["Central Vietnam break", "4 to 5 nights", "Da Nang beach, Ba Na Hills and the Golden Bridge, and lantern-lit evenings in Hoi An."],
      ["Vietnam honeymoon", "7 nights", "Hanoi and a balcony cabin on Ha Long Bay, followed by a beach resort in Da Nang or Phu Quoc."]
    ],
    stay: [["Hanoi Old Quarter", "Street food, markets and cruise pick-ups"], ["My Khe, Da Nang", "Beach hotels between the city and Hoi An"], ["Hoi An", "Heritage lanes and riverside boutique stays"], ["District 1, Ho Chi Minh City", "Central for sights, food and shopping"]],
    visa: "Indian passport holders need a visa for mainland Vietnam. Most tourists apply for the e-visa on the official government portal, which allows a stay of up to 90 days. Apply at least a week or two before departure and check that your entry airport is correct.",
    from: {
      indore: "From Indore, connect through Delhi, Mumbai or Kolkata, or through Bangkok. Fly into Hanoi and home from Ho Chi Minh City, or the reverse, to avoid paying for the full journey back across the country.",
      bhopal: "Bhopal travellers can reach Vietnam through Delhi or Mumbai. Because the trip already includes internal flights, allow a relaxed first day instead of joining the Ha Long Bay cruise on arrival.",
      delhi: "Delhi has nonstop flights to Vietnam's main cities. Compare an arrival in Hanoi with one in Ho Chi Minh City, then build the internal flights in one direction.",
      mumbai: "From Mumbai, look at nonstop flights to Hanoi and Ho Chi Minh City as well as one-stop fares. Travellers with only five days can focus on Hanoi, Ha Long Bay and Ninh Binh."
    },
    faqs: [
      ["How many days are required for a Vietnam trip?", "Six or seven nights suit Hanoi, Ha Long Bay, Da Nang and Ho Chi Minh City. With four or five nights, choose one or two regions."],
      ["Do Indians need a visa for Vietnam?", "Yes, for a normal mainland trip. The e-visa is the usual choice for tourists. Phu Quoc has a separate exemption with conditions, so check it carefully if you will visit only the island."],
      ["What is the best time to visit Vietnam?", "March and April are pleasant across much of the country. The north is cool from November to February, while Da Nang beaches are best from about March to August."],
      ["Is Vietnam suitable for vegetarians?", "Yes, with a little planning. Hanoi, Da Nang and Ho Chi Minh City have Indian and vegetarian restaurants. Tell the cruise about your meals before you board."]
    ]
  },
  "malaysia-tour-packages": {
    place: "Malaysia",
    quote: {
      mp: "For a group from Sagar, compare the full journey via Bhopal and Jabalpur. If you arrive in Kuala Lumpur on different flights, ask for separate pickup costs before choosing one shared transfer.",
      route: "Kuala Lumpur and Genting Highlands • 4 nights",
      costs: "A day trip to Genting keeps all four nights in Kuala Lumpur. Ask whether the cable car and theme park tickets are separate. For Langkawi, add island flights and checked bags to both sides of the comparison.",
      timing: "If you fly back from Langkawi via Kuala Lumpur, check terminal changes and baggage collection before choosing the connection to India."
    },
    summary: "Add a Genting Highlands day trip to Kuala Lumpur or fly on to Langkawi for a beach stay.",
    description: "Malaysia tour packages from Indore and Bhopal with Kuala Lumpur, Genting Highlands, Batu Caves and Langkawi. Request a tailored quote.",
    keywords: keywordsFor("Malaysia", "Kuala Lumpur tour package, Genting Highlands package, Langkawi honeymoon package, Malaysia Singapore tour package, Malaysia visa for Indians"),
    intro: "Malaysia gives you a modern city, a cool hill resort and island beaches in one trip. Kuala Lumpur and Genting Highlands are the easy first choice for families. Add Langkawi for beaches, or Singapore for a two-country holiday.",
    trips: [
      ["Kuala Lumpur and Genting", "4 nights", "Petronas Twin Towers, Batu Caves, a Putrajaya visit and a day or night in Genting Highlands."],
      ["Langkawi honeymoon", "5 to 6 nights", "Two nights in Kuala Lumpur, then a Langkawi beach resort with the cable car, mangroves and a sunset cruise."],
      ["Malaysia and Singapore", "6 to 7 nights", "Kuala Lumpur, Genting Highlands and Singapore, travelling one way between the two countries."]
    ],
    stay: [["Bukit Bintang", "Shopping, food streets and family hotels"], ["KLCC", "Close to the Petronas Towers and the park"], ["Genting Highlands", "Theme parks and cool weather"], ["Langkawi", "Beach resorts and island tours"]],
    visa: "Malaysia's visa-free entry for Indian tourists ends on 31 December 2026. Confirm the current process with Malaysian immigration or the High Commission before booking. Visitors also file the free Malaysia Digital Arrival Card (MDAC) within three days before arrival.",
    entrySource: "https://www.imi.gov.my/index.php/en/main-services/visa/visa-requirement-by-country/",
    from: {
      indore: "From Indore, connect to Kuala Lumpur through Delhi, Mumbai, Bengaluru, Hyderabad or Chennai. Southern hubs can have useful timings, so do not limit the search to Delhi and Mumbai.",
      bhopal: "Bhopal travellers can connect through Delhi, Mumbai, Bengaluru or Hyderabad. Compare the total travel time and baggage allowance, as some low-cost fares do not include checked bags.",
      delhi: "Delhi has nonstop flights to Kuala Lumpur. A four-night trip fits well around a long weekend, with Genting as a day trip if you want to keep one hotel.",
      mumbai: "Mumbai has nonstop flights to Kuala Lumpur. If Langkawi is on your list, check the onward flight time before choosing your arrival, so you do not need an extra airport night."
    },
    faqs: [
      ["How many days are enough for Malaysia?", "Four nights are enough for Kuala Lumpur and Genting Highlands. Plan six nights if you add Langkawi, or six to seven with Singapore."],
      ["Do Indians need a visa for Malaysia in 2027?", "Malaysian immigration lists the Indian exemption through 31 December 2026. For a 2027 arrival, plan for a visa unless the authority confirms an extension. The MDAC arrival form is required separately."],
      ["Is it better to stay in Genting or visit for the day?", "A day trip suits most short holidays. Stay one night if your children want the theme parks or you would like a slower evening in the hills."],
      ["What is the best time to visit Malaysia?", "Kuala Lumpur can be visited all year. Langkawi is usually driest from about December to March, which also makes it a busy season."]
    ]
  },
  "dubai-tour-packages": {
    place: "Dubai",
    quote: {
      mp: "Travelling from Ratlam or Ujjain via Indore? Include your drive home in the return plan. Compare the cost of a late pickup with a daytime arrival before choosing the last flight from Dubai.",
      route: "Dubai and Abu Dhabi • 4 nights",
      costs: "Compare a shared desert safari with a private vehicle for your group. Check the Burj Khalifa floor and time slot on each quote and price Ferrari World separately from the Abu Dhabi transfer.",
      timing: "If the flight reaches Dubai after the dhow cruise pickup, move the cruise to the second evening and choose a daytime tower ticket."
    },
    summary: "Pair a desert safari with a Marina cruise, or reserve a full day for a family theme park.",
    description: "Dubai tour packages from Indore and Bhopal with desert safari, Burj Khalifa, Abu Dhabi, hotels and visa support. Ask for your quote.",
    keywords: keywordsFor("Dubai", "Dubai desert safari package, Burj Khalifa tour, Dubai Abu Dhabi tour package, Dubai visa from Indore, Dubai New Year package"),
    intro: "Dubai fits a short holiday because flights from India are quick and most sights can be reached in under an hour. Four nights cover the city, a desert safari and Abu Dhabi. Plan outdoor sights for the morning or evening outside the winter months.",
    trips: [
      ["Dubai highlights", "4 nights", "Burj Khalifa, Dubai Mall, the Marina, a dhow cruise, a desert safari and one day in Abu Dhabi."],
      ["Dubai with children", "5 nights", "Add a theme park, the aquarium and Miracle Garden in season, with one free afternoon by the pool."],
      ["Couples and celebrations", "4 to 5 nights", "Marina or Palm hotel, a yacht cruise, a private desert dinner and time for shopping."]
    ],
    stay: [["Deira and Bur Dubai", "Indian food, markets and good-value hotels"], ["Downtown", "Burj Khalifa and Dubai Mall nearby"], ["Dubai Marina and JBR", "Beach, restaurants and evening walks"], ["Palm Jumeirah", "Resorts for a special stay"]],
    visa: "Most Indian tourists need a UAE visa approved before departure. Some travellers holding an eligible visa or residence permit from another country may qualify for a visa on arrival, but those conditions change. Keep a return ticket, hotel booking and a passport with at least six months' validity.",
    from: {
      indore: "From Indore, compare any Gulf service running that season with connections through Delhi, Mumbai or Ahmedabad. Schedules change between summer and winter. Some travellers land in Sharjah or Abu Dhabi and continue by road.",
      bhopal: "From Bhopal, check seasonal Gulf flights first, then compare Delhi and Mumbai connections. Arriving in Sharjah can work well if your hotel is in Deira, but include the road transfer.",
      delhi: "Delhi has many daily flights to Dubai, so you can choose timings around work. A Friday evening departure can give you a full four-night trip with few leave days.",
      mumbai: "Mumbai has frequent flights to Dubai, plus services to Abu Dhabi and Sharjah. Compare the three airports with transfer time included, not only the air fare."
    },
    faqs: [
      ["How many days are enough for Dubai?", "Four nights cover Dubai's main sights, a desert safari and Abu Dhabi. Add a night for theme parks or a slower trip with children."],
      ["Is a visa required for Dubai from India?", "Yes, most Indian passport holders need an approved UAE visa before they fly. Our team can tell you which documents to prepare for your case."],
      ["What is the best time to visit Dubai?", "November to March has the most comfortable weather. Summer is very hot, but indoor attractions are open and the city is quieter."],
      ["Can we visit Abu Dhabi on a Dubai trip?", "Yes. A full-day visit usually covers Sheikh Zayed Grand Mosque and either Yas Island or the Corniche. Dress modestly for the mosque and check if a visit slot is needed."]
    ]
  },
  "thailand-tour-packages": {
    place: "Thailand",
    quote: {
      mp: "If friends from Bhopal and Indore meet in Bangkok, check the arrival airport and time on both tickets. For a shared transfer to Pattaya, compare the wait for the second group with the cost of two cars.",
      route: "Bangkok and Pattaya • 4 nights",
      costs: "Check whether your quote covers both Bangkok airport transfers and the Pattaya drive. Separate the Coral Island boat trip from optional water sports. For Phuket and Krabi, request a separate beach itinerary.",
      timing: "Check which Bangkok airport appears on each ticket. With an early return flight, stay in Pattaya first and finish in Bangkok to avoid a long drive on departure day."
    },
    summary: "Compare Bangkok and Pattaya for shopping and nightlife with Phuket and Krabi for island trips.",
    description: "Thailand tour packages from Indore and Bhopal for Bangkok, Pattaya, Phuket and Krabi with hotels and transfers. Request your quote.",
    keywords: keywordsFor("Thailand", "Bangkok Pattaya tour package, Phuket Krabi package, Thailand group tour, Bangkok flight from Indore, Thailand visa for Indians"),
    intro: "Choose your Thailand route by mood. Bangkok and Pattaya suit a short trip with shopping and nightlife. Phuket and Krabi suit beaches, islands and honeymoons. Trying to fit all four into five days usually means too much time on the road.",
    trips: [
      ["Bangkok and Pattaya", "4 to 5 nights", "Coral Island, Bangkok temples, shopping and a Chao Phraya dinner cruise."],
      ["Phuket and Krabi", "5 to 6 nights", "Phi Phi and the Four Islands, old Phuket Town and quiet time on the beach."],
      ["Group and corporate trips", "4 nights", "Pattaya or Bangkok with a private coach, meeting space, a gala dinner and group meals."]
    ],
    stay: [["Sukhumvit, Bangkok", "Skytrain access, malls and Indian food"], ["Central Pattaya", "Close to the beach and nightlife"], ["Patong, Phuket", "Lively beach area with many hotels"], ["Ao Nang, Krabi", "Good base for island tours"]],
    entrySource: "https://newdelhi.thaiembassy.org/en/page/visa",
    visa: "The Thai embassy lists a 30-day visa exemption for ordinary Indian passport holders visiting for tourism. Confirm this with the Thai embassy before booking. Everyone must also complete the free Thailand Digital Arrival Card (TDAC) within three days before arrival.",
    from: {
      indore: "Air India Express listed nonstop Indore to Bangkok flights in its winter 2026 schedule. Check that the days suit your trip. If they do not, compare connections through Delhi, Mumbai or Kolkata.",
      bhopal: "From Bhopal, one option is to travel to Indore for a nonstop Bangkok flight. Compare the road journey and flight days with a connection from Bhopal through Delhi or Mumbai.",
      delhi: "Delhi has nonstop flights to Bangkok and Phuket. For a beach holiday, flying straight to Phuket saves a day that would otherwise go on the Bangkok connection.",
      mumbai: "From Mumbai, compare nonstop flights to Bangkok and Phuket. Arriving in one and returning from the other works well if you want both the city and the islands."
    },
    faqs: [
      ["How many days are enough for Thailand?", "Four or five nights suit Bangkok and Pattaya. Choose six nights or more if you want Phuket and Krabi with Bangkok."],
      ["Is there a direct flight from Indore to Bangkok?", "Air India Express included Indore to Bangkok in its winter 2026 schedule. Flight days can change, so check the dates before fixing your hotels."],
      ["Do Indians need a visa for Thailand?", "The Thai embassy allows up to 30 days without a visa for tourism on an ordinary Indian passport. Confirm the rule with the Thai embassy, and complete the TDAC before arrival."],
      ["Phuket or Pattaya: which is better?", "Pattaya is easier for a short Bangkok trip. Phuket has better island tours and beach resorts, and suits couples or a longer stay."]
    ]
  },
  "goa-tour-packages": {
    place: "Goa",
    quote: {
      mp: "For a group from Ratlam, compare train fares and a station pickup with the drive to Indore, flights and airport transfers. For a three-night stay, count the beach time left after the outward and return journeys.",
      route: "North Goa beaches, Old Goa and Panjim • 3 nights",
      costs: "Compare the train or flight fare plus the transfer to your hotel. Ask for pickup from your actual station or airport and check whether the quote covers the river cruise. Budget separately for water sports.",
      timing: "With a morning train arrival, ask the hotel about bag storage or early check-in. For a late flight from Indore or Bhopal, keep the first evening near your hotel and start the North Goa tour the next morning."
    },
    summary: "Stay near Anjuna for evenings out or choose a quieter beach resort around Benaulim.",
    description: "Goa tour packages from Indore and Bhopal for couples, families and groups. Compare North and South Goa stays and request a custom quote.",
    keywords: keywordsFor("Goa", "North Goa package, South Goa resort package, Goa beach resort booking, Goa bachelor trip, Goa flight package from Indore"),
    intro: "North Goa has the busy beaches, cafés and nightlife. South Goa has quieter sands and larger resorts. Pick your side first, since crossing the state every day takes time. Four nights let you enjoy one area and still take a day tour.",
    trips: [
      ["Friends in North Goa", "3 to 4 nights", "Stay near Calangute, Baga or Anjuna, with water sports, forts and late evenings."],
      ["South Goa honeymoon", "4 nights", "A quiet resort near Colva, Benaulim or Cavelossim with Palolem beach and a river cruise."],
      ["Goa with family", "4 nights", "A beach resort with a pool, Old Goa churches, a spice plantation and dolphin spotting."]
    ],
    stay: [["Calangute and Baga", "Nightlife, shacks and water sports"], ["Candolim", "Family hotels close to the action"], ["Panjim", "Heritage streets and river cruises"], ["Colva and Cavelossim", "Quiet beaches and larger resorts"]],
    visa: "Indian citizens do not need a visa for Goa. Carry a valid government photo ID for flights and hotel check-in. Foreign nationals should carry their passport and Indian visa.",
    from: {
      indore: "From Indore, compare direct flights on your dates with a train or overnight bus. Check which airport you will use: Dabolim is handier for South Goa and Mopa for the northern beaches.",
      bhopal: "From Bhopal, compare a connecting flight with a direct train to Madgaon or a nearby station. The train takes longer but suits groups with more luggage. Book early for holiday weeks.",
      delhi: "Delhi has frequent flights to both Goa airports. Match the airport to your hotel, because a transfer from Mopa to the far south can take a large part of the afternoon.",
      mumbai: "Mumbai gives you the most choice: a short flight, an overnight train or a drive along the coast. The train can be a good pick for a long weekend if you book early."
    },
    faqs: [
      ["Is North Goa or South Goa better?", "Choose North Goa for nightlife, water sports and cafés. Choose South Goa for quieter beaches, resorts and a slower honeymoon or family break."],
      ["How many days are enough for Goa?", "Three nights suit a quick break in one area. Four nights give you time for a day tour as well as the beach."],
      ["What is the best time to visit Goa?", "November to February has the most comfortable weather. June to September is the monsoon, when Goa is green but many beach shacks and water sports are closed."],
      ["Which airport should I choose for Goa?", "Dabolim (GOI) is closer to South Goa and Panjim. Manohar International at Mopa (GOX) is convenient for the far northern beaches. Compare transfer times before booking."]
    ]
  }
};

export const holidayGuides: Record<string, HolidayGuide> = {
  ...featuredGuides,
  "europe-tour-packages": {
    place: "Europe",
    quote: {
      mp: "For travellers from Gwalior meeting an Indore group in Delhi, check the train arrival and terminal transfer before choosing the flight to Paris. Include any overnight stay when comparing the two routes.",
      route: "Paris and Lucerne • 6 nights",
      costs: "Compare the cost of returning to Paris by rail with flying home from Zurich. Ask for reserved train seats, mountain excursions and local taxes as separate items so you can compare a group tour with a private itinerary.",
      timing: "Check your Paris arrival date after the overnight flight. On the way back, compare the first train from Lucerne with your Zurich check-in time before paying for an airport hotel."
    },
    summary: "Compare a Paris and Switzerland holiday with a slower Swiss rail trip or a longer route into Italy.",
    description: "Plan a Europe tour package from Indore or Bhopal. Compare six nights in Paris and Lucerne with Swiss honeymoon and family itineraries, flights and rail costs.",
    keywords: keywordsFor("Europe", "Switzerland honeymoon, Paris and Switzerland itinerary, Europe family holiday"),
    intro: "Count your nights in Europe separately from overnight flights out of India. With one week, two hotel bases give you four full sightseeing days and just one day moving between cities.",
    trips: [
      ["Paris and Switzerland family tour", "6 nights", "Spend three nights in Paris and three in Lucerne. Choose a lakeside hotel within walking distance of the station to avoid another transfer with luggage."],
      ["Switzerland honeymoon", "7 nights", "Spend four nights in the Bernese Oberland and three in Lucerne. Keep two possible days open for your mountain excursion so you can choose the clearer morning."],
      ["France, Switzerland and Italy", "10 nights", "After Paris and Lucerne, add two nights each in Milan and Venice. Compare a flight home from Venice with the cost of returning to Milan by rail."]
    ],
    stay: [["Paris near Gare de Lyon", "An easier start for the train to Basel"], ["Lucerne old town", "Walk to the waterfront, boats and station"], ["Zurich Airport", "Consider the last night here for an early flight"]],
    visa: "For the France and Switzerland route, check Schengen visa requirements before paying for non-refundable travel. For a holiday split equally between these two countries with the same purpose in each, apply through the country you enter first if a visa is required.",
    entrySource: "https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/applying-schengen-visa_en",
    from: {
      indore: "Compare Indore to Paris via Mumbai or Delhi with a return from Zurich to Indore. If an overnight flight arrives before hotel check-in, ask the Paris hotel about luggage storage before booking a morning tour.",
      bhopal: "Check the last flight home to Bhopal from Delhi or Mumbai before choosing the Zurich departure. Compare the cost of a night at the Indian gateway with a later flight out of Europe and one extra night in Zurich.",
      delhi: "Compare a Paris return fare with flying home from Zurich. Include the train back to Paris and a possible airport hotel in the return fare.",
      mumbai: "For a late departure from Mumbai, check which calendar day you arrive in Paris before reserving the first hotel night."
    },
    faqs: [
      ["Can we visit Paris and Switzerland in seven days?", "Yes, if you have six nights on the ground. Allow separate time for the flights from Madhya Pradesh and the journey home."],
      ["Should we buy a Swiss rail pass?", "List the Basel to Lucerne and airport trains, lake boats and mountain rides you plan to take. Compare the individual fares with the pass price plus any remaining supplements."],
      ["Can we add Italy to a family tour?", "Allow four more nights for Milan and Venice. If school holidays limit you to a week, keep the two-country route or spend the week in Italy."]
    ]
  }
};

export type CityPage = {
  id: string;
  city: string;
  path: string;
  title: string;
  heading: string;
  description: string;
  keywords: string;
  intro: string;
  service: string;
  planning: [title: string, text: string][];
  faqs: QA[];
  guideCity?: CityId;
};

const placeList = "Bali, Dubai, Vietnam, Sri Lanka, Thailand, Singapore, Malaysia, Europe and Goa";
const cityKeywords = (city: string) => [
  `travel agency in ${city}`, `best travel agency in ${city}`, `travel agent in ${city}`, `tour packages from ${city}`,
  `international tour packages from ${city}`, `honeymoon packages from ${city}`, `family tour packages from ${city}`, `tour operator ${city}`,
  ...Object.values(holidayGuides).map(({ place }) => `${place} tour package from ${city}`)
].join(", ");

export const mpDepartures = [
  { city: "Indore", advice: "Compare a single ticket with separate bookings for your connecting flight. If you are joining relatives in Mumbai, check that everyone leaves from the same airport.", path: "/travel-agency-in-indore" },
  { city: "Bhopal", advice: "Compare a flight from Bhopal with a drive to Indore. Include the journey home after the return flight, especially if it lands late.", path: "/travel-agency-for-bhopal" },
  { city: "Ujjain", advice: "For an early departure from Indore, compare a pickup in Ujjain with a night near the airport. Add extra time if your group is visiting Mahakaleshwar first." },
  { city: "Jabalpur", advice: "Compare starting at Jabalpur airport with taking an overnight train to your connecting city. Allow time to get from the station to the international terminal." },
  { city: "Gwalior", advice: "If you travel to Delhi by train, check the arrival station before arranging an airport transfer. For a morning international flight, consider arriving the previous evening." },
  { city: "Rewa", advice: "If relatives are joining from Satna, compare meeting on the train with meeting at the departure airport. Share both starting points when you enquire." },
  { city: "Sagar", advice: "Compare the journey to Bhopal with the journey to Jabalpur for your dates. Count the time between reaching the city and checking in at the airport." },
  { city: "Dewas", advice: "For a shared car to Indore airport, agree on one meeting point in Dewas. Tell us how many large suitcases the group will carry." },
  { city: "Ratlam", advice: "For Goa, compare rail travel from Ratlam with a flight from Indore. Check the distance from your arrival station to the resort before choosing a beach." }
];

export const cityPages: CityPage[] = [
  {
    id: "indore", guideCity: "indore", city: "Indore", path: "/travel-agency-in-indore",
    title: "Travel Agency in Indore, Palasia | Tour Packages from Indore",
    heading: "Travel agency in Indore for holiday and tour packages",
    description: `Flexi Global Holidays is a travel agency in Palasia, Indore. Plan ${placeList} trips with flights, hotels, transfers and visa support.`,
    keywords: cityKeywords("Indore") + ", travel agency in Palasia Indore, visa agent in Indore",
    intro: `Our head office is in Shekhar Central, Palasia, so you can discuss your trip in person, by phone or on WhatsApp. We plan ${placeList} holidays for couples, families, friends and company groups from Indore.`,
    service: "Visit our Palasia office or send your dates online. Nearby travellers from Ujjain, Dewas, Dhar and Ratlam can plan by phone and fly from Indore.",
    planning: [
      ["Check for a nonstop flight first", "Indore has many domestic routes and a small number of international services that change by season. We compare nonstop options with connections before suggesting your dates."],
      ["Protect your connection", "For most international trips you will change in Delhi, Mumbai or Bengaluru. One ticket for the whole journey is usually safer than two separate bookings."],
      ["Start the passport and visa file early", "Check that every passport has at least six months' validity. Match the spelling on tickets, hotels and visa forms, particularly for children."]
    ],
    faqs: [
      ["How do I choose the best travel agency in Indore for a Bali honeymoon?", "Ask for a day-by-day plan showing the connection from Indore, the exact villa category in Ubud and the beach hotel location. Check whether transfers are private and what happens to your first hotel night if your flight changes."],
      ["Where is the Flexi Global Holidays office in Indore?", "Our head office is at 919, 9th floor, Shekhar Central, Palasia, Indore. Call before you visit so the right person is available for your trip."],
      ["Which international trips are popular from Indore?", "Thailand, Dubai, Bali, Singapore, Vietnam and Malaysia are good choices for a first or second trip abroad. The best fit depends on your dates, visa time and flight connection."],
      ["Can you arrange a customised tour from Indore?", "Yes. Send your travel dates, number of people, hotel preference and meal needs. We will suggest a route and share a quote for your group."]
    ]
  },
  {
    id: "bhopal", guideCity: "bhopal", city: "Bhopal", path: "/travel-agency-for-bhopal",
    title: "Travel Agency for Bhopal | Tour Packages from Bhopal",
    heading: "Tour packages from Bhopal for families, couples and groups",
    description: `Planning a trip from Bhopal? Flexi Global Holidays arranges ${placeList} packages with flights, hotels, transfers and visa support.`,
    keywords: cityKeywords("Bhopal") + ", travel agent for Bhopal, visa assistance Bhopal",
    intro: `We plan ${placeList} trips for travellers starting in Bhopal. Our nearest office is in Indore, and most Bhopal bookings can be completed by phone, email and WhatsApp.`,
    service: "We serve travellers across Bhopal from our Indore office. Our team handles your enquiry by phone and WhatsApp and shares itineraries and documents online. You are also welcome to visit us in Palasia, Indore.",
    planning: [
      ["Compare Bhopal and Indore airports", "Delhi and Mumbai are the usual connections from Bhopal. For some trips, travelling to Indore for a better flight can save a layover, so compare the door-to-door time."],
      ["Leave room for the domestic leg", "Choose a sensible gap between your Bhopal flight and the international departure. For an early morning flight, a night near the Delhi or Mumbai airport may be the calmer choice."],
      ["Plan group trips from several towns", "Travellers from Sehore, Vidisha, Raisen or Hoshangabad can meet in Bhopal or join at the international airport. Share each person's starting point with the enquiry."]
    ],
    faqs: [
      ["Which tour package is best for a short break from Bhopal?", "For three nights, compare a Goa train or flight with your hotel check-in time. With four or five nights, consider Dubai or Bangkok if your connections leave enough time for sightseeing. For Bali, allow at least five nights on the island."],
      ["Do you provide travel services in Bhopal?", "Yes. We plan flights, hotels, transfers and visa support for Bhopal travellers by phone, email and WhatsApp. Our nearest office is in Palasia, Indore, if you prefer to meet."],
      ["Can I travel abroad directly from Bhopal?", "International services from Bhopal are limited and seasonal. Most travellers connect through Delhi or Mumbai. We check the current options for your dates."],
      ["Do you arrange trains as well as flights to Goa?", "Share your preferred way to travel. We can plan the hotel, transfers and sightseeing around either a flight or a train arrival in Goa."]
    ]
  },
  {
    id: "delhi", guideCity: "delhi", city: "Delhi", path: "/travel-agency-for-delhi",
    title: "Tour Packages from Delhi NCR | International & Goa Holidays",
    heading: "Tour packages from Delhi NCR with nonstop and flexible routes",
    description: `Compare ${placeList} tour packages from Delhi, Noida and Gurugram. Flexi Global Holidays plans hotels, transfers and visa support.`,
    keywords: cityKeywords("Delhi") + ", tour packages from Delhi NCR, travel agent for Noida and Gurugram",
    intro: `Delhi travellers have a wide choice of nonstop international flights, so you can plan around your leave and hotel instead of a long connection. We arrange ${placeList} trips for travellers across Delhi, Noida, Gurugram, Ghaziabad and Faridabad.`,
    service: "We serve travellers across Delhi NCR from our Indore and Mumbai offices. Plan your full trip by phone, email and WhatsApp, with itineraries and documents shared online.",
    planning: [
      ["Use a long weekend well", "Dubai, Thailand, Malaysia and Goa work for four-night trips. Bali and Vietnam are better with five nights or more, as the flights and transfers take longer."],
      ["Check the airport and terminal", "Delhi NCR travellers may see departures from different airports and terminals. Confirm yours before booking a cab, particularly when the group starts from Noida and Gurugram."],
      ["Allow for winter fog", "December and January fog can delay early flights. Choose a later departure or a longer connection if you have a cruise or a fixed tour on the first day."]
    ],
    faqs: [
      ["Do you provide travel services in Delhi NCR?", "Yes. We plan trips for travellers in Delhi, Noida, Gurugram, Ghaziabad and Faridabad by phone, email and WhatsApp. Our offices are in Indore and Mumbai."],
      ["Which international trips suit a four-night break from Delhi?", "Dubai, Bangkok and Pattaya, Kuala Lumpur and Singapore fit four nights well. Choose flights that do not use up your first or last day."],
      ["Can travellers from Noida and Gurugram join the same package?", "Yes. Share the pick-up needs with your enquiry. The group can travel separately to the airport and use one set of hotels and transfers at the destination."]
    ]
  },
  {
    id: "mumbai", guideCity: "mumbai", city: "Mumbai", path: "/travel-agency-in-mumbai",
    title: "Tour Packages from Mumbai | Travel Agency in Dahisar East",
    heading: "Tour packages from Mumbai with a local branch in Dahisar East",
    description: `Flexi Global Holidays has a branch in Dahisar East, Mumbai. Plan ${placeList} tours with hotels, transfers and visa support.`,
    keywords: cityKeywords("Mumbai") + ", travel agency in Dahisar, travel agent in Borivali and Mira Road, tour packages from Thane",
    intro: `Our Mumbai branch is in Dahisar East, close to Borivali and Mira Road. We plan ${placeList} holidays for individuals, families and company groups from Mumbai, Thane and Navi Mumbai.`,
    service: "Call to arrange a visit to the Dahisar East branch, or plan the full trip by phone and WhatsApp.",
    planning: [
      ["Compare nonstop and one-stop trips", "Mumbai has nonstop flights to many Gulf and South-East Asian cities. A one-stop fare may still be useful if you want to add Singapore or Kuala Lumpur to the same holiday."],
      ["Pick the right airport", "Check whether your flight leaves from Mumbai or Navi Mumbai before you book a cab. The difference matters for travellers from Dahisar, Thane and Panvel."],
      ["Choose how you reach Goa", "Flights save time, trains work well for a long weekend and a road trip gives you stops along the Konkan. Pick your hotel area after you decide how you will arrive."]
    ],
    faqs: [
      ["How should I compare international tour packages from Mumbai?", "Compare the actual nights at the destination, especially for overnight flights. For Vietnam, check whether the itinerary includes internal flights. For Thailand, look at island transfers and the last boat time before booking your return flight."],
      ["Where is your Mumbai branch?", "Our branch is at A-704, Sai Shraddha CHS Phase 1, Dahisar East, Mumbai. Please call before visiting."],
      ["Which trips are easy from Mumbai for a first holiday abroad?", "Dubai, Singapore and Thailand are simple first trips with frequent flights and plenty of Indian food. Bali and Vietnam are good if you have five nights or more."],
      ["Do you plan company trips from Mumbai?", "Yes. We plan incentive trips, offsites and exhibition travel. Share your group size, dates and any meeting or dinner needs."]
    ]
  },
  {
    id: "madhya-pradesh", city: "Madhya Pradesh", path: "/tour-packages-from-madhya-pradesh",
    title: "Tour Packages from Madhya Pradesh | Indore & Bhopal",
    heading: "International and Goa tour packages from Madhya Pradesh",
    description: "Compare Goa, Vietnam, Bali, Singapore, Sri Lanka, Dubai, Thailand and Malaysia tour packages from Madhya Pradesh. Plan departures from Indore, Bhopal and other MP cities.",
    keywords: cityKeywords("Madhya Pradesh") + ", MP travel agency, best travel agency in MP, tour packages from Ujjain, tour packages from Gwalior, tour packages from Jabalpur",
    intro: "Our Indore team compares the journey from your home to the airport, flight connections and hotel check-in times. Family members leaving from different MP cities can join the same holiday.",
    service: "Meet us in Indore, or plan online from Bhopal, Ujjain, Gwalior, Jabalpur, Sagar, Rewa, Ratlam or any other city in the state.",
    planning: [
      ["Three or four nights", "For Goa, match your train station or arrival airport to the beach you want. For Dubai or Singapore, count the full days available for attractions after flight connections."],
      ["Five or six nights", "Compare a Bali villa and beach stay with Bangkok and Pattaya in Thailand or Kuala Lumpur and Genting Highlands in Malaysia. Allow for a connection from MP before booking a boat trip or an early morning tour."],
      ["A week or longer", "In Vietnam, fly into Hanoi and return from Ho Chi Minh City to avoid backtracking. In Sri Lanka, allow two nights each for Kandy, Ella and the south coast."]
    ],
    faqs: [
      ["Which cities in Madhya Pradesh do you serve?", "We help travellers across the state, including Indore, Bhopal, Ujjain, Gwalior, Jabalpur, Dewas, Ratlam, Sagar and Rewa. Our office is in Palasia, Indore."],
      ["Which airport is best for an international trip from MP?", "Indore offers the widest choice for much of western and central MP. Gwalior and northern districts may find Delhi easier. Compare the total travel time, not only the fare."],
      ["Can relatives from different MP cities travel together?", "Yes. Each family can start from its own city and meet at the connecting airport or the hotel. Send us all the starting points in one enquiry."]
    ]
  }
];
