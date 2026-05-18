import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
interface CinematicEntryProps {
  onEnter: () => void;
}
export function CinematicEntry({ onEnter }: CinematicEntryProps) {
  const [isVisible, setIsVisible] = useState(true);
  const handleEnter = () => {
    setIsVisible(false);
    setTimeout(onEnter, 1000); // Wait for exit animation
  };
  return (
    <AnimatePresence>
      {isVisible &&
      <motion.div
        initial={{
          opacity: 1
        }}
        exit={{
          opacity: 0,
          y: '-100%'
        }}
        transition={{
          duration: 1,
          ease: [0.16, 1, 0.3, 1]
        }}
        className="fixed inset-0 z-[100] bg-fw-black flex flex-col items-center justify-center overflow-hidden">
        
          {/* Background effects */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1493225457124-a1a2a5f5f9af?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay grayscale" />
          <div className="absolute inset-0 bg-gradient-to-t from-fw-red/20 to-transparent opacity-50" />

          {/* Noise overlay */}
          <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")'
          }} />
        

          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
            initial={{
              opacity: 0,
              y: 50
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 1.5,
              delay: 0.5,
              ease: 'easeOut'
            }}
            className="mb-8">
            
              <h1 className="font-display text-7xl md:text-9xl tracking-tighter uppercase text-fw-white drop-shadow-[0_0_30px_rgba(139,0,0,0.8)]">
                FRANK WHITE
              </h1>
            </motion.div>

            <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            transition={{
              duration: 1,
              delay: 1.5
            }}
            className="mb-16">
            
              <span className="text-fw-gold font-bold tracking-[0.3em] text-sm md:text-base uppercase">
                Afro-Swing • Street Culture • Positive Energy
              </span>
            </motion.div>

            <motion.button
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 1,
              delay: 2.5
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 20px rgba(212,175,55,0.5)'
            }}
            whileTap={{
              scale: 0.95
            }}
            onClick={handleEnter}
            className="px-12 py-4 border-2 border-fw-gold text-fw-gold font-display text-2xl uppercase tracking-widest hover:bg-fw-gold hover:text-fw-black transition-all duration-300">
            
              Enter
            </motion.button>
          </div>
        </motion.div>
      }
    </AnimatePresence>);

}