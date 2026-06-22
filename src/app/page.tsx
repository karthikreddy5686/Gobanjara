import React from "react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full pb-20">
      
      {/* Hero Section */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero_new.jpg"
            alt="Person overlooking a misty mountain lake"
            fill
            className="object-cover object-center brightness-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-black/35" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white space-y-8 flex flex-col items-center">
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight max-w-4xl drop-shadow-md">
            Your Journey, Designed Just <span className="text-brand-bright-orange drop-shadow-md">For You</span>
          </h1>
        </div>
      </section>
      
    </div>
  );
}

