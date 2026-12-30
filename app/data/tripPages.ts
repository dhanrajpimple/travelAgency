import type { QA } from "./holidayGuides";

// Pages for searches that compare destinations, such as "international tour packages from Indore".
// Single-destination searches belong to /packages/<slug>, so do not add city and destination pairs here.
export type TripPage = {
  path: string;
  label: string;
  from: string;
  title: string;
  heading: string;
  description: string;
  keywords: string;
  intro: string;
  compareTitle: string;
  columns: [string, string, string];
  // The first item is a /packages/ slug with a holiday guide.
  rows: [slug: string, nights: string, second: string, third: string][];
  sections: { title: string; items: [name: string, text: string][] }[];
  faqs: QA[];
};

export const tripPages: TripPage[] = [
  {
    path: "/international-tour-packages-from-indore",
    label: "International tours from Indore",
    from: "Indore",
    title: "International Tour Packages from Indore | Flexi Global",
    heading: "International tour packages from Indore",
    description: "Compare international tour packages from Indore to Dubai, Thailand, Bali, Vietnam, Singapore, Malaysia, Europe and Sri Lanka by nights, visa and flight route.",
    keywords: "international tour packages from Indore, foreign tour packages from Indore, international trip from Indore, Dubai tour package from Indore, Thailand tour package from Indore, Bali tour package from Indore",
    intro: "We plan trips from Indore to eight destinations abroad. This page compares them by the nights you need, the visa and the way you get there, so you can shortlist two before asking for a quote.",
    compareTitle: "Compare eight international trips from Indore",
    columns: ["Nights to plan", "Entry for Indian tourists", "Getting there from Indore"],
    rows: [
      ["europe-tour-packages", "6 to 10", "Check Schengen visa requirements for France and Switzerland", "Compare Paris arrival and Zurich return via Delhi or Mumbai"],
      ["dubai-tour-packages", "4 to 5", "Visa approved before travel", "Check Gulf flights from Indore for your season, then Delhi, Mumbai or Ahmedabad"],
      ["thailand-tour-packages", "4 to 6", "Visa-free for up to 30 days, plus the online arrival card", "Check the Indore to Bangkok flight days first, then Delhi, Mumbai or Kolkata"],
      ["bali-tour-packages", "5 to 7", "Visa on arrival or e-VOA", "One or two stops, usually through Mumbai, Delhi or Bengaluru"],
      ["vietnam-tour-packages", "5 to 7", "E-visa before travel", "Through Delhi, Mumbai or Kolkata. Land in one city and return from another"],
      ["singapore-tour-packages", "3 to 4", "Visa through an authorised agent", "One stop through a metro airport, with southern hubs worth checking"],
      ["malaysia-tour-packages", "4 to 6", "Check visa requirements for arrivals after December 2026", "One stop, often through Chennai, Bengaluru or Hyderabad"],
      ["sri-lanka-tour-packages", "4 to 6", "ETA approved before travel", "Through Mumbai, Bengaluru or Chennai to Colombo"]
    ],
    sections: [
      { title: "How to shortlist your trip", items: [
        ["You have only five days off", "Look at Dubai, Bangkok with Pattaya, or Singapore. Bali and Vietnam lose too much time to travel on a trip this short."],
        ["You are travelling with parents", "Singapore and Dubai have short transfers and plenty of Indian food. In Sri Lanka and Vietnam, plan fewer hotel changes and a private car."],
        ["You are leaving at short notice", "Compare Thailand, Bali and Sri Lanka first. Dubai, Singapore and Malaysia need a visa decision before you can safely pay for fixed tickets."]
      ] },
      { title: "What to check in a tour quote", items: [
        ["Where the price starts", "Ask if the quote begins at Indore airport or at Delhi or Mumbai. A land-only package leaves out all flights."],
        ["Nights at the destination", "An overnight flight can be counted as a night. Count hotel nights when you compare two agencies."],
        ["What is left out", "Look for visa fees, travel insurance, checked baggage, tourist levies, tips and lunches. Ask for these in writing."]
      ] }
    ],
    faqs: [
      ["Which international trip is easiest from Indore?", "Thailand and Dubai are usually the simplest to compare first, because flights from Indore may run in your season and four nights are enough. Check the flying days before you fix your leave."],
      ["Which countries can Indians visit from Indore without a visa in advance?", "Thailand is visa-free for short tourist stays and Bali offers a visa on arrival. Both still have online arrival formalities. Sri Lanka needs an approved ETA before you fly."],
      ["How early should I book an international tour from Indore?", "Allow six to eight weeks for ordinary dates. For Diwali, Christmas and the May school holidays, start three months ahead, since the connecting flight from Indore can fill up as well."],
      ["Can I meet someone in Indore before booking?", "Yes. Our office is at 919, 9th floor, Shekhar Central, Palasia. Call first, and bring passport copies and your preferred dates."]
    ]
  },
  {
    path: "/international-tour-packages-from-bhopal",
    label: "International tours from Bhopal",
    from: "Bhopal",
    title: "International Tour Packages from Bhopal | Flexi Global",
    heading: "International tour packages from Bhopal",
    description: "Plan an international tour from Bhopal. Choose between flying via Delhi, Mumbai or Indore, then compare Dubai, Thailand, Bali, Singapore, Vietnam and Europe.",
    keywords: "international tour packages from Bhopal, foreign tour packages from Bhopal, international trip from Bhopal, Dubai tour package from Bhopal, Thailand tour package from Bhopal, Vietnam tour package from Bhopal",
    intro: "From Bhopal, the first decision is where you leave India. The right gateway can save a hotel night and make the return journey easier, so choose it together with the destination.",
    compareTitle: "Match your destination to a gateway",
    columns: ["Nights to plan", "Gateway to check first", "Tip for Bhopal travellers"],
    rows: [
      ["europe-tour-packages", "6 to 10", "Delhi or Mumbai", "Check the final connection to Bhopal before booking the Zurich return"],
      ["dubai-tour-packages", "4 to 5", "Delhi or Mumbai", "Also compare Gulf flights from Indore if you can travel there by road"],
      ["thailand-tour-packages", "4 to 6", "Indore or Delhi", "The Indore flight only helps if both your outbound and return days match"],
      ["bali-tour-packages", "5 to 7", "Mumbai or Delhi", "Avoid a tight change on the way out. Missing it can cost a villa night"],
      ["vietnam-tour-packages", "6 to 7", "Delhi", "Start in Hanoi and keep the first evening free"],
      ["singapore-tour-packages", "3 to 4", "Delhi or Mumbai", "Get the visa file moving before you buy fixed tickets"],
      ["malaysia-tour-packages", "4 to 6", "Delhi, Mumbai or Bengaluru", "For 2027 trips, confirm the visa rules before reserving the island flights"],
      ["sri-lanka-tour-packages", "5 to 6", "Mumbai or Bengaluru", "Spend the first night in Negombo if you land late in Colombo"]
    ],
    sections: [
      { title: "Delhi, Mumbai or Indore?", items: [
        ["Through Delhi", "You can reach Delhi by train as well as by air, which gives you a backup if a domestic flight changes. Check your arrival station and terminal, and allow for winter fog."],
        ["Through Mumbai", "This suits trips to the Gulf, Sri Lanka and Bali. If the train is your plan, travel the day before the international flight."],
        ["Through Indore", "Going by road works when an international flight from Indore suits your dates. Book the car for the return as well, particularly if you land at night."]
      ] },
      { title: "Before you pay for tickets", items: [
        ["Keep flights on one booking", "With separate tickets, the second airline may treat you as a no-show if the first flight is late. One booking gives you better protection."],
        ["Check baggage on every leg", "A domestic fare can allow less baggage than the international one. The lower limit is the one to pack for."],
        ["Plan the trip home", "A late landing in Delhi or Mumbai may mean waiting until morning for Bhopal. Include that night when you compare quotes."]
      ] }
    ],
    faqs: [
      ["Do you have an office in Bhopal?", "No. Our nearest office is in Palasia, Indore. We plan trips for Bhopal travellers by phone, email and WhatsApp, and you can visit us in Indore if you prefer."],
      ["Is it better to fly abroad from Bhopal or Indore?", "Compare door-to-door time. Indore is worth the drive when a nonstop international flight fits your dates. Otherwise a connection from Bhopal is usually easier with children or older parents."],
      ["Which foreign trip from Bhopal suits a first-time family?", "Singapore and Dubai are comfortable first choices, with short drives and easy Indian meals. Choose Thailand if you want beaches as well."],
      ["Can a group from Bhopal, Sehore and Vidisha travel together?", "Yes. Everyone can meet in Bhopal or at the departure airport. Send the number of people from each town so the transfers can be planned together."]
    ]
  },
  {
    path: "/honeymoon-packages-from-indore",
    label: "Honeymoon packages from Indore",
    from: "Indore and Bhopal",
    title: "Honeymoon Packages from Indore & Bhopal | Bali, Goa, Dubai",
    heading: "Honeymoon packages from Indore and Bhopal",
    description: "Choose a honeymoon package from Indore or Bhopal by wedding month. Compare Bali, Thailand, Dubai, Goa, Vietnam, Sri Lanka, Malaysia, Europe and Singapore.",
    keywords: "honeymoon packages from Indore, honeymoon packages from Bhopal, international honeymoon packages from Indore, Bali honeymoon package from Indore, Goa honeymoon package from Indore, couple tour packages from Indore",
    intro: "Start with your wedding month, then choose between a villa, a beach and a city. Leave a day between the last function and the flight. You will need it for packing, and it protects the trip if a ceremony runs late.",
    compareTitle: "Honeymoon destinations by month and mood",
    columns: ["Nights to plan", "Good months", "Best for couples who want"],
    rows: [
      ["europe-tour-packages", "6 to 10", "May to September for Swiss lakes", "Paris cafés, lake cruises and Alpine rail trips"],
      ["bali-tour-packages", "5 to 7", "April to October", "A private pool villa in Ubud and a few beach days"],
      ["thailand-tour-packages", "5 to 6", "November to April for Phuket and Krabi", "Island trips, beach resorts and lively evenings"],
      ["dubai-tour-packages", "4 to 5", "November to March", "A city hotel, a desert dinner and shopping"],
      ["goa-tour-packages", "3 to 4", "November to February", "A short break with no visa. Choose South Goa for quiet"],
      ["vietnam-tour-packages", "6 to 7", "March and April", "A Ha Long Bay cruise and evenings in Hoi An"],
      ["sri-lanka-tour-packages", "5 to 6", "December to March for the south coast", "Tea hills followed by a small beach hotel"],
      ["malaysia-tour-packages", "5 to 6", "December to March for Langkawi", "An island resort with a couple of city nights"],
      ["singapore-tour-packages", "3 to 5", "February to April", "City sights, Sentosa or a short cruise"]
    ],
    sections: [
      { title: "Pick by wedding date", items: [
        ["November to February weddings", "Dubai, Goa, Phuket, Langkawi and Sri Lanka's south coast are in season. These are busy weeks, so reserve the hotel before you finalise day tours."],
        ["March to May weddings", "Look at Vietnam in March and April, and Bali from April. Dubai becomes hot by May, so keep it for later in the year."],
        ["June and July weddings", "Bali is in its drier season. Goa is green and quiet in the monsoon, but many shacks and water sports are closed."]
      ] },
      { title: "Small details that matter for couples", items: [
        ["Names on passports", "Book tickets and visas in the name shown on the current passport. You do not have to change your surname before a honeymoon."],
        ["Room and villa type", "Ask for the exact category, bed type and whether the pool is private or shared. Get it on the hotel confirmation."],
        ["Free time", "Leave at least one full day without a tour. Move dinners and photo sessions to the middle of the trip, after you have rested."]
      ] }
    ],
    faqs: [
      ["Which is the best honeymoon destination from Indore?", "Bali suits couples who want a private villa and have at least five nights. For four nights, compare Dubai with Thailand. If you do not have passports ready, South Goa is the easiest choice."],
      ["Which honeymoon trips are possible without a passport?", "Goa is the one on this list, as Indian citizens only need a valid photo ID. We also plan Kerala and Andaman trips for couples who want to stay in India."],
      ["How soon after the wedding should we fly?", "Leave at least one clear day, or two if you must reach Delhi or Mumbai first. Avoid a morning flight right after the reception."],
      ["What affects the cost of a honeymoon package?", "Travel dates, hotel category, private transfers and the flight connection make the biggest difference. Send us your dates and a comfortable budget, and we will quote around them."]
    ]
  }
];
