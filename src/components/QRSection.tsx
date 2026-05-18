import React from 'react';
import { motion } from 'framer-motion';
import { Scan, Unlock, Music } from 'lucide-react';
export function QRSection() {
  return (
    <section className="py-32 bg-fw-darker relative border-t border-fw-white/5 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{
              opacity: 0,
              x: -50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="flex flex-col gap-8">
            
            <div>
              <span className="text-fw-gold font-bold tracking-widest uppercase text-sm mb-4 block">
                The Future of Merch
              </span>
              <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter leading-none">
                Wear The <br />
                <span className="text-stroke-gold opacity-50">Music</span>
              </h2>
            </div>

            <p className="text-fw-white/70 text-lg max-w-md">
              Every piece of official 4Mr Frank White merchandise comes embedded
              with an NFC chip and unique QR code. Scan your gear to unlock the
              vault.
            </p>

            <div className="space-y-6 mt-4">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full border border-fw-white/20 flex items-center justify-center text-fw-white/50">
                  <Scan size={20} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider">
                    1. Scan The Tag
                  </h4>
                  <p className="text-sm text-fw-white/50">
                    Tap your phone to the sleeve or scan the inner label.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full border border-fw-white/20 flex items-center justify-center text-fw-white/50">
                  <Unlock size={20} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider">
                    2. Authenticate
                  </h4>
                  <p className="text-sm text-fw-white/50">
                    Verify your limited edition piece on the blockchain.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full border border-fw-gold bg-fw-gold/10 flex items-center justify-center text-fw-gold glow-gold">
                  <Music size={20} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-fw-gold">
                    3. Unlock Exclusives
                  </h4>
                  <p className="text-sm text-fw-white/50">
                    Get unreleased tracks, stems, and VIP event access.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            className="relative flex justify-center items-center">
            
            <div className="absolute inset-0 bg-fw-gold/20 blur-[100px] rounded-full" />

            <div className="relative w-80 h-[500px] glass border-fw-gold/30 rounded-3xl p-6 flex flex-col items-center justify-center overflow-hidden">
              {/* Animated scanning line */}
              <motion.div
                animate={{
                  y: [-200, 200, -200]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear'
                }}
                className="absolute left-0 right-0 h-1 bg-fw-gold shadow-[0_0_20px_rgba(212,175,55,1)] z-20" />
              

              <div className="w-48 h-48 border-2 border-fw-gold/50 rounded-xl flex items-center justify-center relative z-10 bg-fw-black/50 backdrop-blur-sm">
                <div className="w-40 h-40 border border-dashed border-fw-gold/30 rounded-lg flex items-center justify-center">
                  <Scan size={64} className="text-fw-gold opacity-50" />
                </div>
              </div>

              <div className="mt-12 text-center relative z-10">
                <span className="inline-block px-4 py-1 bg-fw-gold text-fw-black text-xs font-bold uppercase tracking-widest rounded-full mb-4">
                  NFC Ready
                </span>
                <h3 className="font-display text-2xl uppercase">
                  Scan to Unlock
                </h3>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}