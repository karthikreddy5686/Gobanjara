"use client";

import React, { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  MessageSquareCode,
  Clock,
  Compass
} from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Mock submit delay
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-brand-orange uppercase tracking-wider">Get in Touch</span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">
          Contact <span className="text-brand-orange">Gobanjara</span>
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Have questions about altitude acclimatization, permits, custom itineraries, or gear sizing? Contact us.
        </p>
      </div>

      {/* Grid of contact card info and form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        
        {/* Info Column */}
        <div className="space-y-6 lg:col-span-1">
          {/* Card 1: Phone */}
          <div className="p-6 bg-white dark:bg-brand-dark/45 border border-zinc-100 dark:border-zinc-800/60 rounded-2xl shadow-sm flex items-start gap-4">
            <div className="p-3 bg-brand-orange/10 text-brand-orange rounded-xl">
              <Phone className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-550">Call Us</h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">Mon-Sat from 9am to 6pm</p>
              <a href="tel:+914035688076" className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 hover:text-brand-orange block">
                +91 40 3568 8076
              </a>
            </div>
          </div>

          {/* Card 2: Email */}
          <div className="p-6 bg-white dark:bg-brand-dark/45 border border-zinc-100 dark:border-zinc-800/60 rounded-2xl shadow-sm flex items-start gap-4">
            <div className="p-3 bg-brand-orange/10 text-brand-orange rounded-xl">
              <Mail className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-550">Email Support</h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">We reply within 12 hours</p>
              <a href="mailto:hello@thereformdesign.com" className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 hover:text-brand-orange block">
                hello@thereformdesign.com
              </a>
            </div>
          </div>

          {/* Card 3: Address */}
          <div className="p-6 bg-white dark:bg-brand-dark/45 border border-zinc-100 dark:border-zinc-800/60 rounded-2xl shadow-sm flex items-start gap-4">
            <div className="p-3 bg-brand-orange/10 text-brand-orange rounded-xl shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-550">Hyderabad HQ</h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-5">
                1st Floor, Plot # 901, Ayyappa Society Main Rd, SBH Officers Colony, Mega Hills, Madhapur, Hyderabad, 500081.
              </p>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-2 bg-white dark:bg-brand-dark/45 border border-zinc-100 dark:border-zinc-800/60 p-8 rounded-3xl shadow-sm">
          {submitted ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-brand-emerald flex items-center justify-center animate-bounce">
                <CheckCircle2 className="w-8 h-8 text-brand-emerald" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-550">Message Sent Successfully!</h3>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 max-w-md">
                  Thank you for reaching out to Gobanjara. One of our travel coordinators will get in touch with you shortly.
                </p>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="py-2.5 px-6 bg-zinc-950 hover:bg-zinc-900 text-white text-xs font-semibold rounded-xl"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="font-bold text-lg text-zinc-950 dark:text-zinc-50">Send Us a Message</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full py-3 px-4 text-xs bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:border-brand-orange dark:bg-zinc-800/40 dark:border-zinc-700/50 dark:text-zinc-100"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full py-3 px-4 text-xs bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:border-brand-orange dark:bg-zinc-800/40 dark:border-zinc-700/50 dark:text-zinc-100"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Phone Number (Optional)</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full py-3 px-4 text-xs bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:border-brand-orange dark:bg-zinc-800/40 dark:border-zinc-700/50 dark:text-zinc-100"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Your Message</label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you plan your Himalayan getaway?"
                  className="w-full py-3 px-4 text-xs bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:border-brand-orange dark:bg-zinc-800/40 dark:border-zinc-700/50 dark:text-zinc-100 resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-brand-orange hover:bg-brand-orange/95 text-white font-semibold rounded-xl shadow-lg shadow-brand-orange/15 flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Styled Mock Map Container */}
      <section className="space-y-4">
        <h3 className="font-bold text-zinc-950 dark:text-zinc-50 text-center">Find Us on Map</h3>
        
        <div className="relative h-80 w-full bg-gradient-to-tr from-brand-sand via-zinc-100 to-zinc-200 dark:from-brand-dark dark:via-zinc-800/40 dark:to-zinc-800/60 rounded-3xl border border-zinc-150 dark:border-zinc-800/60 overflow-hidden flex flex-col items-center justify-center shadow-inner">
          {/* Compass graphic */}
          <Compass className="w-16 h-16 text-brand-orange/20 animate-float" />
          
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          
          {/* Marker overlay */}
          <div className="absolute z-10 bg-white dark:bg-brand-dark border border-zinc-100 dark:border-zinc-750/80 p-4 rounded-xl shadow-lg max-w-xs text-center space-y-2">
            <div className="flex justify-center text-brand-orange">
              <MapPin className="w-5 h-5 text-brand-orange shrink-0 animate-bounce" />
            </div>
            <h4 className="font-bold text-xs">Gobanjara HQ Office</h4>
            <p className="text-[10px] text-zinc-400">Madhapur, SBH Officers Colony, Hyderabad, 500081</p>
          </div>
        </div>
      </section>

    </div>
  );
}
