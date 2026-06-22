export interface TourPackage {
  id: string;
  title: string;
  description: string;
  location: string;
  durationDays: number;
  pricePerPerson: number;
  originalPrice: number;
  availability: string;
  tag: string;
  maxGroupSize: number;
  rating: number;
  imagePath: string;
  isFeatured: boolean;
  difficulty: 'Easy' | 'Moderate' | 'Difficult';
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imagePath: string;
  rating: number;
  stock: number;
  category: 'APPAREL' | 'GEAR' | 'ACCESSORIES';
}

export const INITIAL_TOURS: TourPackage[] = [
  {
    id: "tour-srinagar-leh-8d",
    title: "Srinagar to Leh - 8 Days",
    description: "Embark on an legendary road trip starting from the lakes of Srinagar, traversing the Zoji La Pass, halting at the historic town of Kargil, and culminating in the majestic high-altitude desert of Leh Ladakh. Includes acclimatization days, permits, stays, and guided bike caravan.",
    location: "Srinagar & Leh",
    durationDays: 8,
    pricePerPerson: 24500,
    originalPrice: 29999,
    availability: "EVERY Wednesday Departure",
    tag: "ROAD EXPEDITION SPL",
    maxGroupSize: 12,
    rating: 4.9,
    imagePath: "/images/hero.png",
    isFeatured: true,
    difficulty: "Moderate"
  },
  {
    id: "tour-spiti-10d",
    title: "Spiti Valley Expedition",
    description: "Journey into the middle land of Spiti Valley. Marvel at the ancient Key Monastery perched on cliffs, send a postcard from the world's highest post office in Hikkim, and camp under millions of stars by the pristine Chandra Taal lake.",
    location: "Spiti Valley",
    durationDays: 10,
    pricePerPerson: 28000,
    originalPrice: 34999,
    availability: "EVERY Thursday Departure",
    tag: "DEADLY ADVENTURE COMBO",
    maxGroupSize: 10,
    rating: 4.8,
    imagePath: "/images/spiti.png",
    isFeatured: true,
    difficulty: "Difficult"
  },
  {
    id: "tour-leh-7d",
    title: "Classic Leh Ladakh Tour",
    description: "Explore the crown jewels of Ladakh. Drive through the Khardung La Pass (one of the highest motorable roads), ride double-humped camels in the sand dunes of Nubra Valley, and witness the breathtaking color transitions of Pangong Tso Lake.",
    location: "Leh Ladakh",
    durationDays: 7,
    pricePerPerson: 21000,
    originalPrice: 26999,
    availability: "EVERY Tuesday & Saturday Departure",
    tag: "LEH BIKE RUNNER",
    maxGroupSize: 15,
    rating: 4.9,
    imagePath: "/images/leh.png",
    isFeatured: false,
    difficulty: "Moderate"
  },
  {
    id: "tour-kashmir-6d",
    title: "Kashmir Paradise Tour",
    description: "Experience why Kashmir is called heaven on earth. Stay in luxurious carved-wood houseboats on Dal Lake, walk through the vibrant saffron fields, ski or pony ride across the snow-dusted meadows of Gulmarg, and hike along the Lidder River in Pahalgam.",
    location: "Kashmir Paradise",
    durationDays: 6,
    pricePerPerson: 18500,
    originalPrice: 22999,
    availability: "EVERY Saturday Departure",
    tag: "COUPLES ONLY SPL",
    maxGroupSize: 20,
    rating: 4.7,
    imagePath: "/images/kashmir.png",
    isFeatured: true,
    difficulty: "Easy"
  },
  {
    id: "tour-kerala-highlights",
    title: "Kerala Highlights Trip",
    description: "Explore Munnar tea gardens, spice plantations, houseboats in Alleppey backwaters, and beaches of Kovalam.",
    location: "Kerala",
    durationDays: 6,
    pricePerPerson: 14999,
    originalPrice: 19999,
    availability: "Wednesday on selected dates",
    tag: "KERALA HIGHLIGHTS",
    maxGroupSize: 12,
    rating: 4.8,
    imagePath: "/images/kashmir.png",
    isFeatured: false,
    difficulty: "Easy"
  },
  {
    id: "tour-kerala-vibe",
    title: "Kerala Vibe Spl",
    description: "Perfect weekend escape covering Munnar hills, waterfalls, and a relaxing night in a luxury houseboat.",
    location: "Kerala",
    durationDays: 5,
    pricePerPerson: 11999,
    originalPrice: 15999,
    availability: "Wednesday on selected dates",
    tag: "KERALA VIBE SPL",
    maxGroupSize: 15,
    rating: 4.7,
    imagePath: "/images/srinagar.png",
    isFeatured: false,
    difficulty: "Easy"
  },
  {
    id: "tour-kerala-4in1",
    title: "Kerala 4in1 Trip",
    description: "4 destinations in 1 amazing trip: Munnar, Thekkady, Alleppey, and Cochin. Perfect group budget getaway.",
    location: "Kerala",
    durationDays: 5,
    pricePerPerson: 10999,
    originalPrice: 14999,
    availability: "Wednesday on selected dates",
    tag: "KERALA 4IN1",
    maxGroupSize: 18,
    rating: 4.9,
    imagePath: "/images/leh.png",
    isFeatured: false,
    difficulty: "Moderate"
  },
  {
    id: "tour-kerala-classic",
    title: "Kerala Classic 3",
    description: "The classic tour covering Munnar hills and Alleppey houseboats. Short, sweet, and memorable.",
    location: "Kerala",
    durationDays: 4,
    pricePerPerson: 7999,
    originalPrice: 9999,
    availability: "Wednesday on selected dates",
    tag: "KERALA CLASSIC 3",
    maxGroupSize: 20,
    rating: 4.6,
    imagePath: "/images/spiti.png",
    isFeatured: false,
    difficulty: "Easy"
  },
  {
    id: "tour-gokarna-dandeli",
    title: "Gokarna & Dandeli Tour",
    description: "Unwind on the pristine beaches of Gokarna and experience the thrill of water rafting and jungle stay in Dandeli.",
    location: "Gokarna & Dandeli",
    durationDays: 3,
    pricePerPerson: 7999,
    originalPrice: 14999,
    availability: "EVERY Thursday & Friday Departure",
    tag: "SUMMER SALE",
    maxGroupSize: 15,
    rating: 4.8,
    imagePath: "/images/spiti.png",
    isFeatured: false,
    difficulty: "Easy"
  },
  {
    id: "tour-ooty-coonoor",
    title: "Ooty & Coonoor with Isha",
    description: "Explore the Nilgiri hills, tea estates, toy train ride, and visit the iconic Adiyogi Shiva Statue at Isha Foundation.",
    location: "Ooty",
    durationDays: 3,
    pricePerPerson: 8999,
    originalPrice: 16999,
    availability: "EVERY FRIDAY",
    tag: "SPL 2.0",
    maxGroupSize: 20,
    rating: 4.9,
    imagePath: "/images/kashmir.png",
    isFeatured: false,
    difficulty: "Easy"
  },
  {
    id: "tour-coorg-chikmagalur",
    title: "Coorg & Chikmagalur Adventure",
    description: "Walk through aromatic coffee estates, hike the Mullayanagiri peak, and experience nature camping.",
    location: "Coorg",
    durationDays: 3,
    pricePerPerson: 9999,
    originalPrice: 14999,
    availability: "Every Weekend",
    tag: "SPL 2.0",
    maxGroupSize: 12,
    rating: 4.7,
    imagePath: "/images/srinagar.png",
    isFeatured: false,
    difficulty: "Easy"
  },
  {
    id: "tour-manali-kasol",
    title: "Manali Kasol Group Trip",
    description: "Pocket-friendly group trip covering Solang Valley, Manikaran Sahib, and trek to Kheerganga in Kasol.",
    location: "Manali & Kasol",
    durationDays: 6,
    pricePerPerson: 12999,
    originalPrice: 19999,
    availability: "Every Wed & Saturday 8PM From Delhi",
    tag: "POCKET SMILE",
    maxGroupSize: 15,
    rating: 4.8,
    imagePath: "/images/leh.png",
    isFeatured: false,
    difficulty: "Moderate"
  },
  {
    id: "tour-meghalaya",
    title: "Meghalaya Group Trip",
    description: "Explore the wettest place on earth, double decker living root bridges, pristine Dawki river boating, and majestic waterfalls.",
    location: "Meghalaya",
    durationDays: 6,
    pricePerPerson: 14999,
    originalPrice: 24999,
    availability: "EVERY SATURDAY",
    tag: "VISIT MEGHALAYA",
    maxGroupSize: 10,
    rating: 4.9,
    imagePath: "/images/spiti.png",
    isFeatured: false,
    difficulty: "Moderate"
  },
  {
    id: "tour-kashmir-regular",
    title: "Summer Kashmir Group Trip",
    description: "Summer Kashmir group tour with Deluxe hotel, house boat stays, cover Srinagar, Gulmarg, and Pahalgam.",
    location: "Kashmir",
    durationDays: 5,
    pricePerPerson: 14999,
    originalPrice: 19999,
    availability: "EVERY WEDNESDAY & SATURDAY DEPARTURE",
    tag: "KASHMIR REGULAR",
    maxGroupSize: 15,
    rating: 4.8,
    imagePath: "/images/kashmir.png",
    isFeatured: false,
    difficulty: "Easy"
  },
  {
    id: "tour-kashmir-vaishnodevi",
    title: "Kashmir with VaishnoDevi",
    description: "Deluxe classic road experience visiting Holy shrine of Vaishno Devi and Kashmir paradise.",
    location: "Kashmir",
    durationDays: 6,
    pricePerPerson: 16999,
    originalPrice: 22999,
    availability: "EVERY SATURDAY",
    tag: "CLASSIC ROAD EXP",
    maxGroupSize: 15,
    rating: 4.9,
    imagePath: "/images/srinagar.png",
    isFeatured: false,
    difficulty: "Moderate"
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-himalayan-jacket",
    name: "Himalayan Expedition Parka",
    description: "Extreme cold weather insulated jacket with weatherproofing. Rated down to -20°C, perfect for high-altitude pass crossings in Ladakh and Spiti.",
    price: 6500,
    imagePath: "/images/kashmir.png", // We will style cards beautifully so it feels extremely premium
    rating: 4.9,
    stock: 15,
    category: "APPAREL"
  },
  {
    id: "prod-wanderer-backpack",
    name: "Banjara Wanderer 65L Rucksack",
    description: "Heavy-duty ergonomic trekking backpack with integrated rain cover, walking pole attachments, and multi-access pockets for long journeys.",
    price: 4500,
    imagePath: "/images/hero.png",
    rating: 4.8,
    stock: 22,
    category: "GEAR"
  },
  {
    id: "prod-thermal-flask",
    name: "Adventure Vacuum Flask 1L",
    description: "Double-walled vacuum insulated steel bottle. Keeps your Himalayan green tea piping hot for 24 hours or mountain spring water ice-cold.",
    price: 1200,
    imagePath: "/images/leh.png",
    rating: 4.7,
    stock: 45,
    category: "ACCESSORIES"
  },
  {
    id: "prod-hiking-boots",
    name: "Nomad Waterproof Hiking Boots",
    description: "Vibram-soled all-terrain trekking boots. Enhanced ankle support, breathable waterproof membrane, and reinforced toe box for rocky trails.",
    price: 5200,
    imagePath: "/images/spiti.png",
    rating: 4.8,
    stock: 12,
    category: "GEAR"
  },
  {
    id: "prod-merino-beanie",
    name: "Merino Wool Trail Beanie",
    description: "Ultralight, breathable, and moisture-wicking merino wool beanie to keep your head warm during cool Ladakh nights.",
    price: 850,
    imagePath: "/images/kashmir.png",
    rating: 4.6,
    stock: 50,
    category: "APPAREL"
  },
  {
    id: "prod-quickdry-towel",
    name: "Microfiber Quick-Dry Towel",
    description: "Super absorbent, compact, and quick-drying travel towel. Packs down to the size of an apple. Includes mesh carry pouch.",
    price: 450,
    imagePath: "/images/leh.png",
    rating: 4.5,
    stock: 60,
    category: "ACCESSORIES"
  }
];
