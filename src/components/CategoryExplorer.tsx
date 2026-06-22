"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  MapPin, 
  Clock, 
  Users, 
  Star, 
  ArrowRight, 
  Calendar, 
  X, 
  CheckCircle2, 
  MessageSquare, 
  CloudRain, 
  Palmtree, 
  Mountain, 
  Heart, 
  Tent, 
  Backpack, 
  Phone,
  Flame,
  CalendarCheck,
  ChevronLeft
} from "lucide-react";
import { TourPackage } from "@/lib/seed-data";

// Setup Category Mapping
const CATEGORY_MAP: Record<string, { 
  name: string; 
  query: string; 
  gradient: string; 
  description: string; 
  tag: string;
  borderColor: string;
  icon: React.ComponentType<any>;
}> = {
  "monsoon-specials": {
    name: "Monsoon Specials",
    query: "monsoon",
    gradient: "from-teal-900 via-emerald-950 to-emerald-900",
    description: "Chasing rain-shadow valleys and mist-laden paths. These trips are curated specifically for the monsoon season from July to September.",
    tag: "Rainforest & Valley Trails",
    borderColor: "border-teal-500/10 hover:border-teal-500/40",
    icon: CloudRain
  },
  "kerala-trips": {
    name: "Kerala Trips",
    query: "kerala",
    gradient: "from-emerald-900 via-teal-900 to-teal-800",
    description: "Explore Munnar tea garden estates, tranquil backwater houseboats, spice plantations, and the tropical beaches of Kovalam.",
    tag: "Tropical Heaven",
    borderColor: "border-emerald-500/10 hover:border-emerald-500/40",
    icon: Palmtree
  },
  "kashmir-trips": {
    name: "Kashmir & Ladakh Trips",
    query: "kashmir",
    gradient: "from-blue-900 via-indigo-950 to-indigo-900",
    description: "Embark on high-altitude expeditions, scenic Srinagar Dal Lake stays, Khardung La passes, and bike run adventures in Leh.",
    tag: "Himalayan Expeditions",
    borderColor: "border-indigo-500/10 hover:border-indigo-500/40",
    icon: Mountain
  },
  "couple-specials": {
    name: "Couple Specials",
    query: "couple",
    gradient: "from-rose-900 via-pink-900 to-rose-950",
    description: "Hand-crafted romantic itineraries featuring cozy houseboat stays, tea estate candlelit dinners, and private local tours.",
    tag: "Romantic Escapes",
    borderColor: "border-rose-500/10 hover:border-rose-500/40",
    icon: Heart
  },
  "weekend-group-trips": {
    name: "Weekend Group Trips",
    query: "weekend",
    gradient: "from-amber-900 via-orange-950 to-orange-900",
    description: "Vibrant group weekend escapes. Perfect for busy nomads looking for quick treks, beach camping, and tea garden trails.",
    tag: "Quick Gateways",
    borderColor: "border-orange-500/10 hover:border-orange-500/40",
    icon: Tent
  },
  "backpacking-trips": {
    name: "Backpacking Trips",
    query: "backpacking",
    gradient: "from-zinc-800 via-neutral-900 to-zinc-900",
    description: "Coordinator-supported adventurous tours. Experience raw landscapes, local culture homestays, and flexible itineraries.",
    tag: "Explorer Backpacker Style",
    borderColor: "border-zinc-500/10 hover:border-zinc-500/40",
    icon: Backpack
  }
};

interface CategoryExplorerProps {
  initialTours: TourPackage[];
  categorySlug: string;
}

