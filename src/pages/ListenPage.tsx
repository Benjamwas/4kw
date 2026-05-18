import React from 'react';
import { motion } from 'framer-motion';
import { SiteHeader } from '../components/SiteHeader';
import { MusicSection } from '../components/MusicSection';
import { ReleasesSection } from '../components/ReleasesSection';
import { Footer } from '../components/Footer';
import { FloatingPlayer } from '../components/FloatingPlayer';
import music from '../assets/images/music.jpg';
export function ListenPage() {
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
        <div className="py-20 bg-fw-dark border-b border-fw-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{backgroundImage: `url(${music})`}} />
          <div className="absolute inset-0 bg-gradient-to-t from-fw-dark via-fw-dark/60 to-transparent" />
          <div className="container mx-auto px-6 relative z-10 text-center">
            <h1 className="font-display text-6xl md:text-8xl uppercase tracking-tighter text-fw-white drop-shadow-[0_0_30px_rgba(139,0,0,0.5)]">
              The Sound
            </h1>
            <p className="text-fw-gold font-bold tracking-widest uppercase mt-4">
              Stream • Watch • Experience
            </p>
          </div>
        </div>

        <MusicSection isPreview={false} />
        <ReleasesSection />
      </main>

      <Footer />
      <FloatingPlayer />
    </motion.div>);

}