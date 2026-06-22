import React from "react";
import { Compass, Tent } from "lucide-react";

export default function ShopPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-[60vh] flex flex-col items-center justify-center text-center">
      <div className="bg-brand-orange/10 p-6 rounded-full mb-8">
        <Tent className="w-16 h-16 text-brand-orange" />
      </div>
      
      <span className="text-xs font-bold text-brand-orange uppercase tracking-widest mb-4">Adventure Gear</span>
      <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-zinc-950 dark:text-zinc-50 mb-6">
        Gobanjara <span className="text-brand-orange">Shop</span>
      </h1>
      
      <p className="max-w-xl text-base sm:text-lg text-zinc-500 dark:text-zinc-400 mb-10">
        We are currently sourcing the best high-altitude trekking, camping, and exploration gear for you. Our store is getting ready for an epic launch. 
      </p>

      <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-100 dark:bg-zinc-800 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
        <Compass className="w-4 h-4 animate-spin-slow" />
        Coming Soon...
      </div>
    </div>
  );
}
