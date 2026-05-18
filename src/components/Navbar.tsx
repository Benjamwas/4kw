import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Play, Pause } from 'lucide-react';
import { AudioVisualizer } from './AudioVisualizer';
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
  {
    name: 'Merch',
    href: '#merch'
  },
  {
    name: 'Events',
    href: '#events'
  },
  {
    name: 'Support',
    href: '#support'
  },
  {
    name: 'Admin',
    href: '/admin'
  }];

  return (
    <>
      <motion.nav
        initial={{
          y: -100
        }}
        animate={{
          y: 0
        }}
        transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1]
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-4 shadow-[0_8px_32px_rgba(0,0,0,0.3)]' : 'bg-gradient-to-b from-fw-black via-fw-black/95 to-transparent py-6'}`}>
        
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="font-display text-3xl tracking-tighter uppercase flex items-center gap-2 group">
            
            <span className="text-fw-white group-hover:text-fw-red transition-colors duration-300 text-xl">
              4MR
            </span>
            <span className="text-fw-gold text-xl font-light tracking-[0.2em]">FRANK WHITE</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-12 ml-auto">
            {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-light text-fw-white/70 hover:text-fw-gold transition-colors uppercase tracking-[0.15em] relative group">
              
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gradient-to-r from-fw-gold to-fw-red transition-all duration-300 group-hover:w-full" />
              </a>
            )}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-6 ml-8">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-3 hover:text-fw-gold transition-colors">
              
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              <AudioVisualizer active={isPlaying} className="h-4" />
            </button>
            <a
              href="#merch"
              className="px-6 py-2 border border-fw-gold/60 text-fw-gold hover:bg-fw-gold hover:text-fw-black transition-all text-xs font-light uppercase tracking-[0.1em] rounded-sm hover:border-fw-gold">
              
              Shop Merch
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-fw-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0,
            y: -20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -20
          }}
          className="fixed inset-0 z-40 bg-fw-black/95 backdrop-blur-xl pt-24 px-6 flex flex-col">
          
            <div className="flex flex-col gap-8 mt-12">
              {navLinks.map((link, i) =>
            <motion.a
              key={link.name}
              href={link.href}
              initial={{
                opacity: 0,
                x: -20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                delay: i * 0.1
              }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-display text-3xl uppercase tracking-wider hover:text-fw-gold transition-colors font-light">
              
                  {link.name}
                </motion.a>
            )}
            </div>
            <div className="mt-auto mb-12 flex items-center justify-between">
              <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-3 text-fw-red">
              
                {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                <AudioVisualizer active={isPlaying} className="h-6" />
              </button>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </>);

}