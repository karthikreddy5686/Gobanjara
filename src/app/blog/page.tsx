"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Search, Calendar, User, Clock, ArrowRight, Compass } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  readTime: string;
  category: "GUIDE" | "ITINERARY" | "ADVENTURE";
  imagePath: string;
}

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("ALL");

  const posts: BlogPost[] = [
    {
      id: "post-1",
      title: "Top 10 Places to Visit in Ladakh You Shouldn't Miss",
      excerpt: "From the dramatic blue waves of Pangong Tso to the ancient spiritual chanting in Thiksey Monastery, discover the absolute best places to visit in Leh Ladakh.",
      date: "June 15, 2026",
      author: "Stanzin Angmo",
      readTime: "6 min read",
      category: "GUIDE",
      imagePath: "/images/leh.png"
    },
    {
      id: "post-2",
      title: "7-Day Leh Ladakh Itinerary for First-Time Travelers",
      excerpt: "Acclimatize safely, map your routes through Nubra Valley, sleep under the stars in Pangong Lake, and discover Ladakh's absolute best in exactly 7 days.",
      date: "May 28, 2026",
      author: "Akash Malhotra",
      readTime: "8 min read",
      category: "ITINERARY",
      imagePath: "/images/hero.png"
    },
    {
      id: "post-3",
      title: "Ladakh Bike Trip Guide: Routes, Budget & Essential Tips",
      excerpt: "Riding Khardung La Pass on an Enfield requires mental grit and physical preparation. We outline route planning, backup logistics, permits, and fuel stations.",
      date: "April 14, 2026",
      author: "Rohit Sharma",
      readTime: "12 min read",
      category: "ADVENTURE",
      imagePath: "/images/spiti.png"
    },
    {
      id: "post-4",
      title: "Leh Ladakh Travel Guide 2026: Best Time & Complete Planning",
      excerpt: "Is June better than September? Should you fly or drive? Get up-to-date information on tourism regulations, high-altitude permits, and local weather forecasts.",
      date: "March 10, 2026",
      author: "Neha Kapoor",
      readTime: "10 min read",
      category: "GUIDE",
      imagePath: "/images/srinagar.png"
    },
    {
      id: "post-5",
      title: "Ultimate Ladakh Travel Guide: Plan Your Perfect Himalayan Adventure",
      excerpt: "Your exhaustive guide to packing, choosing homestays vs camps, understanding high altitude sickness (AMS), and styling your gear like a seasoned nomad.",
      date: "Feb 22, 2026",
      author: "Gobanjara Team",
      readTime: "15 min read",
      category: "GUIDE",
      imagePath: "/images/kashmir.png"
    }
  ];

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = 
      post.title.toLowerCase().includes(search.toLowerCase()) || 
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = 
      activeCategory === "ALL" || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["ALL", "GUIDE", "ITINERARY", "ADVENTURE"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-brand-orange uppercase tracking-wider">Stories, tips, and guides</span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">
          Gobanjara <span className="text-brand-orange">Blog</span>
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Get insider travel advice, gear checklists, and acclimatization guides written by local Himalayan nomads.
        </p>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white dark:bg-brand-dark/45 border border-zinc-100 dark:border-zinc-800/60 p-4 rounded-2xl shadow-sm">
        
        {/* Category Tabs */}
        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs font-bold px-4 py-2.5 rounded-xl transition-all capitalize whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-brand-orange text-white shadow-md shadow-brand-orange/15"
                  : "text-zinc-600 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800/40"
              }`}
            >
              {cat === "ALL" ? "All Stories" : cat.toLowerCase()}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-3 w-4.5 h-4.5 text-zinc-400" />
          <input
            type="text"
            placeholder="Search stories, tips..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full py-2.5 pl-11 pr-4 text-xs bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:border-brand-orange dark:bg-zinc-800/40 dark:border-zinc-700/50 dark:text-zinc-100"
          />
        </div>
      </div>

      {/* Blog Cards Grid */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-brand-dark/20 border border-zinc-150 dark:border-zinc-800/40 rounded-3xl space-y-4 flex flex-col items-center">
          <Compass className="w-12 h-12 text-zinc-300 dark:text-zinc-700 animate-spin" />
          <div>
            <h4 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">No blog posts found</h4>
            <p className="text-sm text-zinc-500 mt-1">Try relaxing your search keywords.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article 
              key={post.id} 
              className="group bg-white dark:bg-brand-dark/45 border border-zinc-100 dark:border-zinc-800/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col h-full"
            >
              {/* Cover Photo */}
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={post.imagePath}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-103 transition-transform duration-300"
                />
                <span className="absolute top-4 left-4 px-2 py-0.5 bg-zinc-950/70 border border-white/10 backdrop-blur-md text-white text-[9px] font-bold uppercase rounded-md">
                  {post.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex gap-4 items-center text-[10px] font-bold text-zinc-400 uppercase tracking-wide">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-zinc-950 dark:text-zinc-50 group-hover:text-brand-orange transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs leading-5 text-zinc-500 dark:text-zinc-450 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-zinc-150 dark:border-zinc-800/40">
                  <span className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    <span>By {post.author}</span>
                  </span>
                  <button className="text-brand-orange hover:text-brand-orange/95 text-xs font-semibold flex items-center gap-1.5 hover:gap-2.5 transition-all">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

    </div>
  );
}
