"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Product } from "@/lib/seed-data";
import { useCart } from "@/context/CartContext";
import { 
  ShoppingBag, 
  Search, 
  Star, 
  Check, 
  SlidersHorizontal,
  Compass
} from "lucide-react";

interface ShopCatalogProps {
  initialProducts: Product[];
}

export default function ShopCatalog({ initialProducts }: ShopCatalogProps) {
  const { addToCart } = useCart();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [addedIds, setAddedIds] = useState<string[]>([]);

  // Filter products
  const filteredProducts = initialProducts.filter((product) => {
    const matchesSearch = 
      product.name.toLowerCase().includes(search.toLowerCase()) || 
      product.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = 
      activeCategory === "ALL" || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    setAddedIds((prev) => [...prev, product.id]);
    setTimeout(() => {
      setAddedIds((prev) => prev.filter((id) => id !== product.id));
    }, 1500);
  };

  const categories = ["ALL", "APPAREL", "GEAR", "ACCESSORIES"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span className="text-xs font-bold text-brand-orange uppercase tracking-wider">Adventure Gear & Apparel</span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">
          Gobanjara <span className="text-brand-orange">Shop</span>
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Equip yourself for high-altitude trekking, camping, and explorations with our certified gear and mountain apparel.
        </p>
      </div>

      {/* Grid structure: filters and product listing */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Sidebar filters */}
        <div className="bg-white dark:bg-brand-dark/45 border border-zinc-100 dark:border-zinc-800/60 p-6 rounded-2xl shadow-sm space-y-6 lg:sticky lg:top-24">
          <div className="flex items-center gap-2 pb-4 border-b border-zinc-100 dark:border-zinc-800/60">
            <SlidersHorizontal className="w-4.5 h-4.5 text-brand-orange" />
            <h3 className="font-bold text-sm uppercase tracking-wider text-zinc-900 dark:text-zinc-50">Filter Products</h3>
          </div>

          {/* Search bar */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">Search Catalog</label>
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400" />
              <input
                type="text"
                placeholder="Search gear, jackets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full py-2.5 pl-10 pr-4 text-sm bg-zinc-50 border border-zinc-200 rounded-xl outline-none focus:border-brand-orange dark:bg-zinc-800/40 dark:border-zinc-700/50 dark:text-zinc-100"
              />
            </div>
          </div>

          {/* Category List Tabs */}
          <div className="space-y-2.5">
            <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">Category</label>
            <div className="flex flex-col gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-left text-xs font-semibold px-3 py-2.5 rounded-lg transition-colors capitalize ${
                    activeCategory === cat
                      ? "bg-brand-orange/10 text-brand-orange"
                      : "text-zinc-650 hover:bg-zinc-50 dark:text-zinc-355 dark:hover:bg-zinc-800/30"
                  }`}
                >
                  {cat === "ALL" ? "All Merchandise" : cat.toLowerCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Catalog Grid */}
        <div className="lg:col-span-3 space-y-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-brand-dark/20 border border-zinc-150 dark:border-zinc-800/40 rounded-3xl space-y-4 flex flex-col items-center">
              <Compass className="w-12 h-12 text-zinc-300 dark:text-zinc-700 animate-spin" />
              <div>
                <h4 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">No merchandise found</h4>
                <p className="text-sm text-zinc-500 mt-1">Try resetting your search filters.</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {filteredProducts.map((product) => {
                const isAdded = addedIds.includes(product.id);
                return (
                  <div 
                    key={product.id} 
                    className="group bg-white dark:bg-brand-dark/45 border border-zinc-100 dark:border-zinc-800/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-full"
                  >
                    <div>
                      {/* Visual placeholder box with category tag */}
                      <div className="relative h-48 w-full bg-gradient-to-br from-brand-orange/5 via-zinc-100/50 to-brand-amber/5 dark:from-brand-orange/5 dark:via-zinc-800/20 dark:to-brand-amber/5 flex items-center justify-center border-b border-zinc-100 dark:border-zinc-800/60">
                        <span className="absolute top-4 left-4 px-2 py-0.5 bg-zinc-950/70 border border-white/10 text-white text-[9px] font-bold uppercase rounded-md">
                          {product.category}
                        </span>
                        
                        {/* We use product image if present, otherwise render a generic graphic icon container */}
                        <div className="w-full h-full flex flex-col items-center justify-center p-4">
                          <ShoppingBag className="w-10 h-10 text-brand-orange/30 group-hover:scale-105 transition-transform duration-300" />
                          <span className="text-[10px] text-zinc-400 mt-2 font-semibold">Gobanjara Adventure Series</span>
                        </div>
                      </div>

                      {/* Content Box */}
                      <div className="p-5 space-y-2">
                        <div className="flex items-center gap-1 text-[11px] text-brand-orange font-bold">
                          <Star className="w-3 h-3 fill-brand-orange text-brand-orange" />
                          <span>{product.rating}</span>
                        </div>
                        <h3 className="font-bold text-sm text-zinc-950 dark:text-zinc-50 group-hover:text-brand-orange transition-colors truncate">
                          {product.name}
                        </h3>
                        <p className="text-xs leading-5 text-zinc-500 dark:text-zinc-450 line-clamp-2">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    {/* Footer / Add to Cart Actions */}
                    <div className="px-5 pb-5 pt-3 border-t border-zinc-100 dark:border-zinc-800/60 flex justify-between items-center bg-zinc-50/20 dark:bg-zinc-800/10">
                      <span className="text-base font-extrabold text-zinc-950 dark:text-zinc-100">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock <= 0}
                        className={`py-2 px-3.5 text-xs font-semibold rounded-lg flex items-center gap-1 transition-all ${
                          isAdded 
                            ? "bg-brand-emerald text-white" 
                            : product.stock <= 0 
                            ? "bg-zinc-100 text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500 cursor-not-allowed"
                            : "bg-brand-orange hover:bg-brand-orange/95 text-white hover:scale-102"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added</span>
                          </>
                        ) : product.stock <= 0 ? (
                          <span>Out of Stock</span>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add to Cart</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
