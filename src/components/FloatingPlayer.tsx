import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  ChevronUp,
  ChevronDown } from
'lucide-react';
import { AudioVisualizer } from './AudioVisualizer';
export function FloatingPlayer() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  return (
    <motion.div
      initial={{
        y: 100,
        opacity: 0
      }}
      animate={{
        y: 0,
        opacity: 1
      }}
      transition={{
        delay: 2,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="fixed bottom-6 left-6 z-50 pointer-events-none w-[320px] md:w-[380px]">
      
      <div className="pointer-events-auto">
        <motion.div
          className="glass rounded-2xl overflow-hidden border-fw-white/20 shadow-2xl bg-fw-black/80 backdrop-blur-xl"
          animate={{
            height: isExpanded ? 'auto' : '80px'
          }}
          transition={{
            duration: 0.4,
            ease: 'easeInOut'
          }}>
          
          {/* Progress Bar */}
          <div className="h-1 w-full bg-fw-white/10 absolute top-0 left-0">
            <div className="h-full bg-fw-red w-1/3 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-fw-white rounded-full shadow-[0_0_10px_rgba(139,0,0,0.8)]" />
            </div>
          </div>

          <div className="flex items-center justify-between px-4 py-4 h-[80px]">
            {/* Track Info */}
            <div className="flex items-center gap-3 flex-1">
              <div
                className="w-12 h-12 rounded bg-fw-dark overflow-hidden relative group cursor-pointer flex-shrink-0"
                onClick={() => setIsExpanded(!isExpanded)}>
                
                <img
                  src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&auto=format&fit=crop"
                  alt="Now Playing"
                  className="w-full h-full object-cover" />
                
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  {isExpanded ?
                  <ChevronDown size={16} /> :

                  <ChevronUp size={16} />
                  }
                </div>
              </div>
              <div className="overflow-hidden">
                <h4 className="font-bold text-sm uppercase tracking-wide truncate">
                  Hustle & Pray
                </h4>
                <p className="text-xs text-fw-white/50 truncate">
                  4Mr Frank White
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3 flex-shrink-0 ml-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 rounded-full bg-fw-white text-fw-black flex items-center justify-center hover:scale-105 transition-transform">
                
                {isPlaying ?
                <Pause size={18} /> :

                <Play size={18} className="ml-1" />
                }
              </button>
              <button className="text-fw-white/50 hover:text-fw-white transition-colors">
                <SkipForward size={18} />
              </button>
            </div>
          </div>

          {/* Expanded State (Lyrics/Next Up) */}
          <AnimatePresence>
            {isExpanded &&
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
              className="px-5 py-5 border-t border-fw-white/10 flex flex-col gap-6">
              
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-widest text-fw-white/50 mb-3 flex justify-between items-center">
                    Up Next
                    {isPlaying &&
                  <AudioVisualizer active={true} className="h-3" />
                  }
                  </h5>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold truncate">Nairobi Nights</span>
                      <span className="text-fw-white/50 text-xs">4:12</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold truncate">Gold Chains</span>
                      <span className="text-fw-white/50 text-xs">2:58</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-fw-white/10 pt-5">
                  <h5 className="text-xs font-bold uppercase tracking-widest text-fw-white/50 mb-3">
                    Lyrics
                  </h5>
                  <div className="space-y-1 text-xs font-display uppercase tracking-wide text-fw-white/80 leading-relaxed">
                    <p className="text-fw-gold">
                      Yeah, straight from the city of sun
                    </p>
                    <p>Where the hustle is never done</p>
                    <p>We turning the pain into gold</p>
                    <p>This is the story we told...</p>
                  </div>
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>);

}