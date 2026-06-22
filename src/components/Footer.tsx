"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Send, 
  MapPin, 
  Phone, 
  Mail, 
  Compass,
  CheckCircle2
} from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
      setSubscribed(false);
    }, 3000);
  };

  return (
    <footer className="w-full bg-white text-zinc-600 dark:bg-brand-dark dark:text-zinc-400 pt-16 pb-8 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Section */}
        <div className="space-y-5">
          <Link href="/" className="flex items-center group w-max hover:opacity-90 transition-opacity">
            <div className="dark:bg-white/90 p-1.5 rounded-xl dark:-ml-1.5">
              <Image
                src="/images/logo.png"
                alt="Go Banjara"
                width={200}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </div>
          </Link>
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            Discover tailor-made travel experiences crafted around your interests, pace, and dreams — not pre-planned tours. Explore the Himalayas, valleys, and dunes with local experts.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <a 
              href="https://www.facebook.com/gobanjara.official" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 bg-zinc-100 dark:bg-zinc-900 rounded-lg hover:bg-brand-orange hover:text-white dark:hover:text-white transition-colors text-zinc-800 dark:text-zinc-400"
            >
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/>
              </svg>
            </a>
            <a 
              href="https://www.instagram.com/gobanjara_official" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 bg-zinc-100 dark:bg-zinc-900 rounded-lg hover:bg-brand-orange hover:text-white dark:hover:text-white transition-colors text-zinc-800 dark:text-zinc-400"
            >
              <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a 
              href="https://www.linkedin.com/company/go-banjara/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 bg-zinc-100 dark:bg-zinc-900 rounded-lg hover:bg-brand-orange hover:text-white dark:hover:text-white transition-colors text-zinc-800 dark:text-zinc-400"
            >
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-zinc-900 dark:text-white text-xs font-bold uppercase tracking-widest mb-6">Quick Links</h4>
          <nav className="flex flex-col gap-3.5 text-sm">
            <Link href="/" className="hover:text-brand-orange transition-colors">Home</Link>
            <Link href="/about" className="hover:text-brand-orange transition-colors">About Us</Link>
            <Link href="/shop" className="hover:text-brand-orange transition-colors">Shop Gear</Link>
            <Link href="/travel" className="hover:text-brand-orange transition-colors">Travel Packages</Link>
            <Link href="/blog" className="hover:text-brand-orange transition-colors">Blog & Guides</Link>
            <Link href="/contact" className="hover:text-brand-orange transition-colors">Contact Us</Link>
          </nav>
        </div>

        {/* Contact Info */}
        <div className="space-y-4 text-sm">
          <h4 className="text-zinc-900 dark:text-white text-xs font-bold uppercase tracking-widest mb-6">Address</h4>
          <div className="flex gap-3">
            <MapPin className="w-5 h-5 shrink-0 text-brand-orange mt-0.5" />
            <p className="leading-6">
              1st Floor, Plot # 901, Ayyappa Society Main Rd, SBH Officers Colony, Mega Hills, Madhapur, Hyderabad, Telangana 500081.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-4.5 h-4.5 text-brand-orange" />
            <a href="tel:+914035688076" className="hover:text-zinc-900 dark:hover:text-white transition-colors">+91 40 3568 8076</a>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-4.5 h-4.5 text-brand-orange" />
            <a href="mailto:hello@thereformdesign.com" className="hover:text-zinc-900 dark:hover:text-white transition-colors">hello@thereformdesign.com</a>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="space-y-4">
          <h4 className="text-zinc-900 dark:text-white text-xs font-bold uppercase tracking-widest mb-6">Secret Deals ✈️</h4>
          <p className="text-sm leading-6">
            Join our traveler community and get exclusive offers, destination guides, and early access to limited-time trips.
          </p>

          <form onSubmit={handleSubscribe} className="relative mt-4">
            <input
              type="email"
              required
              disabled={subscribed}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="w-full py-3 pl-4 pr-12 text-sm bg-zinc-50 border border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800 rounded-xl outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={subscribed}
              className="absolute right-1.5 top-1.5 p-2 bg-brand-orange hover:bg-brand-orange/95 text-white rounded-lg transition-colors flex items-center justify-center disabled:bg-emerald-500"
            >
              {subscribed ? <CheckCircle2 className="w-4 h-4" /> : <Send className="w-4 h-4" />}
            </button>
          </form>
          {subscribed && (
            <p className="text-xs text-brand-emerald flex items-center gap-1.5 mt-2 animate-fade-in font-medium">
              <Compass className="w-3.5 h-3.5 animate-spin" />
              <span>Perfect! Check your inbox for secret deals.</span>
            </p>
          )}
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-zinc-200 dark:border-zinc-900 text-center text-xs text-zinc-500 dark:text-zinc-600 flex flex-col sm:flex-row justify-between items-center gap-4">
        <span>© Copyright Gobanjara 2026. All rights reserved.</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-zinc-800 dark:hover:text-zinc-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-800 dark:hover:text-zinc-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
