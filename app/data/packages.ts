export interface Package {
  id: string;
  name: string;
  slug: string;
  category: 'india' | 'international';
  duration: string;
  minPax: string;
  images: string[];
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
  }[];
  includes: string[];
  excludes: string[];
  location: string;
  bestTime: string;
}

export const packages: Package[] = [
  {
    id: "europe-tour-packages",
    slug: "europe-tour-packages",
    name: "Europe Tour Packages",
    category: "international",
    duration: "6N / 7D",
    minPax: "Min 2 pax",
    images: ["https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80&fm=webp"],
    shortDescription: "Split six nights between Paris and Lucerne. Take the train through Basel and fly home from Zurich to avoid a return journey to Paris.",
    fullDescription: "A first visit to France and Switzerland with three nights in each country, a day by Lake Lucerne and time for an Alpine excursion.",
    highlights: ["Eiffel Tower views from Trocadéro", "Seine riverbanks", "Montmartre", "Chapel Bridge", "Lake Lucerne", "Optional Mount Rigi excursion"],
    itinerary: [
      { day: 1, title: "Arrive in Paris", description: "Check in and take a short walk along the Seine. Leave timed tickets for the next day." },
      { day: 2, title: "Eiffel Tower and the Left Bank", description: "Start at Trocadéro, cross the river and visit the tower if you have a reserved slot. Spend the afternoon around Rue Cler." },
      { day: 3, title: "Louvre or Montmartre", description: "Choose a museum morning or a walk around Sacré-Cœur. Leave time to collect snacks for the train." },
      { day: 4, title: "Paris to Lucerne", description: "Take the train from Gare de Lyon to Basel and change for Lucerne. Walk across Chapel Bridge before dinner." },
      { day: 5, title: "Lake Lucerne", description: "Explore the old town and choose a short lake cruise or a visit to the Swiss Museum of Transport." },
      { day: 6, title: "A day in the Alps", description: "Weather permitting, take a boat to Vitznau and the mountain railway up Rigi. Swap days five and six if the forecast improves." },
      { day: 7, title: "Depart from Zurich", description: "Allow time for the train to Zurich Airport. For a morning departure, consider moving the final night to Zurich." }
    ],
    includes: ["Sample plan for six hotel nights with breakfast", "Paris to Lucerne rail travel via Basel in the proposed quote"],
    excludes: ["Flights and airport transfers unless quoted", "Visa fees and travel insurance", "Museum tickets, mountain railways and lake cruises", "Lunch, dinner and local taxes"],
    location: "France and Switzerland",
    bestTime: "May to September for lake and mountain trips"
  },
  {
    id: "sri-lanka-tour-packages",
    slug: "sri-lanka-tour-packages",
    name: "Sri Lanka Tour Packages",
    category: "international",
    duration: "6N / 7D",
    minPax: "Min 2 pax",
    // Nine Arch Bridge by Gurth Bramall, https://unsplash.com/photos/5OycIAXOz5c
    images: ["/ella-nine-arch-bridge.webp"],
    shortDescription: "Spend two nights in Kandy, two in Ella and two on the south coast near Galle.",
    fullDescription: "Follow the road from Kandy into the tea hills, walk to a viewpoint over Nine Arch Bridge in Ella and finish with a beach stay near Galle Fort.",
    highlights: ["Kandy Lake", "Peradeniya botanical gardens", "Tea country around Nuwara Eliya", "Nine Arch Bridge in Ella", "Galle Fort ramparts", "Unawatuna beach"],
    itinerary: [
      { day: 1, title: "Colombo airport to Kandy", description: "Meet your driver and head inland. If you arrive early, take an evening walk beside Kandy Lake." },
      { day: 2, title: "Kandy and Peradeniya", description: "Visit the Temple of the Sacred Tooth Relic and spend the afternoon exploring the gardens at Peradeniya." },
      { day: 3, title: "Through the tea hills to Ella", description: "Allow a full day for the winding drive via Nuwara Eliya. Stop at a tea estate on the way." },
      { day: 4, title: "A morning at Nine Arch Bridge", description: "Walk to a bridge viewpoint. Choose a hike up Little Adam’s Peak or a quiet afternoon in Ella." },
      { day: 5, title: "Ella to Unawatuna", description: "Leave after breakfast for the south coast. Keep the evening free for a walk on the beach." },
      { day: 6, title: "Galle Fort", description: "Explore the lanes and ramparts of the fort in the morning, then return to your beach hotel." },
      { day: 7, title: "Return to Colombo airport", description: "Leave the coast in time for your flight. For an early departure, move the last night closer to the airport." }
    ],
    includes: ["Six nights in hotels", "Breakfast", "Airport transfers", "Sightseeing by car"],
    excludes: ["Airfare", "Entry documents", "Entrance tickets", "Lunch and dinner", "Optional excursions"],
    location: "Sri Lanka",
    bestTime: "December to March for this south coast route"
  },
  {
    id: 'andaman-tour-packages',
    name: 'Andaman Tour Packages',
    slug: 'andaman-tour-packages',
    category: 'india',
    duration: '5N / 6D',
    minPax: 'Min 2 pax',
    images: [
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
      'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800'
    ],
    shortDescription: 'Explore the pristine beaches and crystal-clear waters of Andaman & Nicobar Islands. Perfect for beach lovers and adventure enthusiasts.',
    fullDescription: 'The Andaman and Nicobar Islands are a tropical paradise in the Bay of Bengal. This package takes you through the most beautiful beaches, coral reefs, and historical sites. Experience water sports, visit Cellular Jail, and relax on the white sandy beaches. The islands offer a perfect blend of adventure, history, and relaxation.',
    highlights: [
      'Visit Radhanagar Beach - one of Asia\'s best beaches',
      'Snorkeling and scuba diving at Havelock Island',
      'Explore Cellular Jail and light & sound show',
      'Boat ride to Ross Island',
      'Witness bioluminescent waters at Havelock'
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Port Blair', description: 'Arrive at Port Blair airport, transfer to hotel. Visit Cellular Jail and witness the light & sound show in the evening.' },
      { day: 2, title: 'Port Blair to Havelock', description: 'Early morning ferry to Havelock Island. Check-in at resort. Visit Radhanagar Beach - one of Asia\'s best beaches.' },
      { day: 3, title: 'Havelock Island', description: 'Full day for water activities - snorkeling, scuba diving, or just relax on the beach. Evening visit to Kalapathar Beach.' },
      { day: 4, title: 'Havelock to Neil Island', description: 'Ferry to Neil Island. Visit Laxmanpur Beach, Bharatpur Beach, and Natural Bridge. Overnight stay at Neil Island.' },
      { day: 5, title: 'Neil Island to Port Blair', description: 'Return to Port Blair. Visit Ross Island, North Bay Island for water sports. Shopping at local markets.' },
      { day: 6, title: 'Departure', description: 'After breakfast, transfer to airport for departure with beautiful memories.' }
    ],
    includes: ['Hotel accommodation', 'Breakfast & Dinner', 'All transfers', 'Ferry tickets', 'Sightseeing', 'Entry tickets'],
    excludes: ['Airfare', 'Personal expenses', 'Water sports activities', 'Lunch'],
    location: 'Andaman & Nicobar Islands, India',
    bestTime: 'October to May'
  },
  {
    id: 'kerala-tour-packages',
    name: 'Kerala Tour Packages',
    slug: 'kerala-tour-packages',
    category: 'india',
    duration: '6N / 7D',
    minPax: 'Min 2 pax',
    images: [
      'https://images.unsplash.com/photo-1528164344705-47542687000d?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800'
    ],
    shortDescription: 'Experience God\'s Own Country with backwaters, hill stations, and rich cultural heritage. Perfect for nature lovers and peace seekers.',
    fullDescription: 'Kerala, known as God\'s Own Country, offers a unique blend of natural beauty, culture, and tranquility. This package covers the famous backwaters of Alleppey, the hill station of Munnar with tea plantations, and the cultural capital Kochi. Experience houseboat stays, spice plantations, and traditional Kathakali performances.',
    highlights: [
      'Houseboat stay in Alleppey backwaters',
      'Tea plantation tour in Munnar',
      'Visit Periyar Wildlife Sanctuary',
      'Kathakali and Kalaripayattu shows',
      'Spice plantation tour'
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Cochin', description: 'Arrive at Cochin airport, transfer to hotel. Evening visit to Fort Kochi, Chinese fishing nets, and Jewish Synagogue.' },
      { day: 2, title: 'Cochin to Munnar', description: 'Drive to Munnar (130 km, 4 hours). En route visit spice plantations. Check-in at hotel. Evening at leisure.' },
      { day: 3, title: 'Munnar Sightseeing', description: 'Full day tour of Munnar - visit tea plantations, Eravikulam National Park, Mattupetty Dam, and Echo Point.' },
      { day: 4, title: 'Munnar to Thekkady', description: 'Drive to Thekkady (110 km, 3 hours). Visit Periyar Wildlife Sanctuary. Evening spice plantation tour.' },
      { day: 5, title: 'Thekkady to Alleppey', description: 'Drive to Alleppey (150 km, 4 hours). Check-in at houseboat. Overnight stay in houseboat with traditional Kerala meals.' },
      { day: 6, title: 'Alleppey to Cochin', description: 'Disembark from houseboat. Drive back to Cochin. Visit local markets for shopping.' },
      { day: 7, title: 'Departure', description: 'After breakfast, transfer to airport for departure.' }
    ],
    includes: ['Hotel & Houseboat accommodation', 'Breakfast & Dinner', 'All transfers', 'Sightseeing', 'Entry tickets'],
    excludes: ['Airfare', 'Lunch', 'Personal expenses', 'Optional activities'],
    location: 'Kerala, India',
    bestTime: 'October to March'
  },
  {
    id: 'goa-tour-packages',
    name: 'Goa Tour Packages',
    slug: 'goa-tour-packages',
    category: 'india',
    duration: '3N / 4D',
    minPax: 'Min 2 pax',
    images: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200'
    ],
    shortDescription: 'Enjoy the sun, sand, and sea in Goa. Perfect for beach lovers, party enthusiasts, and those seeking a relaxed vacation.',
    fullDescription: 'Goa is India\'s party capital and beach paradise. This package offers the best of North and South Goa - pristine beaches, water sports, Portuguese heritage, vibrant nightlife, and delicious seafood. Experience the perfect blend of relaxation and adventure.',
    highlights: [
      'Visit famous beaches - Calangute, Baga, Anjuna',
      'Water sports activities',
      'Explore Portuguese heritage in Old Goa',
      'Dudhsagar Falls excursion',
      'Sunset cruise on Mandovi River'
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Goa', description: 'Arrive at Goa airport/railway station, transfer to hotel. Evening visit to Calangute Beach and Baga Beach.' },
      { day: 2, title: 'North Goa Tour', description: 'Full day tour - visit Fort Aguada, Anjuna Beach, Vagator Beach, and Chapora Fort. Evening explore nightlife at Tito\'s Lane.' },
      { day: 3, title: 'South Goa Tour', description: 'Visit Old Goa churches, Spice Plantation, and Dudhsagar Falls. Evening sunset cruise on Mandovi River.' },
      { day: 4, title: 'Departure', description: 'After breakfast, transfer to airport/railway station for departure.' }
    ],
    includes: ['Hotel accommodation', 'Breakfast', 'All transfers', 'Sightseeing'],
    excludes: ['Airfare/Train fare', 'Lunch & Dinner', 'Water sports', 'Personal expenses'],
    location: 'Goa, India',
    bestTime: 'November to February'
  },
  {
    id: 'dubai-tour-packages',
    name: 'Dubai Tour Packages',
    slug: 'dubai-tour-packages',
    category: 'international',
    duration: '4N / 5D',
    minPax: 'Min 2 pax',
    images: [
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200'
    ],
    shortDescription: 'Experience the luxury and grandeur of Dubai - from Burj Khalifa to desert safaris. Perfect for luxury travelers and adventure seekers.',
    fullDescription: 'Dubai is a city of superlatives - home to the world\'s tallest building, largest shopping malls, and most luxurious hotels. This package offers a perfect mix of modern attractions, traditional experiences, and desert adventures. Visit iconic landmarks, enjoy shopping, and experience the Arabian hospitality.',
    highlights: [
      'Visit Burj Khalifa - world\'s tallest building',
      'Desert Safari with BBQ dinner',
      'Dubai Mall and Dubai Fountain show',
      'Palm Jumeirah and Atlantis',
      'Dubai Marina and JBR Beach'
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Dubai', description: 'Arrive at Dubai airport, transfer to hotel. Evening Dhow Cruise with dinner on Dubai Creek.' },
      { day: 2, title: 'Dubai City Tour', description: 'Half day city tour - visit Burj Al Arab (photo stop), Jumeirah Beach, Palm Jumeirah, and Dubai Marina. Evening visit to Dubai Mall and Burj Khalifa (124th floor).' },
      { day: 3, title: 'Desert Safari', description: 'Morning at leisure. Afternoon desert safari with dune bashing, camel ride, BBQ dinner, and belly dance show.' },
      { day: 4, title: 'Abu Dhabi Day Trip', description: 'Full day trip to Abu Dhabi - visit Sheikh Zayed Mosque, Ferrari World (optional), and Yas Island.' },
      { day: 5, title: 'Departure', description: 'After breakfast, transfer to airport for departure.' }
    ],
    includes: ['Hotel accommodation', 'Breakfast', 'All transfers', 'Sightseeing', 'Desert Safari', 'Dhow Cruise'],
    excludes: ['Airfare', 'Visa', 'Lunch & Dinner (except mentioned)', 'Personal expenses'],
    location: 'Dubai, UAE',
    bestTime: 'November to March'
  },
  {
    id: 'thailand-tour-packages',
    name: 'Thailand Tour Packages',
    slug: 'thailand-tour-packages',
    category: 'international',
    duration: '4N / 5D',
    minPax: 'Min 2 pax',
    images: [
      'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1200'
    ],
    shortDescription: 'Discover the land of smiles with beautiful beaches, rich culture, and amazing cuisine. Perfect for beach lovers and culture enthusiasts.',
    fullDescription: 'Thailand offers a perfect blend of tropical beaches, ancient temples, vibrant cities, and delicious cuisine. This package covers Bangkok and Pattaya - experience the bustling capital, visit ancient temples, enjoy beach activities, and indulge in Thai massages and cuisine.',
    highlights: [
      'Visit Grand Palace and Wat Phra Kaew in Bangkok',
      'Beach activities in Pattaya',
      'Coral Island tour',
      'Thai cultural shows',
      'Shopping at floating markets'
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Bangkok', description: 'Arrive at Bangkok airport, transfer to hotel. Evening visit to Asiatique Riverfront for shopping and dinner.' },
      { day: 2, title: 'Bangkok City Tour', description: 'Full day tour - visit Grand Palace, Wat Phra Kaew (Temple of Emerald Buddha), Wat Pho, and take a boat ride on Chao Phraya River.' },
      { day: 3, title: 'Bangkok to Pattaya', description: 'Drive to Pattaya (150 km, 2.5 hours). Check-in at hotel. Evening visit to Walking Street and enjoy nightlife.' },
      { day: 4, title: 'Coral Island Tour', description: 'Full day Coral Island tour with water sports - parasailing, jet skiing, snorkeling. Return to Pattaya in evening.' },
      { day: 5, title: 'Departure', description: 'After breakfast, transfer to airport for departure.' }
    ],
    includes: ['Hotel accommodation', 'Breakfast', 'All transfers', 'Sightseeing', 'Coral Island tour'],
    excludes: ['Airfare', 'Visa', 'Lunch & Dinner', 'Water sports', 'Personal expenses'],
    location: 'Thailand',
    bestTime: 'November to April'
  },
  {
    id: 'singapore-tour-packages',
    name: 'Singapore Tour Packages',
    slug: 'singapore-tour-packages',
    category: 'international',
    duration: '3N / 4D',
    minPax: 'Min 2 pax',
    images: [
      'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1200',
      'https://images.unsplash.com/photo-1506351421178-63b52a2d2562?w=1200'
    ],
    shortDescription: 'Explore the modern city-state of Singapore with its iconic attractions, world-class shopping, and diverse cuisine.',
    fullDescription: 'Singapore is a vibrant city-state that seamlessly blends modernity with tradition. This package covers iconic attractions like Marina Bay Sands, Sentosa Island, Gardens by the Bay, and Universal Studios. Experience the perfect mix of entertainment, culture, and shopping.',
    highlights: [
      'Visit Marina Bay Sands and Gardens by the Bay',
      'Universal Studios Singapore',
      'Sentosa Island attractions',
      'Singapore Flyer and Merlion',
      'Shopping on Orchard Road'
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Singapore', description: 'Arrive at Singapore airport, transfer to hotel. Evening visit to Marina Bay Sands, Gardens by the Bay, and light show.' },
      { day: 2, title: 'Universal Studios', description: 'Full day at Universal Studios Singapore. Experience thrilling rides and shows. Evening return to hotel.' },
      { day: 3, title: 'Sentosa Island', description: 'Full day at Sentosa Island - visit Singapore Oceanarium, Adventure Cove Waterpark, and enjoy beach activities.' },
      { day: 4, title: 'City Tour & Departure', description: 'Half day city tour - visit Merlion Park, Orchard Road for shopping. Afternoon transfer to airport for departure.' }
    ],
    includes: ['Hotel accommodation', 'Breakfast', 'All transfers', 'Universal Studios ticket', 'Sentosa attractions'],
    excludes: ['Airfare', 'Visa', 'Lunch & Dinner', 'Personal expenses'],
    location: 'Singapore',
    bestTime: 'Year-round (best: February to April)'
  },
  {
    id: 'bali-tour-packages',
    name: 'Bali Tour Packages',
    slug: 'bali-tour-packages',
    category: 'international',
    duration: '5N / 6D',
    minPax: 'Min 2 pax',
    images: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200",
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=1200",
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=1200"
    ],
    shortDescription: "Rice terraces and temples in Ubud, followed by beaches and sunsets in the south of Bali. A good fit for honeymoons, families and friends.",
    fullDescription: "This Bali package divides the stay between Ubud and the southern beaches. You see Kintamani, temples and rice terraces from Ubud, then move south for water sports, Uluwatu and free beach time.",
    highlights: [
      "Tegallalang rice terraces and Ubud",
      "Mount Batur views from Kintamani",
      "Uluwatu Temple at sunset",
      "Water sports at Tanjung Benoa",
      "Optional Nusa Penida day trip"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Bali", description: "Meet your driver at Denpasar airport and transfer to Ubud. Spend the evening at leisure." },
      { day: 2, title: "Kintamani and Ubud", description: "Visit a temple, the Kintamani viewpoint over Mount Batur and the Tegallalang rice terraces. Walk around Ubud market." },
      { day: 3, title: "Waterfall and beach transfer", description: "Stop at a waterfall near Ubud, then transfer to your beach hotel in the south." },
      { day: 4, title: "Water sports and Uluwatu", description: "Enjoy optional water sports at Tanjung Benoa. Visit Uluwatu Temple for the sunset." },
      { day: 5, title: "Free day or Nusa Penida", description: "Relax at the hotel or add a full-day Nusa Penida boat tour." },
      { day: 6, title: "Departure", description: "Check out after breakfast and transfer to the airport." }
    ],
    includes: [
      "Hotel accommodation",
      "Breakfast",
      "Airport transfers",
      "Sightseeing by private car"
    ],
    excludes: [
      "Airfare",
      "Visa and tourist levy",
      "Lunch & Dinner",
      "Water sports",
      "Personal expenses"
    ],
    location: 'Bali, Indonesia',
    bestTime: 'April to October'
  },
  {
    id: 'vietnam-tour-packages',
    name: 'Vietnam Tour Packages',
    slug: 'vietnam-tour-packages',
    category: 'international',
    duration: '6N / 7D',
    minPax: 'Min 2 pax',
    images: [
      "https://images.unsplash.com/photo-1528127269322-539801943592?w=1200",
      "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=1200",
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1200"
    ],
    shortDescription: "Travel from Hanoi and Ha Long Bay to Da Nang, Hoi An and Ho Chi Minh City on one connected route.",
    fullDescription: "This Vietnam package runs from north to south. It includes Hanoi, a night on Ha Long Bay, the Golden Bridge at Ba Na Hills, the old town of Hoi An and the main sights of Ho Chi Minh City.",
    highlights: [
      "Overnight cruise on Ha Long Bay",
      "Hanoi Old Quarter",
      "Ba Na Hills and the Golden Bridge",
      "Lantern-lit Hoi An",
      "Ho Chi Minh City sightseeing"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Hanoi", description: "Transfer to your hotel and explore the Old Quarter at your own pace." },
      { day: 2, title: "Ha Long Bay cruise", description: "Travel to Ha Long Bay and board your cruise. Enjoy the limestone islands and stay on board overnight." },
      { day: 3, title: "Ha Long Bay to Da Nang", description: "Return to Hanoi and take an evening flight to Da Nang." },
      { day: 4, title: "Ba Na Hills", description: "Take the cable car to Ba Na Hills and walk across the Golden Bridge." },
      { day: 5, title: "Hoi An", description: "Visit the Marble Mountains, then spend the evening in Hoi An old town." },
      { day: 6, title: "Ho Chi Minh City", description: "Fly to Ho Chi Minh City and visit its central landmarks. The Cu Chi Tunnels can be added with an extra day." },
      { day: 7, title: "Departure", description: "Transfer to the airport after breakfast." }
    ],
    includes: [
      "Hotel accommodation",
      "Overnight Ha Long Bay cruise",
      "Breakfast",
      "Airport transfers",
      "Sightseeing"
    ],
    excludes: [
      "International airfare",
      "Internal flights unless quoted",
      "Visa",
      "Meals not mentioned",
      "Personal expenses"
    ],
    location: 'Vietnam',
    bestTime: 'March to April; varies by region'
  },
  {
    id: 'malaysia-tour-packages',
    name: 'Malaysia Tour Packages',
    slug: 'malaysia-tour-packages',
    category: 'international',
    duration: '4N / 5D',
    minPax: 'Min 2 pax',
    images: [
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=1200",
      "https://images.unsplash.com/photo-1508062878650-88b52897f298?w=1200"
    ],
    shortDescription: "City lights in Kuala Lumpur, Batu Caves and the cool air of Genting Highlands in one easy family trip.",
    fullDescription: "This Malaysia package uses Kuala Lumpur as a base for the city, Batu Caves, Genting Highlands and Putrajaya. You can extend it to Langkawi or Singapore.",
    highlights: [
      "Petronas Twin Towers",
      "Batu Caves",
      "Genting Highlands by cable car",
      "Putrajaya",
      "Shopping in Bukit Bintang"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Kuala Lumpur", description: "Transfer to your hotel. Spend the evening in Bukit Bintang." },
      { day: 2, title: "Kuala Lumpur city tour", description: "See the Petronas Twin Towers, Merdeka Square and other city landmarks. Visit the KLCC park in the evening." },
      { day: 3, title: "Batu Caves and Genting Highlands", description: "Stop at Batu Caves, then continue to Genting Highlands for the cable car and indoor attractions." },
      { day: 4, title: "Putrajaya or theme park", description: "Take a Putrajaya tour or choose a theme park day for the family." },
      { day: 5, title: "Departure", description: "Check out after breakfast and transfer to the airport." }
    ],
    includes: [
      "Hotel accommodation",
      "Breakfast",
      "Airport transfers",
      "Sightseeing"
    ],
    excludes: [
      "Airfare",
      "Visa if required",
      "Theme park tickets unless quoted",
      "Lunch & Dinner",
      "Personal expenses"
    ],
    location: 'Kuala Lumpur and Genting Highlands, Malaysia',
    bestTime: 'Year-round (Langkawi: December to March)'
  }
];

