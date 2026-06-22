"use client";

import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { 
  Search, 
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
  ChevronRight,
  CalendarCheck
} from "lucide-react";
import { TourPackage } from "@/lib/seed-data";

interface TravelExplorerProps {
  initialTours: TourPackage[];
}

export default function TravelExplorer({ initialTours }: TravelExplorerProps) {
  const searchParams = useSearchParams();
  const allTours = initialTours || [];
  
  // Interactive States
  const [selectedTour, setSelectedTour] = useState<TourPackage | null>(null);
  const [activeModalTab, setActiveModalTab] = useState<"overview" | "itinerary" | "inclusions">("overview");
  
  // Modal Booking States
  const [bookingDate, setBookingDate] = useState("");
  const [guestsCount, setGuestsCount] = useState(1);

  // Smooth scroll callback when category search query changes
  useEffect(() => {
    const catParam = searchParams.get("category");
    if (catParam) {
      let targetId = "";
      if (catParam === "Monsoon Specials") targetId = "monsoon-trips";
      else if (catParam === "Kerala Trips") targetId = "kerala-trips";
      else if (catParam === "Kashmir Trips") targetId = "kashmir-trips";
      else if (catParam === "Couple Specials") targetId = "couple-trips";
      else if (catParam === "Weekend Group Trips") targetId = "weekend-trips";
      else if (catParam === "Backpacking Trips") targetId = "backpacking-trips";

      if (targetId) {
        const element = document.getElementById(targetId);
        if (element) {
          const headerOffset = 100; // offset to clear the sticky navbar
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      }
    }
  }, [searchParams]);

  // Category Resolvers
  const getTourStyle = (tour: TourPackage) => {
    const greenIds = ["tour-leh-7d", "tour-kashmir-6d", "tour-ooty-coonoor", "tour-coorg-chikmagalur", "tour-kerala-classic"];
    return greenIds.includes(tour.id) ? "ROOTS" : "WINGS";
  };

  const getToursByCategory = (category: string) => {
    switch(category) {
      case "monsoon":
        return allTours.filter(t => {
          const title = t.title.toLowerCase();
          const desc = t.description.toLowerCase();
          const loc = t.location.toLowerCase();
          return loc.includes("spiti") || desc.includes("spiti") || title.includes("spiti") || 
                 loc.includes("gokarna") || title.includes("gokarna") || 
                 loc.includes("manali") || title.includes("manali");
        });
      case "kerala":
        return allTours.filter(t => t.location.toLowerCase().includes("kerala"));
      case "kashmir":
        return allTours.filter(t => 
          t.location.toLowerCase().includes("kashmir") || 
          t.location.toLowerCase().includes("leh") || 
          t.location.toLowerCase().includes("ladakh") || 
          t.location.toLowerCase().includes("srinagar")
        );
      case "couple":
        return allTours.filter(t => 
          (t.tag || "").includes("COUPLE") || 
          t.title.toLowerCase().includes("couple") ||
          t.id === "tour-kashmir-6d" ||
          t.id === "tour-kerala-highlights"
        );
      case "weekend":
        return allTours.filter(t => 
          t.durationDays <= 3 || 
          t.location.toLowerCase().includes("gokarna") || 
          t.location.toLowerCase().includes("ooty") || 
          t.location.toLowerCase().includes("coorg")
        );
      case "backpacking":
        return allTours.filter(t => 
          t.durationDays >= 5 || 
          t.title.toLowerCase().includes("backpack") || 
          t.location.toLowerCase().includes("manali") || 
          t.location.toLowerCase().includes("meghalaya") || 
          t.location.toLowerCase().includes("spiti") || 
          t.location.toLowerCase().includes("leh")
        );
      default:
        return allTours;
    }
  };



  const openDetailsModal = (tour: TourPackage) => {
    setSelectedTour(tour);
    setActiveModalTab("overview");
    setBookingDate("");
    setGuestsCount(1);
  };

  return (
    <div className="w-full bg-brand-sand dark:bg-brand-dark/10">
      {/* Hero Banner Image */}
      <div className="w-full h-[250px] sm:h-[350px] lg:h-[450px] overflow-hidden shadow-sm relative">
        <img
          src="/images/travel_banner_final.png"
          alt="Travel Hero Banner"
          className="w-full h-full object-cover object-center block"
        />
      </div>

      {/* Main Container - Category Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        
        <div className="text-center space-y-3">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-zinc-900 dark:text-zinc-50">Explore Destinations</h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto text-sm">Select your travel category below. We will add custom background images for these templates soon!</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[
            {
              id: "monsoon-specials",
              title: "Monsoon Trips",
              description: "Chasing rain-shadow valleys and mist-laden paths.",
              href: "/travel/monsoon-specials",
              image: "/images/categories/monsoon.jpg",
            },
            {
              id: "kerala-trips",
              title: "Kerala Trips",
              description: "Explore Munnar tea garden estates, tranquil backwater houseboats...",
              href: "/travel/kerala-trips",
              image: "/images/categories/kerala.jpg",
            },
            {
              id: "kashmir-trips",
              title: "Kashmir Trips",
              description: "Embark on high-altitude expeditions, scenic Srinagar...",
              href: "/travel/kashmir-trips",
              image: "/images/categories/kashmir.jpg",
            },
            {
              id: "couple-specials",
              title: "Couple Specials",
              description: "Hand-crafted romantic itineraries featuring cozy houseboat stays...",
              href: "/travel/couple-specials",
              image: "/images/categories/couple.jpg",
            },
            {
              id: "weekend-group-trips",
              title: "Weekend Group Trips",
              description: "Vibrant group weekend escapes. Perfect for busy nomads...",
              href: "/travel/weekend-group-trips",
              image: "/images/categories/weekend.jpg",
            },
            {
              id: "backpacking-trips",
              title: "Backpacking Trips",
              description: "Coordinator-supported adventurous tours. Experience raw landscapes...",
              href: "/travel/backpacking-trips",
              image: "/images/categories/backpacking.png",
            }
          ].map((category) => (
            <a 
              key={category.id}
              href={category.href}
              className="relative block h-[420px] rounded-2xl overflow-hidden shadow-lg group hover:-translate-y-1 transition-all duration-300 border border-zinc-200 dark:border-zinc-800"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${category.image})` }}
              />
              

              {/* Bottom Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/60 to-transparent top-1/4 z-0" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-6 space-y-2 z-10 flex flex-col justify-end h-1/2">
                <h3 className="text-2xl font-bold text-white leading-tight">{category.title}</h3>
                <p className="text-sm text-zinc-300 line-clamp-2 leading-relaxed font-medium">
                  {category.description}
                </p>
                <div className="pt-3">
                  <span className="inline-block px-6 py-2 rounded-lg border border-white/30 text-xs font-semibold text-white hover:bg-white hover:text-zinc-950 transition-colors">
                    Explore Now
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* ========================================================
          POPUP DETAILS & WHATSAPP WIDGET MODAL
          ======================================================== */}
      {selectedTour && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto animate-fade-in">
          <div className="relative w-full max-w-4xl bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 max-h-[90vh] flex flex-col">
            
            {/* Header / Cover Image */}
            <div className="relative h-64 md:h-80 w-full shrink-0">
              <Image
                src={selectedTour.imagePath}
                alt={selectedTour.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              
              {/* Close Action */}
              <button
                onClick={() => setSelectedTour(null)}
                className="absolute top-4 right-4 z-10 p-2.5 text-white bg-black/40 hover:bg-black/60 rounded-full transition-all border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title & Badge */}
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

            {/* Modal Navigation Tabs */}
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

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col md:flex-row gap-8">
              
              {/* Left Column: Details */}
              <div className="w-full md:w-3/5 space-y-6">
                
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

                    {/* Policy Box */}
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

              {/* Right Column: Interactive Booking Widget */}
              <div className="w-full md:w-2/5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-150 dark:border-zinc-850 p-6 rounded-2xl flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-zinc-950 dark:text-zinc-150 flex items-center gap-2">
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

                  {/* Travelers */}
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

                {/* Calculation Summary */}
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

                  {/* WhatsApp Action */}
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

// Inner helper component for Tour Cards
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
        
        {/* Left Badges */}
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

        {/* Right Discount Badge */}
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

          <h3 className="text-base font-extrabold text-zinc-955 dark:text-zinc-50 group-hover:text-brand-orange transition-colors leading-snug tracking-tight">
            {tour.title.toUpperCase()}
          </h3>
          
          <p className="text-xs leading-5 text-zinc-500 dark:text-zinc-400 line-clamp-2">
            {tour.description}
          </p>
        </div>

        {/* Pricing & Call-to-action */}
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
 
