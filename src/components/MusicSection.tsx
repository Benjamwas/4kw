import React, { useState, createElement } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  Lock,
  Music2,
  Headphones,
  ArrowRight,
  Download,
  Bell } from
'lucide-react';
import { AudioVisualizer } from './AudioVisualizer';
import { Link } from 'react-router-dom';
import music from '../assets/images/music.jpg';
import mziki from '../assets/images/mziki.jpg';
const TRACKS = [
{
  id: 1,
  title: 'Hustle & Pray',
  duration: '3:45',
  plays: '1.2M',
  active: true
},
{
  id: 2,
  title: 'Nairobi Nights',
  duration: '4:12',
  plays: '890K',
  active: false
},
{
  id: 3,
  title: 'Gold Chains',
  duration: '2:58',
  plays: '2.1M',
  active: false
},
{
  id: 4,
  title: 'Street Code',
  duration: '3:30',
  plays: '500K',
  active: false
}];

export function MusicSection({ isPreview = false }: {isPreview?: boolean;}) {
  const [activeTrack, setActiveTrack] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [notification, setNotification] = useState<string | null>(null);
  const handleDownload = (e: React.MouseEvent, title: string) => {
    e.stopPropagation();
    // Create a mock blob and trigger download
    const blob = new Blob(['Mock audio content for ' + title], {
      type: 'audio/mpeg'
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/\s+/g, '_')}.mp3`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
    setNotification(`Downloaded: ${title}`);
    setTimeout(() => setNotification(null), 3000);
  };
  const handleReminder = (e: React.MouseEvent) => {
    e.stopPropagation();
    setNotification('Reminder set for the next drop!');
    setTimeout(() => setNotification(null), 3000);
  };
  return (
    <section id="music" className="py-32 bg-fw-dark relative overflow-hidden">
      {/* Notification Toast */}
      <AnimatePresence>
        {notification &&
        <motion.div
          initial={{
            opacity: 0,
            y: -50,
            x: '-50%'
          }}
          animate={{
            opacity: 1,
            y: 0,
            x: '-50%'
          }}
          exit={{
            opacity: 0,
            y: -50,
            x: '-50%'
          }}
          className="fixed top-24 left-1/2 z-[100] bg-fw-gold text-fw-black px-6 py-3 rounded-full font-bold uppercase tracking-wider text-sm shadow-[0_0_20px_rgba(212,175,55,0.5)] flex items-center gap-2">
          
            <Bell size={16} />
            {notification}
          </motion.div>
        }
      </AnimatePresence>

      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <img
          src={mziki}
          alt="Mziki"
          className="w-full h-full object-cover opacity-100" />
        
        <div className="absolute inset-0 bg-gradient-to-b from-fw-black/40 via-fw-black/50 to-fw-black" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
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
          className="mb-16 md:mb-24">
          
          <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter">
            <span className="text-stroke opacity-30 block -mb-2 md:-mb-4">
              Latest
            </span>
            <span className="text-fw-white">Releases</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          {/* Left: Featured Album */}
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
            className="lg:col-span-5 relative group glass p-6 rounded-2xl border-fw-white/10 hover:border-fw-red/30 transition-colors duration-500">
            
            <div className="absolute -inset-4 bg-fw-red/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <div className="relative aspect-square overflow-hidden border border-fw-white/10 glow-red rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2000&auto=format&fit=crop"
                alt="Album Cover"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="w-20 h-20 bg-fw-red rounded-full flex items-center justify-center text-fw-white hover:scale-110 transition-transform">
                  <Play size={32} className="ml-2" />
                </button>
              </div>
            </div>
            <div className="mt-8 flex justify-between items-end">
              <div>
                <h3 className="font-display text-3xl uppercase">
                  The Blueprint
                </h3>
                <p className="text-fw-white/60 font-medium mt-1">EP • 2026</p>
              </div>
              <div className="flex gap-4">
                {/* Mock Platform Icons */}
                <button className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-fw-red hover:border-fw-red transition-colors">
                  <Headphones size={18} />
                </button>
                <button className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-fw-red hover:border-fw-red transition-colors">
                  <Music2 size={18} />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right: Tracklist & Exclusives */}
          <motion.div
            initial={{
              opacity: 0,
              x: 50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            className="lg:col-span-7 flex flex-col gap-8">
            
            <div className="flex flex-col gap-4">
              {TRACKS.map((track, i) =>
              <div
                key={track.id}
                onClick={() => {
                  setActiveTrack(track.id);
                  setIsPlaying(true);
                }}
                className={`group flex items-center justify-between p-5 rounded-xl glass cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] ${activeTrack === track.id ? 'border-fw-red/50 bg-fw-white/10' : 'border-fw-white/5 hover:border-fw-white/20'}`}>
                
                  <div className="flex items-center gap-4 md:gap-6">
                    <span className="text-fw-white/30 font-display text-xl w-6 hidden sm:block">
                      {activeTrack === track.id && isPlaying ?
                    <AudioVisualizer active={true} className="h-4" /> :

                    `0${track.id}`
                    }
                    </span>
                    <h4
                    className={`font-bold text-sm md:text-lg uppercase tracking-wide transition-colors truncate max-w-[150px] sm:max-w-none ${activeTrack === track.id ? 'text-fw-red' : 'text-fw-white group-hover:text-fw-gold'}`}>
                    
                      {track.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-4 md:gap-8 text-sm font-medium text-fw-white/50">
                    <span className="hidden lg:block">{track.plays}</span>
                    <span className="hidden sm:block">{track.duration}</span>
                    <div className="flex items-center gap-2">
                      <button
                      onClick={(e) => handleDownload(e, track.title)}
                      className="w-8 h-8 rounded-full bg-fw-white/10 flex items-center justify-center hover:bg-fw-white hover:text-fw-black transition-colors"
                      title="Save to device">
                      
                        <Download size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Exclusive Supporter Track */}
            <div className="mt-8 p-6 rounded-xl glass border-fw-gold/30 bg-fw-gold/5 relative overflow-hidden group hover:border-fw-gold/60 transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-fw-gold/10 blur-2xl rounded-full group-hover:bg-fw-gold/20 transition-colors" />
              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-fw-gold/20 rounded-full flex items-center justify-center text-fw-gold">
                    <Lock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-fw-gold uppercase tracking-wide">
                      Unreleased Vault
                    </h4>
                    <p className="text-sm text-fw-white/60 mt-1">
                      Exclusive for Inner Circle Supporters
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                  <button
                    onClick={handleReminder}
                    className="px-4 py-2 border border-fw-gold text-fw-gold font-bold uppercase text-xs tracking-wider hover:bg-fw-gold hover:text-fw-black transition-colors flex items-center gap-2">
                    
                    <Bell size={14} /> Remind Me
                  </button>
                  <Link
                    to="/support"
                    className="px-6 py-2 bg-fw-gold text-fw-black font-bold uppercase text-sm tracking-wider hover:bg-fw-white transition-colors whitespace-nowrap flex-grow text-center">
                    
                    Unlock Now
                  </Link>
                </div>
              </div>
            </div>

            {isPreview &&
            <motion.div
              initial={{
                opacity: 0
              }}
              whileInView={{
                opacity: 1
              }}
              viewport={{
                once: true
              }}
              className="mt-12 flex justify-end">
              
                <Link
                to="/listen"
                className="flex items-center gap-2 text-fw-red font-bold uppercase tracking-widest hover:text-fw-white transition-colors group">
                
                  See All Music
                  <ArrowRight
                  size={20}
                  className="group-hover:translate-x-2 transition-transform" />
                
                </Link>
              </motion.div>
            }
          </motion.div>
        </div>
      </div>
    </section>);

}