export function getPackageBySlug(slug: string): Package | undefined {
  return packages.find(pkg => pkg.slug === slug);
}

export function getPackagesByCategory(category: 'india' | 'international'): Package[] {
  return packages.filter(pkg => pkg.category === category);
}


// Menu destinations without their own entry above use a general template.
export const domesticDestinations = [
  'Andaman Tour Packages','Kerala Tour Packages','Rajasthan Tour Packages','Gujarat Tour Packages',
  'Himachal Pradesh Tour Packages','Uttarakhand Tour Packages','Ladakh Tour Packages',
  'Sikkim & West Bengal Tour Packages','Kashmir Tour Packages','Goa Tour Packages'
];
export const internationalDestinations = [
  'Sri Lanka Tour Packages','Europe Tour Packages','USA Tour Packages','Bali Tour Packages',
  'Mauritius Tour Packages','Hong Kong Tour Packages','Turkey Tour Packages','Vietnam Tour Packages',
  'Malaysia Tour Packages','Dubai Tour Packages','Thailand Tour Packages','Singapore Tour Packages','Maldives Tour Packages'
];
export const nameToSlug = (name: string) => name.toLowerCase().replace(/\s+/g, '-');
const menuSlugs = new Set([...domesticDestinations, ...internationalDestinations].map(nameToSlug));

