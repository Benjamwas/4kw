import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SiteHeader } from '../components/SiteHeader';
import { MerchSection } from '../components/MerchSection';
import { Footer } from '../components/Footer';
import { Search, Filter, ChevronDown } from 'lucide-react';
export function ShopPage() {
  const categories = [
  'All',
  'T-Shirts',
  'Hoodies',
  'Headwear',
  'Vinyl & Music',
  'Accessories'];

  const [activeCategory, setActiveCategory] = useState('All');
  return (
    <motion.div
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      exit={{
        opacity: 0
      }}
      className="min-h-screen bg-fw-black text-fw-white font-sans selection:bg-fw-red selection:text-fw-white pt-24">
      
      <SiteHeader />

      <main>
        {/* Page Header */}
        <div className="py-20 bg-fw-darker border-b border-fw-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 grayscale" />
          <div className="absolute inset-0 bg-gradient-to-t from-fw-darker to-transparent" />
          <div className="container mx-auto px-6 relative z-10 text-center">
            <h1 className="font-display text-6xl md:text-8xl uppercase tracking-tighter text-fw-white drop-shadow-[0_0_30px_rgba(212,175,55,0.3)]">
              The Store
            </h1>
            <p className="text-fw-white/60 font-bold tracking-widest uppercase mt-4">
              Official 4Mr Frank White Merchandise
            </p>
          </div>
        </div>

        {/* Shop Toolbar */}
        <div className="border-b border-fw-white/10 bg-fw-black sticky top-[80px] z-40">
          <div className="container mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Categories */}
            <div className="flex items-center gap-6 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
              {categories.map((cat) =>
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap text-sm font-bold uppercase tracking-wider transition-colors ${activeCategory === cat ? 'text-fw-gold border-b-2 border-fw-gold pb-1' : 'text-fw-white/50 hover:text-fw-white'}`}>
                
                  {cat}
                </button>
              )}
            </div>

            {/* Filters & Search */}
            <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-fw-white/50" />
                
                <input
                  type="text"
                  placeholder="Search products..."
                  className="bg-fw-white/5 border border-fw-white/10 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-fw-gold w-full md:w-48 transition-colors" />
                
              </div>
              <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-fw-white/70 hover:text-fw-white transition-colors">
                <Filter size={16} />
                Sort
                <ChevronDown size={14} />
              </button>
            </div>
          </div>
        </div>

        <MerchSection isPreview={false} />

        {/* Pagination placeholder */}
        <div className="py-12 flex justify-center gap-2 bg-fw-darker">
          <button className="w-10 h-10 flex items-center justify-center border border-fw-gold text-fw-black bg-fw-gold font-bold">
            1
          </button>
          <button className="w-10 h-10 flex items-center justify-center border border-fw-white/20 text-fw-white hover:border-fw-white transition-colors">
            2
          </button>
          <button className="w-10 h-10 flex items-center justify-center border border-fw-white/20 text-fw-white hover:border-fw-white transition-colors">
            3
          </button>
        </div>
      </main>

      <Footer />
    </motion.div>);

}