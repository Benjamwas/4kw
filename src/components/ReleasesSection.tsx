import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
const RELEASES = [
{
  id: 1,
  title: 'Nairobi Nights Visualizer',
  videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  poster:
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop'
},
{
  id: 2,
  title: 'Studio Sessions Vol. 1',
  videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  poster:
  'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800&auto=format&fit=crop'
},
{
  id: 3,
  title: 'Live at KICC',
  videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  poster:
  'https://images.unsplash.com/photo-1540039155732-68473638epc?q=80&w=800&auto=format&fit=crop' // Fallback to a valid unsplash if needed, using a generic concert one
}];

export function ReleasesSection() {
  return (
    <section
      id="releases"
      className="py-32 bg-fw-black relative border-t border-fw-white/5">
      
      <div className="container mx-auto px-6">
        <motion.div
          initial={{
            opacity: 0,
            y: 50
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          className="mb-16 md:mb-24 text-center">
          
          <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter">
            <span className="text-fw-white">New</span>
            <span className="text-fw-red ml-4">Releases</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {RELEASES.map((release, i) =>
          <motion.div
            key={release.id}
            initial={{
              opacity: 0,
              y: 50
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: i * 0.2
            }}
            className="group relative aspect-[4/5] bg-fw-dark overflow-hidden glass border-fw-white/10 hover:border-fw-red/50 transition-colors duration-500 cursor-pointer">
            
              <video
              src={release.videoUrl}
              poster={release.poster}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700 group-hover:scale-105" />
            
              <div className="absolute inset-0 bg-gradient-to-t from-fw-black via-fw-black/20 to-transparent opacity-80" />

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <div className="w-16 h-16 rounded-full bg-fw-red/90 flex items-center justify-center text-fw-white backdrop-blur-sm">
                  <Play size={24} className="ml-1" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="font-display text-2xl uppercase text-fw-white drop-shadow-lg">
                  {release.title}
                </h3>
                <div className="w-0 h-1 bg-fw-red mt-4 group-hover:w-full transition-all duration-500" />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}