import React from 'react';
import { motion } from 'framer-motion';
import site from '../assets/images/site.jpg';
import { ChevronDown, PlayCircle, ShoppingBag, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';
export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-fw-black">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{
            scale: 1.1
          }}
          animate={{
            scale: 1
          }}
          transition={{
            duration: 10,
            ease: 'easeOut'
          }}
          src={site}
          alt="4Mr Frank White Cinematic Background"
          className="w-full h-full object-cover opacity-60" />
        
        <div className="absolute inset-0 bg-gradient-to-b from-fw-black/40 via-fw-red/30 to-fw-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center mt-20">
        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            delay: 0.2
          }}
          className="mb-4">
          
          <span className="text-fw-gold font-bold tracking-[0.3em] text-sm md:text-base uppercase">
            Afro-Swing • Street Culture • Positive Energy
          </span>
        </motion.div>

        <motion.h1
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: 1.2,
            delay: 0.4,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="font-display text-6xl md:text-8xl lg:text-[10rem] leading-none tracking-tighter uppercase mb-12">
          
          <span className="block text-stroke-white opacity-30 -mb-4 md:-mb-8">
            4MR
          </span>
          <span className="block text-fw-white drop-shadow-[0_0_40px_rgba(139,0,0,0.6)]">
            FRANK WHITE
          </span>
        </motion.h1>

        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            delay: 0.8
          }}
          className="flex flex-col sm:flex-row items-center gap-6 mt-8">
          
          <Link
            to="/listen"
            className="group relative px-10 py-4 bg-fw-red text-fw-white font-bold uppercase tracking-widest overflow-hidden flex items-center gap-3 w-full sm:w-auto justify-center">
            
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <PlayCircle size={20} className="relative z-10" />
            <span className="relative z-10">Listen Now</span>
          </Link>

          <Link
            to="/shop"
            className="group px-10 py-4 border border-fw-gold text-fw-gold hover:bg-fw-gold hover:text-fw-black transition-all duration-300 font-bold uppercase tracking-widest flex items-center gap-3 w-full sm:w-auto justify-center">
            
            <ShoppingBag size={20} />
            <span>Shop Merch</span>
          </Link>

          <Link
            to="/tickets"
            className="group px-10 py-4 border border-fw-white/30 text-fw-white hover:border-fw-white transition-all duration-300 font-bold uppercase tracking-widest flex items-center gap-3 w-full sm:w-auto justify-center glass">
            
            <Ticket size={20} />
            <span>Buy Tickets</span>
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 1.5,
          duration: 1
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        
        <span className="text-xs font-bold uppercase tracking-widest text-fw-white/50">
          Scroll to Explore
        </span>
        <motion.div
          animate={{
            y: [0, 10, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}>
          
          <ChevronDown className="text-fw-red" size={24} />
        </motion.div>
      </motion.div>
    </section>);

}