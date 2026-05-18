import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Youtube, Twitter, MessageCircle } from 'lucide-react';
const POSTS = [
{
  id: 1,
  type: 'ig',
  image:
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop',
  likes: '14.2K'
},
{
  id: 2,
  type: 'tw',
  text: '"The energy in Nairobi last night was unmatched. Afro-Swing is global now." - @4MrFrankWhite',
  likes: '5.8K'
},
{
  id: 3,
  type: 'yt',
  image:
  'https://images.unsplash.com/photo-1470229722913-7c090b332da8?q=80&w=800&auto=format&fit=crop',
  title: 'Hustle & Pray (Official Video)'
},
{
  id: 4,
  type: 'ig',
  image:
  'https://images.unsplash.com/photo-1520872024865-3ff2805d8bb3?q=80&w=800&auto=format&fit=crop',
  likes: '22.1K'
}];

export function CommunitySection() {
  return (
    <section className="py-32 bg-fw-black relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{
              opacity: 0,
              y: 30
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-6">
            
            Join The <span className="text-fw-red">Movement</span>
          </motion.h2>
        </div>

        {/* Social Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {POSTS.map((post, i) =>
          <motion.div
            key={post.id}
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
            transition={{
              delay: i * 0.1
            }}
            className="group relative aspect-square bg-fw-dark border border-fw-white/10 overflow-hidden cursor-pointer">
            
              {post.image ?
            <>
                  <img
                src={post.image}
                alt="Social Post"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
              
                  <div className="absolute inset-0 bg-gradient-to-t from-fw-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    {post.type === 'ig' &&
                <Instagram className="text-fw-white mb-2" />
                }
                    {post.type === 'yt' &&
                <Youtube className="text-fw-red mb-2" />
                }
                    <span className="font-bold">
                      {post.likes || post.title}
                    </span>
                  </div>
                </> :

            <div className="p-8 h-full flex flex-col justify-between bg-fw-red/5 hover:bg-fw-red/10 transition-colors">
                  <Twitter className="text-fw-white/50" />
                  <p className="font-display text-xl leading-snug">
                    {post.text}
                  </p>
                  <div className="flex items-center gap-2 text-fw-white/50 text-sm font-bold">
                    <MessageCircle size={16} /> {post.likes}
                  </div>
                </div>
            }
            </motion.div>
          )}
        </div>

        {/* Newsletter */}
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
          className="max-w-4xl mx-auto p-8 md:p-16 border border-fw-gold/30 bg-fw-gold/5 text-center relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-fw-gold/10 blur-3xl rounded-full pointer-events-none" />

          <h3 className="font-display text-3xl md:text-5xl uppercase mb-4 relative z-10">
            Stay Connected
          </h3>
          <p className="text-fw-white/70 mb-8 relative z-10 max-w-xl mx-auto">
            Drop your email to get first access to new drops, secret shows, and
            exclusive merch. No spam, just the culture.
          </p>

          <form
            className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto relative z-10"
            onSubmit={(e) => e.preventDefault()}>
            
            <input
              type="email"
              placeholder="ENTER YOUR EMAIL"
              className="flex-grow bg-fw-black border border-fw-white/20 px-6 py-4 text-fw-white focus:outline-none focus:border-fw-gold transition-colors font-bold tracking-wider uppercase placeholder:text-fw-white/30"
              required />
            
            <button
              type="submit"
              className="px-10 py-4 bg-fw-gold text-fw-black font-bold uppercase tracking-widest hover:bg-fw-white transition-colors whitespace-nowrap">
              
              Subscribe
            </button>
          </form>
        </motion.div>
      </div>
    </section>);

}