import React from 'react';
import { motion } from 'framer-motion';
import { SiteHeader } from '../components/SiteHeader';
import { SupportSection } from '../components/SupportSection';
import { CommunitySection } from '../components/CommunitySection';
import { QRSection } from '../components/QRSection';
import { Footer } from '../components/Footer';
export function SupportPage() {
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
        <SupportSection />
        <QRSection />
        <CommunitySection />
      </main>

      <Footer />
    </motion.div>);

}