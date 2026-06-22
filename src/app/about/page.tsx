import React from "react";
import Image from "next/image";
import { Compass, Users, Heart, Shield, Award, Landmark } from "lucide-react";

export default function AboutPage() {
  const stats = [
    { number: "5000+", label: "Happy Nomads" },
    { number: "50+", label: "Local Guides" },
    { number: "120+", label: "Custom Itineraries" },
    { number: "4.9/5", label: "Average Rating" }
  ];

  const values = [
    {
      title: "Designed For You",
      desc: "No pre-packaged blueprints. We draft itineraries reflecting your individual tempo, fitness, and photographic dreams.",
      icon: Compass,
      color: "text-brand-orange bg-brand-orange/10"
    },
    {
      title: "Nomadic Safety Protocols",
      desc: "Our expeditions maintain strict acclimatization schedules, carry portable oxygen, and keep active check-ins with local coordinators.",
      icon: Shield,
      color: "text-brand-amber bg-brand-amber/10"
    },
    {
      title: "Supporting Local Hostels",
      desc: "We stay in family-run Himalayan homestays, employ certified local mountaineers, and directly fund village schools.",
      icon: Landmark,
      color: "text-brand-emerald bg-brand-emerald/10"
    }
  ];

  return (
    <div className="w-full pb-20 space-y-24">
      
      {/* Hero section */}
      <section className="relative w-full h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/kashmir.png"
            alt="Mountains of Kashmir"
            fill
            className="object-cover object-center brightness-55"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950/70" />
        </div>
        <div className="relative z-10 text-center text-white space-y-4 max-w-xl px-4">
          <span className="text-xs font-bold text-brand-amber uppercase tracking-wider">Our Story</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">Who is Gobanjara?</h1>
          <p className="text-zinc-200 text-sm sm:text-base leading-6 font-medium">
            Wanderers at heart, local experts by choice. We shape adventures that redefine how you discover the Himalayas.
          </p>
        </div>
      </section>

      {/* Philosophy Block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-bold text-brand-orange uppercase tracking-wider">Our Philosophy</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 dark:text-zinc-50 leading-tight">
            We believe travel should be personal, local, and slow.
          </h2>
          <p className="text-sm leading-7 text-zinc-650 dark:text-zinc-350">
            For years, commercial tourism condensed majestic landscapes into tight schedules and buses. Gobanjara arose to break that model. In Sanskrit, **Banjara** translates to "wanderer" or "nomad." We design travel that embraces the nomad's freedom.
          </p>
          <p className="text-sm leading-7 text-zinc-650 dark:text-zinc-350">
            When you travel with us, you are not booking a ticket on a conveyor belt. You are partnering with local hosts in Srinagar, mountaineering guides in Leh, and monastery caretakers in Spiti to build an authentic chapter of your life story.
          </p>
        </div>

        {/* Stats visual */}
        <div className="grid grid-cols-2 gap-6 bg-white dark:bg-brand-dark/45 border border-zinc-100 dark:border-zinc-800/60 p-8 rounded-3xl shadow-sm">
          {stats.map((stat, i) => (
            <div key={i} className="p-6 text-center space-y-2 border-b last:border-b-0 border-zinc-100 dark:border-zinc-850/40">
              <span className="block text-3xl sm:text-4xl font-black text-brand-orange">{stat.number}</span>
              <span className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Core values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-xs font-bold text-brand-orange uppercase tracking-wider">Our Values</span>
          <h2 className="text-3xl font-extrabold text-zinc-950 dark:text-zinc-50">What Drives Us</h2>
          <p className="text-sm text-zinc-500">The core principles that shape every single itinerary we compose.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((val, i) => {
            const Icon = val.icon;
            return (
              <div key={i} className="p-8 bg-white dark:bg-brand-dark/45 border border-zinc-100 dark:border-zinc-800/60 rounded-2xl shadow-sm flex flex-col items-center text-center space-y-4">
                <div className={`p-4 rounded-xl ${val.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-zinc-950 dark:text-zinc-50">{val.title}</h3>
                <p className="text-xs leading-6 text-zinc-500 dark:text-zinc-400">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
