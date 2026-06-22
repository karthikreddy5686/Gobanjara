"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "@/context/CartContext";
import AuthModal from "./AuthModal";
import { 
  ShoppingBag, 
  Menu, 
  X, 
  User, 
  Phone, 
  Mail, 
  Trash2, 
  Plus, 
  Minus, 
  LogOut,
  MapPin,
  Compass,
  CloudRain,
  Palmtree,
  Mountain,
  Heart,
  Tent,
  Backpack,
  Search
} from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    removeFromCart, 
    cartCount, 
    cartTotal,
    clearCart
  } = useCart();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Shop", href: "/shop" },
    { name: "Travel", href: "/travel" }, // Travel added after Shop!
    { name: "Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" }
  ];

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    setTimeout(() => {
      clearCart();
      setCheckoutSuccess(false);
      setIsCartOpen(false);
    }, 2500);
  };



  return (
    <>
      <header className="w-full z-40 bg-white dark:bg-brand-dark/95 border-b border-zinc-100 dark:border-zinc-800/60 sticky top-0 transition-all duration-200">
        {/* Top bar */}
        <div className="w-full bg-zinc-950 text-zinc-300 py-2 px-4 sm:px-6 md:px-8 flex flex-col sm:flex-row justify-between items-center text-xs gap-2">
          <div className="flex items-center gap-4">
            <a href="tel:+914035688076" className="flex items-center gap-1.5 hover:text-brand-orange transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span>+91 40 3568 8076</span>
            </a>
            <a href="mailto:hello@thereformdesign.com" className="flex items-center gap-1.5 hover:text-brand-orange transition-colors">
              <Mail className="w-3.5 h-3.5" />
              <span>hello@thereformdesign.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-brand-orange" />
              <span>INR (₹) | Madhapur, Hyd</span>
            </span>
          </div>
        </div>

        {/* Main Header bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center gap-4 lg:gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center group shrink-0 hover:opacity-90 transition-opacity">
            <Image
              src="/images/logo.png"
              alt="Go Banjara"
              width={200}
              height={50}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          {pathname && (pathname === "/travel" || pathname.startsWith("/travel/")) ? (
            <nav className="hidden xl:flex items-center gap-3.5 xl:gap-5 shrink-0 mr-auto ml-8">
              {/* Monsoon – teal/cyan */}
              <a href="/travel/monsoon-specials" className="group flex flex-col items-center gap-1.5 text-center">
                <CloudRain className="w-5 h-5 text-cyan-500 group-hover:text-cyan-400 transition-all duration-300 group-hover:scale-125 group-hover:drop-shadow-[0_0_6px_rgba(6,182,212,0.8)] animate-[pulse_3s_ease-in-out_infinite]" />
                <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-wider text-zinc-800 dark:text-zinc-100">MONSOON TRIPS</span>
              </a>
              {/* Kerala – emerald/green */}
              <a href="/travel/kerala-trips" className="group flex flex-col items-center gap-1.5 text-center">
                <Palmtree className="w-5 h-5 text-emerald-500 group-hover:text-emerald-400 transition-all duration-300 group-hover:scale-125 group-hover:drop-shadow-[0_0_6px_rgba(16,185,129,0.8)] animate-[pulse_3.4s_ease-in-out_infinite]" />
                <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-wider text-zinc-800 dark:text-zinc-100">KERALA TRIPS</span>
              </a>
              {/* Kashmir – blue/indigo */}
              <a href="/travel/kashmir-trips" className="group flex flex-col items-center gap-1.5 text-center">
                <Mountain className="w-5 h-5 text-indigo-500 group-hover:text-indigo-400 transition-all duration-300 group-hover:scale-125 group-hover:drop-shadow-[0_0_6px_rgba(99,102,241,0.8)] animate-[pulse_2.8s_ease-in-out_infinite]" />
                <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-wider text-zinc-800 dark:text-zinc-100">KASHMIR TRIPS</span>
              </a>
              {/* Couple – rose/pink */}
              <a href="/travel/couple-specials" className="group flex flex-col items-center gap-1.5 text-center">
                <Heart className="w-5 h-5 text-rose-500 group-hover:text-rose-400 transition-all duration-300 group-hover:scale-125 group-hover:drop-shadow-[0_0_6px_rgba(244,63,94,0.8)] animate-[pulse_2.2s_ease-in-out_infinite] fill-rose-200" />
                <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-wider text-zinc-800 dark:text-zinc-100">COUPLE SPL TRIPS</span>
              </a>
              {/* Weekend – amber/orange */}
              <a href="/travel/weekend-group-trips" className="group flex flex-col items-center gap-1.5 text-center">
                <Tent className="w-5 h-5 text-amber-500 group-hover:text-amber-400 transition-all duration-300 group-hover:scale-125 group-hover:drop-shadow-[0_0_6px_rgba(245,158,11,0.8)] animate-[pulse_3.2s_ease-in-out_infinite]" />
                <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-wider text-zinc-800 dark:text-zinc-100">WEEKEND GROUP TRIPS</span>
              </a>
              {/* Backpacking – violet/purple */}
              <a href="/travel/backpacking-trips" className="group flex flex-col items-center gap-1.5 text-center">
                <Backpack className="w-5 h-5 text-violet-500 group-hover:text-violet-400 transition-all duration-300 group-hover:scale-125 group-hover:drop-shadow-[0_0_6px_rgba(139,92,246,0.8)] animate-[pulse_3.6s_ease-in-out_infinite]" />
                <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-wider text-zinc-800 dark:text-zinc-100">BACKPACKING TRIPS</span>
              </a>
              {/* Search – sky blue */}
              <a href="/travel" className="group flex flex-col items-center gap-1.5 text-center">
                <Search className="w-5 h-5 text-sky-500 group-hover:text-sky-400 transition-all duration-300 group-hover:scale-125 group-hover:drop-shadow-[0_0_6px_rgba(14,165,233,0.8)]" />
                <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-wider text-zinc-800 dark:text-zinc-100">SEARCH</span>
              </a>
              {/* Contact – brand orange */}
              <a href="/contact" className="group flex flex-col items-center gap-1.5 text-center">
                <Phone className="w-5 h-5 text-orange-500 group-hover:text-orange-400 transition-all duration-300 group-hover:scale-125 group-hover:drop-shadow-[0_0_6px_rgba(249,115,22,0.8)]" />
                <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-wider text-zinc-800 dark:text-zinc-100">CONTACT</span>
              </a>
            </nav>


          ) : (
            <nav className="hidden md:flex items-center gap-8 shrink-0 mr-auto ml-12">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-sm font-semibold tracking-wide transition-colors relative py-2 ${
                      isActive 
                        ? "text-brand-orange" 
                        : "text-zinc-650 hover:text-brand-orange dark:text-zinc-300 dark:hover:text-brand-orange"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-orange rounded-full animate-fade-in" />
                    )}
                  </Link>
                );
              })}
            </nav>
          )}

          {/* User Actions */}
          <div className={`hidden ${pathname && (pathname === "/travel" || pathname.startsWith("/travel/")) ? "xl:flex" : "md:flex"} items-center gap-5`}>
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 text-zinc-600 hover:text-brand-orange dark:text-zinc-300 dark:hover:text-brand-orange transition-colors rounded-full hover:bg-zinc-50 dark:hover:bg-zinc-800/40"
            >
              <ShoppingBag className="w-5.5 h-5.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-brand-orange text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white dark:border-brand-dark shadow-md animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Auth Actions */}
            {session ? (
              <div className="flex items-center gap-3.5 border-l border-zinc-200 dark:border-zinc-800 pl-5">
                <div className="flex flex-col text-right">
                  <span className="text-xs font-semibold text-zinc-950 dark:text-zinc-50">{session.user?.name}</span>
                  <span className="text-[10px] text-brand-orange font-bold uppercase tracking-wider">{(session.user as any)?.role}</span>
                </div>
                <button
                  onClick={() => signOut({ redirect: false })}
                  className="p-2.5 text-zinc-400 hover:text-red-500 rounded-full hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="flex items-center gap-2 py-2 px-5 text-sm font-semibold border border-zinc-200 hover:border-brand-orange/40 rounded-xl hover:text-brand-orange dark:border-zinc-800 dark:hover:border-brand-orange/30 dark:text-zinc-200 transition-all hover:bg-zinc-50 dark:hover:bg-zinc-800/20"
              >
                <User className="w-4.5 h-4.5" />
                <span>Login</span>
              </button>
            )}
          </div>

          {/* Mobile Actions Menu Trigger */}
          <div className={`flex ${pathname && (pathname === "/travel" || pathname.startsWith("/travel/")) ? "xl:hidden" : "md:hidden"} items-center gap-4`}>
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-zinc-600 hover:text-brand-orange dark:text-zinc-300 dark:hover:text-brand-orange"
            >
              <ShoppingBag className="w-5.5 h-5.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-orange text-white text-[9px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white dark:border-brand-dark shadow-md">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Hamburger Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-zinc-600 hover:text-brand-orange dark:text-zinc-300 dark:hover:text-brand-orange"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className={`${pathname && (pathname === "/travel" || pathname.startsWith("/travel/")) ? "xl:hidden" : "md:hidden"} border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-brand-dark px-4 py-6 space-y-4 shadow-xl`}>
            {pathname && (pathname === "/travel" || pathname.startsWith("/travel/")) ? (
              <nav className="flex flex-col gap-2 max-h-[70vh] overflow-y-auto pr-2">
                <a 
                  href="/travel/monsoon-specials" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded-xl font-bold uppercase tracking-wider text-xs text-zinc-700 dark:text-zinc-350 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 flex items-center gap-2"
                >
                  <CloudRain className="w-4 h-4 text-brand-orange" />
                  <span>MONSOON TRIPS</span>
                </a>
                <a 
                  href="/travel/kerala-trips" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded-xl font-bold uppercase tracking-wider text-xs text-zinc-700 dark:text-zinc-350 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 flex items-center gap-2 border-t border-zinc-150 dark:border-zinc-800/60 pt-2"
                >
                  <Palmtree className="w-4 h-4 text-brand-orange" />
                  <span>KERALA TRIPS</span>
                </a>
                <a 
                  href="/travel/kashmir-trips" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded-xl font-bold uppercase tracking-wider text-xs text-zinc-700 dark:text-zinc-350 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 flex items-center gap-2 border-t border-zinc-150 dark:border-zinc-800/60 pt-2"
                >
                  <Mountain className="w-4 h-4 text-brand-orange" />
                  <span>KASHMIR TRIPS</span>
                </a>
                <a 
                  href="/travel/couple-specials" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded-xl font-bold uppercase tracking-wider text-xs text-zinc-700 dark:text-zinc-350 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 flex items-center gap-2 border-t border-zinc-150 dark:border-zinc-800/60 pt-2"
                >
                  <Heart className="w-4 h-4 text-brand-orange" />
                  <span>COUPLE SPL TRIPS</span>
                </a>
                <a 
                  href="/travel/weekend-group-trips" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded-xl font-bold uppercase tracking-wider text-xs text-zinc-700 dark:text-zinc-350 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 flex items-center gap-2 border-t border-zinc-150 dark:border-zinc-800/60 pt-2"
                >
                  <Tent className="w-4 h-4 text-brand-orange" />
                  <span>WEEKEND GROUP TRIPS</span>
                </a>
                <a 
                  href="/travel/backpacking-trips" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-1.5 rounded-xl font-bold uppercase tracking-wider text-xs text-zinc-700 dark:text-zinc-350 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 flex items-center gap-2 border-t border-zinc-150 dark:border-zinc-800/60 pt-2"
                >
                  <Backpack className="w-4 h-4 text-brand-orange" />
                  <span>BACKPACKING TRIPS</span>
                </a>
                <a 
                  href="/travel" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl font-bold uppercase tracking-wider text-xs text-zinc-700 dark:text-zinc-350 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 flex items-center gap-2 border-t border-zinc-150 dark:border-zinc-800/60 pt-2"
                >
                  <Search className="w-4 h-4 text-brand-orange" />
                  <span>SEARCH</span>
                </a>
                <a 
                  href="/contact" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl font-bold uppercase tracking-wider text-xs text-zinc-700 dark:text-zinc-350 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-brand-orange" />
                  <span>CONTACT</span>
                </a>
              </nav>
            ) : (
              <nav className="flex flex-col gap-3">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`px-3 py-2.5 rounded-xl font-semibold tracking-wide text-sm transition-colors ${
                        isActive 
                          ? "bg-brand-orange/10 text-brand-orange" 
                          : "text-zinc-600 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800/40"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>
            )}

            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
              {session ? (
                <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/30">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-zinc-950 dark:text-zinc-50">{session.user?.name}</span>
                    <span className="text-[10px] text-zinc-500 dark:text-zinc-400">{session.user?.email}</span>
                  </div>
                  <button
                    onClick={() => {
                      signOut({ redirect: false });
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-1 text-sm font-semibold text-red-500 hover:text-red-600"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setIsAuthModalOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white bg-brand-orange hover:bg-brand-orange/95 rounded-xl shadow-lg shadow-brand-orange/20"
                >
                  <User className="w-4.5 h-4.5" />
                  <span>Login / Register</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div 
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" 
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white dark:bg-brand-dark shadow-2xl border-l border-zinc-100 dark:border-zinc-800/80 flex flex-col">
              {/* Header */}
              <div className="px-6 py-6 border-b border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-brand-orange" />
                  <h3 className="font-bold text-lg text-zinc-950 dark:text-zinc-50">Your Cart</h3>
                  <span className="bg-brand-orange/10 text-brand-orange text-xs font-bold px-2 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-800/40"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                {checkoutSuccess ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-brand-emerald flex items-center justify-center animate-bounce">
                      <ShoppingBag className="w-8 h-8 text-brand-emerald" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">Order Placed Successfully!</h4>
                      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                        Thank you for shopping with Gobanjara. Your order has been registered and is being processed.
                      </p>
                    </div>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-zinc-50 dark:bg-zinc-800/40 flex items-center justify-center text-zinc-400">
                      <ShoppingBag className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-850 dark:text-zinc-100">Your cart is empty</h4>
                      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                        Explore our gear catalog to pack your bags for the next Himalayan adventure.
                      </p>
                    </div>
                    <Link
                      href="/shop"
                      onClick={() => setIsCartOpen(false)}
                      className="py-2.5 px-6 text-sm font-semibold text-white bg-brand-orange hover:bg-brand-orange/95 rounded-xl shadow-lg shadow-brand-orange/15 transition-all"
                    >
                      Shop Gear
                    </Link>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="flex gap-4 p-3 rounded-xl border border-zinc-100 dark:border-zinc-800/60 bg-zinc-50/50 dark:bg-zinc-800/10">
                      {/* Product Visual Container */}
                      <div className="w-20 h-20 shrink-0 bg-gradient-to-br from-brand-orange/10 to-brand-amber/10 rounded-lg flex items-center justify-center text-brand-orange font-bold text-xs uppercase p-1 text-center border border-brand-orange/5">
                        {item.product.category}
                      </div>

                      {/* Detail Column */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h5 className="font-bold text-sm text-zinc-950 dark:text-zinc-50 truncate">
                            {item.product.name}
                          </h5>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-zinc-400 hover:text-red-500 transition-colors p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5 uppercase font-bold tracking-wider">
                          {item.product.category}
                        </p>
                        
                        <div className="flex justify-between items-center mt-3">
                          {/* Quantity Selector */}
                          <div className="flex items-center border border-zinc-200 dark:border-zinc-700/60 bg-white dark:bg-zinc-800 rounded-lg py-0.5 px-1.5 scale-90 -ml-1">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 text-zinc-500 hover:text-brand-orange"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-bold text-zinc-800 dark:text-zinc-200">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 text-zinc-500 hover:text-brand-orange"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          
                          <span className="font-extrabold text-sm text-zinc-950 dark:text-zinc-100">
                            ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && !checkoutSuccess && (
                <div className="border-t border-zinc-100 dark:border-zinc-800/80 px-6 py-6 space-y-4 bg-zinc-50/50 dark:bg-zinc-800/10">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-500 dark:text-zinc-400 font-medium">Subtotal</span>
                    <span className="font-black text-xl text-zinc-950 dark:text-zinc-50">
                      ₹{cartTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 dark:text-zinc-500 text-center">
                    Taxes and shipping calculated at checkout
                  </p>
                  <button
                    onClick={handleCheckout}
                    className="w-full py-4 text-sm font-semibold text-white bg-brand-orange hover:bg-brand-orange/95 rounded-xl shadow-lg shadow-brand-orange/20 text-center block transition-all"
                  >
                    Confirm Checkout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </>
  );
}