export default function CategoryExplorer({ initialTours, categorySlug }: CategoryExplorerProps) {
  const allTours = initialTours || [];
  
  // Get Category Configuration
  const categoryConfig = CATEGORY_MAP[categorySlug];
  
  // Interactive States
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);
  const [activeModalTab, setActiveModalTab] = useState<"overview" | "itinerary" | "inclusions">("overview");
  
  // Booking parameters in modal
  const [bookingDate, setBookingDate] = useState("");
  const [guestsCount, setGuestsCount] = useState(1);

  if (!categoryConfig) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Category Not Found</h2>
        <p className="text-sm text-zinc-500">The requested travel category does not exist.</p>
        <Link href="/travel" className="inline-flex items-center gap-2 text-brand-orange text-sm font-semibold hover:underline">
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Travel Hub</span>
        </Link>
      </div>
    );
  }

  // Filter tours matching the specific category
  const filteredTours = allTours.filter(t => {
    const title = t.title.toLowerCase();
    const desc = t.description.toLowerCase();
    const loc = t.location.toLowerCase();
    
    switch(categoryConfig.query) {
      case "monsoon":
        return loc.includes("spiti") || desc.includes("spiti") || title.includes("spiti") || 
               loc.includes("gokarna") || title.includes("gokarna") || 
               loc.includes("manali") || title.includes("manali");
      case "kerala":
        return loc.includes("kerala");
      case "kashmir":
        return loc.includes("kashmir") || loc.includes("leh") || loc.includes("ladakh") || loc.includes("srinagar");
      case "couple":
        return (t.tag || "").includes("COUPLE") || title.includes("couple") || t.id === "tour-kashmir-6d" || t.id === "tour-kerala-highlights";
      case "weekend":
        return t.durationDays <= 3 || loc.includes("gokarna") || loc.includes("ooty") || loc.includes("coorg");
      case "backpacking":
        return t.durationDays >= 5 || title.includes("backpack") || loc.includes("manali") || loc.includes("meghalaya") || loc.includes("spiti") || loc.includes("leh");
      default:
        return false;
    }
  });

  const getTourStyle = (tour: TourPackage) => {
    const greenIds = ["tour-leh-7d", "tour-kashmir-6d", "tour-ooty-coonoor", "tour-coorg-chikmagalur", "tour-kerala-classic"];
    return greenIds.includes(tour.id) ? "ROOTS" : "WINGS";
  };

  const openDetailsModal = (tour: TourPackage) => {
    setSelectedTour(tour);
    setActiveModalTab("overview");
    setBookingDate("");
    setGuestsCount(1);
  };

  const CategoryIcon = categoryConfig.icon;

  return (
    <div className="w-full bg-brand-sand dark:bg-brand-dark/10">
      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        
        {/* Navigation Breadcrumb back to main Travel Page */}
        <div>
          <Link 
            href="/travel"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-550 hover:text-brand-orange transition-colors uppercase tracking-wider"
          >
            <ChevronLeft className="w-4.5 h-4.5" />
            <span>Travel Hub</span>
          </Link>
        </div>

        {/* Category Header Card */}
        <div className={`p-8 rounded-3xl bg-gradient-to-r ${categoryConfig.gradient} text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-white/5`}>
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 text-brand-orange">
              <CategoryIcon className="w-8 h-8 text-white shrink-0" />
              <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
                {categoryConfig.name}
              </h1>
            </div>
            <p className="text-sm text-zinc-200 max-w-2xl leading-relaxed">
              {categoryConfig.description}
            </p>
          </div>
          <span className="px-4 py-1.5 bg-black/25 border border-white/10 rounded-full text-xs font-bold uppercase tracking-wider text-zinc-300">
            {categoryConfig.tag}
          </span>
        </div>

        {/* Tours Grid */}
        {filteredTours.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-brand-dark/20 border border-zinc-200 rounded-3xl">
            <p className="text-zinc-500 font-medium">No tour packages listed under this category at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-16">
            {filteredTours.map((tour) => (
              <TourCard 
                key={tour.id} 
                tour={tour} 
                onOpenDetails={openDetailsModal} 
                getTourStyle={getTourStyle} 
                themeColor={categoryConfig.borderColor} 
              />
            ))}
          </div>
        )}

      </div>

      {/* Details & WhatsApp Inquiry Modal */}
      {selectedTour && (
        <div className="fixed inset-0 z-50 flex items-start md:items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-4xl bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 my-4 md:my-0 flex flex-col" style={{maxHeight: "min(90vh, 780px)"}}>

            
            {/* Header image cover */}
            <div className="relative h-48 md:h-64 w-full shrink-0">
              <Image
                src={selectedTour.imagePath}
                alt={selectedTour.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              {/* Close trigger */}
              <button
                onClick={() => setSelectedTour(null)}
                className="absolute top-4 right-4 z-10 p-2.5 text-white bg-black/40 hover:bg-black/60 rounded-full transition-all border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title parameters */}
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <span className={`inline-block px-3 py-1 text-xs font-extrabold uppercase rounded-lg border ${
                  getTourStyle(selectedTour) === "ROOTS" 
                    ? "bg-emerald-950/60 border-emerald-500/50 text-emerald-400" 
                    : "bg-blue-950/60 border-blue-500/50 text-blue-400"
                }`}>
                  {getTourStyle(selectedTour) === "ROOTS" ? "Roots Style (Green)" : "Wings Style (Blue)"}
                </span>
                <h2 className="text-xl md:text-3xl font-black tracking-tight uppercase leading-none">
                  {selectedTour.title}
                </h2>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-850 px-6 py-2.5 shrink-0 flex gap-4 text-sm font-semibold">
              <button
                onClick={() => setActiveModalTab("overview")}
                className={`py-2 px-3 rounded-lg transition-colors ${
                  activeModalTab === "overview" 
                    ? "bg-brand-orange/10 text-brand-orange" 
                    : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveModalTab("itinerary")}
                className={`py-2 px-3 rounded-lg transition-colors ${
                  activeModalTab === "itinerary" 
                    ? "bg-brand-orange/10 text-brand-orange" 
                    : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                }`}
              >
                Itinerary
              </button>
              <button
                onClick={() => setActiveModalTab("inclusions")}
                className={`py-2 px-3 rounded-lg transition-colors ${
                  activeModalTab === "inclusions" 
                    ? "bg-brand-orange/10 text-brand-orange" 
                    : "text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                }`}
              >
                Inclusions
              </button>
            </div>

            {/* Modal Body Contents */}
            <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
              
              {/* Details details */}
              <div className="w-full md:w-3/5 overflow-y-auto p-6 md:p-8 space-y-6 border-b md:border-b-0 md:border-r border-zinc-100 dark:border-zinc-800">
                {activeModalTab === "overview" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="p-3 bg-zinc-50 dark:bg-zinc-850 rounded-2xl space-y-1">
                        <Clock className="w-5 h-5 mx-auto text-brand-orange" />
                        <span className="block text-[10px] uppercase font-bold text-zinc-450">Duration</span>
                        <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{selectedTour.durationDays} Days</span>
                      </div>
                      <div className="p-3 bg-zinc-50 dark:bg-zinc-850 rounded-2xl space-y-1">
                        <Users className="w-5 h-5 mx-auto text-brand-orange" />
                        <span className="block text-[10px] uppercase font-bold text-zinc-450">Group Size</span>
                        <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{selectedTour.maxGroupSize} Nomads</span>
                      </div>
                      <div className="p-3 bg-zinc-50 dark:bg-zinc-850 rounded-2xl space-y-1">
                        <Star className="w-5 h-5 mx-auto text-brand-orange fill-brand-orange/20" />
                        <span className="block text-[10px] uppercase font-bold text-zinc-450">Rating</span>
                        <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{selectedTour.rating} / 5.0</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-extrabold text-sm uppercase tracking-wider text-zinc-955 dark:text-zinc-150">Trip Description</h3>
                      <p className="text-xs leading-6 text-zinc-600 dark:text-zinc-350">{selectedTour.description}</p>
                    </div>

                    <div className={`p-4 rounded-2xl border ${
                      getTourStyle(selectedTour) === "ROOTS" 
                        ? "bg-emerald-500/5 border-emerald-500/25 text-emerald-800 dark:text-emerald-450" 
                        : "bg-blue-500/5 border-blue-500/25 text-blue-800 dark:text-blue-450"
                    } text-xs space-y-1.5`}>
                      <h4 className="font-extrabold uppercase tracking-wide">
                        {getTourStyle(selectedTour) === "ROOTS" ? "Roots (Green) Caravan Policy" : "Wings (Blue) BACKPACKER Policy"}
                      </h4>
                      <p className="leading-relaxed">
                        {getTourStyle(selectedTour) === "ROOTS" 
                          ? "Captain-guided travel structure. Fully structured sightseeing and dry family guidelines (smoking/alcohol prohibited)."
                          : "Led by coordinators. Open-ended exploration guidelines. Designated safety zones allowed for personal choices."}
                      </p>
                    </div>
                  </div>
                )}

                {activeModalTab === "itinerary" && (
                  <div className="space-y-4">
                    <h3 className="font-extrabold text-sm uppercase tracking-wider text-zinc-955 dark:text-zinc-150">Itinerary Overview</h3>
                    <div className="space-y-4 border-l border-zinc-200 dark:border-zinc-800 pl-4 ml-2">
                      {Array.from({ length: selectedTour.durationDays }).map((_, idx) => (
                        <div key={`day-${idx}`} className="relative space-y-1">
                          <span className="absolute -left-[25px] top-1.5 w-3 h-3 rounded-full bg-brand-orange ring-4 ring-white dark:ring-zinc-900" />
                          <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Day {idx + 1}: Expedition Details</h4>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Acclimatization, nature trails, group camp bonfire events, and overnight rest coordinates.</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeModalTab === "inclusions" && (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <h3 className="font-extrabold text-sm uppercase tracking-wider text-zinc-955 dark:text-zinc-150">Expedition Inclusions</h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-600 dark:text-zinc-350">
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>Local stays in carved-wood houseboats / tents</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>All meals (Healthy buffet dinners & breakfasts)</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>Acclimatization guides & permits</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>Oxygen support equipment & medical assistance</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Booking widgets */}
              <div className="w-full md:w-2/5 bg-zinc-50 dark:bg-zinc-950 p-6 flex flex-col justify-between space-y-6 overflow-y-auto shrink-0">
                <div className="space-y-4">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-zinc-955 dark:text-zinc-155 flex items-center gap-2">
                    <CalendarCheck className="w-4.5 h-4.5 text-brand-orange" />
                    <span>Inquire Spots</span>
                  </h3>
                  
                  {/* Select Date */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-450 uppercase tracking-widest block">Travel Date</label>
                    <input
                      type="date"
                      value={bookingDate}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full py-2.5 px-3.5 text-xs bg-white dark:bg-brand-dark border border-zinc-200 dark:border-zinc-850 rounded-xl outline-none focus:border-brand-orange dark:text-zinc-200"
                    />
                  </div>

                  {/* Travelers count */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-450 uppercase tracking-widest block">Number of Guests</label>
                    <input
                      type="number"
                      min="1"
                      max={selectedTour.maxGroupSize}
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(Math.max(1, Number(e.target.value)))}
                      className="w-full py-2.5 px-3.5 text-xs bg-white dark:bg-brand-dark border border-zinc-200 dark:border-zinc-850 rounded-xl outline-none focus:border-brand-orange dark:text-zinc-200"
                    />
                  </div>
                </div>

                {/* Estimate */}
                <div className="pt-4 border-t border-zinc-200 dark:border-zinc-850 space-y-4">
                  <div className="flex justify-between items-end">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-zinc-450 uppercase font-bold tracking-wider">Per Person</span>
                      <span className="text-base font-extrabold text-brand-orange">
                        ₹{selectedTour.pricePerPerson.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-[10px] text-zinc-450 uppercase font-bold tracking-wider">Total Est.</span>
                      <span className="text-xl font-black text-brand-orange">
                        ₹{(selectedTour.pricePerPerson * guestsCount).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  {/* WhatsApp send */}
                  <a
                    href={`https://wa.me/919999999999?text=${encodeURIComponent(
                      `Hi Gobanjara! I would like to inquire/book the tour: ${selectedTour.title} (${selectedTour.durationDays} Days) for ${guestsCount} travelers.${bookingDate ? ` Preferred start date: ${new Date(bookingDate).toLocaleDateString()}` : ""}. Total Estimate: ₹${(selectedTour.pricePerPerson * guestsCount).toLocaleString("en-IN")}. Please confirm slots.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-emerald-650 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-md shadow-emerald-500/10 transition-all hover:scale-102"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>Inquire via WhatsApp</span>
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Reusable Tour Card Component
interface TourCardProps {
  tour: TourPackage;
  onOpenDetails: (tour: TourPackage) => void;
  getTourStyle: (tour: TourPackage) => string;
  themeColor: string;
}

function TourCard({ tour, onOpenDetails, getTourStyle, themeColor }: TourCardProps) {
  const isRootsStyle = getTourStyle(tour) === "ROOTS";
  const originalPrice = tour.originalPrice || (tour.pricePerPerson * 1.25);

  return (
    <div className={`group bg-white dark:bg-brand-dark/45 border rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full ${themeColor}`}>
      {/* Cover Image */}
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={tour.imagePath}
          alt={tour.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5 items-start z-10">
          <span className="px-2.5 py-1 bg-zinc-950/70 border border-white/10 backdrop-blur-md text-white text-[10px] font-bold uppercase rounded-lg shadow-sm">
            {tour.durationDays} Days / {tour.durationDays - 1} Nights
          </span>
          <span className={`px-2.5 py-1 text-[9px] font-black uppercase rounded-lg text-white shadow-sm ${
            isRootsStyle ? "bg-emerald-600" : "bg-blue-600"
          }`}>
            {isRootsStyle ? "Roots (Green)" : "Wings (Blue)"}
          </span>
        </div>

        {/* Discount Badge */}
        {originalPrice > tour.pricePerPerson && (
          <div className="absolute top-4 right-4 bg-brand-orange text-white text-[10px] font-black px-2.5 py-1 rounded-lg shadow-md animate-pulse z-10">
            {Math.round(((originalPrice - tour.pricePerPerson) / originalPrice) * 100)}% OFF
          </div>
        )}
      </div>

      {/* Info Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <span className="text-[10px] font-black uppercase text-brand-orange tracking-widest block">
            {tour.tag || "GROUP EXPEDITION"}
          </span>
          
          <div className="flex items-center gap-1 text-[11px] text-zinc-500 font-bold">
            <Star className="w-3.5 h-3.5 fill-brand-orange text-brand-orange" />
            <span className="text-zinc-800 dark:text-zinc-200">{tour.rating}</span>
            <span>({tour.location})</span>
          </div>

          <h3 className="text-base font-extrabold text-zinc-950 dark:text-zinc-50 group-hover:text-brand-orange transition-colors leading-snug tracking-tight">
            {tour.title.toUpperCase()}
          </h3>
          
          <p className="text-xs leading-5 text-zinc-500 dark:text-zinc-400 line-clamp-2">
            {tour.description}
          </p>
        </div>

        {/* Pricing & CTA */}
        <div className="space-y-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/40">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[10px] text-zinc-400 uppercase font-semibold">From</span>
            <span className="text-xs line-through text-zinc-400 font-semibold">
              ₹{originalPrice.toLocaleString("en-IN")}
            </span>
            <span className="text-base font-black text-brand-orange">
              ₹{tour.pricePerPerson.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onOpenDetails(tour)}
              className="py-2.5 px-3 bg-brand-orange hover:bg-brand-orange/95 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1 shadow-md shadow-brand-orange/10 transition-all hover:scale-102"
            >
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href={`https://wa.me/919999999999?text=${encodeURIComponent(`Hi Gobanjara! I am interested in details regarding: ${tour.title} (${tour.durationDays} Days). Please share departure slots and schedules.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 border border-zinc-250 dark:border-zinc-850 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all hover:scale-102"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500/10" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