function createDefaultPackage(slug: string): Package {
  const name = slug.replace(/-tour-packages$/, '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  const isInternational = ['europe', 'usa', 'bali', 'mauritius', 'hong-kong', 'turkey', 'vietnam', 'dubai', 'thailand', 'singapore', 'maldives', 'sri-lanka'].some(s => slug.includes(s));
  
  return {
    id: slug,
    name: name + ' Tour Packages',
    slug: slug,
    category: isInternational ? 'international' : 'india',
    duration: '4N / 5D',
    minPax: 'Min 2 pax',
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800'
    ],
    shortDescription: `Experience the beauty and culture of ${name}. This carefully curated package offers the best of what this destination has to offer.`,
    fullDescription: `${name} is a beautiful destination offering a perfect blend of natural beauty, rich culture, and memorable experiences. Our package includes carefully selected accommodations, guided tours, and authentic local experiences. Whether you're seeking adventure, relaxation, or cultural immersion, this package has something for everyone.`,
    highlights: [
      'Visit top attractions and landmarks',
      'Experience local culture and traditions',
      'Enjoy comfortable accommodations',
      'Guided tours with expert local guides',
      'Authentic local cuisine experiences'
    ],
    itinerary: [
      { day: 1, title: 'Arrival', description: `Arrive at ${name}, transfer to hotel. Evening at leisure to explore the local area.` },
      { day: 2, title: 'City Tour', description: `Full day city tour covering major attractions, historical sites, and cultural landmarks.` },
      { day: 3, title: 'Sightseeing', description: 'Visit popular tourist spots, enjoy local experiences, and immerse in the culture.' },
      { day: 4, title: 'Adventure & Activities', description: 'Enjoy adventure activities, shopping, or relax at leisure. Optional tours available.' },
      { day: 5, title: 'Departure', description: 'After breakfast, transfer to airport/station for departure with beautiful memories.' }
    ],
    includes: ['Hotel accommodation', 'Breakfast', 'All transfers', 'Sightseeing', 'Entry tickets'],
    excludes: ['Airfare', 'Lunch & Dinner', 'Personal expenses', 'Optional activities'],
    location: name,
    bestTime: 'Year-round'
  };
}

// Returns undefined for destinations the site does not offer, so those URLs can be a real 404.
export function findPackage(slug: string): Package | undefined {
  return getPackageBySlug(slug) ?? (menuSlugs.has(slug) ? createDefaultPackage(slug) : undefined);
}
