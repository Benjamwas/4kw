import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
const EVENTS = [
{
  id: 1,
  date: 'OCT 24',
  city: 'Nairobi',
  venue: 'KICC Grounds',
  status: 'Selling Fast'
},
{
  id: 2,
  date: 'NOV 12',
  city: 'Lagos',
  venue: 'Eko Convention Center',
  status: 'Available'
},
{
  id: 3,
  date: 'DEC 05',
  city: 'London',
  venue: 'O2 Academy Brixton',
  status: 'Sold Out'
}];

export function EventsSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 14,
    hours: 8,
    minutes: 45,
    seconds: 0
  });
  // Mock countdown effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0)
        return {
          ...prev,
          seconds: prev.seconds - 1
        };
        if (prev.minutes > 0)
        return {
          ...prev,
          minutes: prev.minutes - 1,
          seconds: 59
        };
        if (prev.hours > 0)
        return {
          ...prev,
          hours: prev.hours - 1,
          minutes: 59,
          seconds: 59
        };
        if (prev.days > 0)
        return {
          ...prev,
          days: prev.days - 1,
          hours: 23,
          minutes: 59,
          seconds: 59
        };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <section
      id="events"
      className="py-32 bg-fw-black relative border-t border-fw-white/5">
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Next Big Event */}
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
            className="lg:col-span-5 flex flex-col justify-center">
            
            <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter mb-8">
              <span className="text-fw-white">Live</span>
              <br />
              <span className="text-fw-red">Experience</span>
            </h2>

            <div className="p-8 border border-fw-red/30 bg-fw-red/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-fw-red/10 blur-3xl rounded-full" />
              <div className="relative z-10">
                <div className="inline-block px-3 py-1 bg-fw-red text-fw-white text-xs font-bold uppercase tracking-wider mb-6">
                  Next Show
                </div>
                <h3 className="font-display text-4xl uppercase mb-2">
                  Nairobi Takeover
                </h3>
                <p className="text-fw-white/60 flex items-center gap-2 mb-8">
                  <MapPin size={16} /> KICC Grounds, Kenya
                </p>

                {/* Countdown */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                  {Object.entries(timeLeft).map(([unit, value]) =>
                  <div
                    key={unit}
                    className="flex flex-col items-center justify-center p-3 glass border-fw-red/20">
                    
                      <span className="font-display text-2xl text-fw-white">
                        {value.toString().padStart(2, '0')}
                      </span>
                      <span className="text-[10px] uppercase tracking-widest text-fw-white/50">
                        {unit}
                      </span>
                    </div>
                  )}
                </div>

                <button className="w-full py-4 bg-fw-red text-fw-white font-bold uppercase tracking-widest hover:bg-fw-white hover:text-fw-black transition-colors">
                  Get Tickets Now
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right: Tour Dates */}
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
            className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="flex items-center justify-between mb-8 border-b border-fw-white/10 pb-4">
              <h3 className="font-display text-2xl uppercase">
                Upcoming Dates
              </h3>
              <a
                href="#"
                className="text-sm font-bold text-fw-gold uppercase tracking-wider hover:text-fw-white transition-colors">
                
                Full Tour
              </a>
            </div>

            <div className="flex flex-col gap-4">
              {EVENTS.map((event, i) =>
              <div
                key={event.id}
                className="group flex flex-col sm:flex-row sm:items-center justify-between p-6 glass hover:border-fw-white/30 transition-all duration-300 gap-6">
                
                  <div className="flex items-center gap-8">
                    <div className="text-center min-w-[80px]">
                      <span className="block text-sm text-fw-red font-bold uppercase tracking-wider">
                        {event.date.split(' ')[0]}
                      </span>
                      <span className="block font-display text-3xl">
                        {event.date.split(' ')[1]}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-display text-xl uppercase group-hover:text-fw-gold transition-colors">
                        {event.city}
                      </h4>
                      <p className="text-sm text-fw-white/60 flex items-center gap-2 mt-1">
                        <MapPin size={14} /> {event.venue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 sm:flex-col sm:items-end md:flex-row md:items-center">
                    <span
                    className={`text-xs font-bold uppercase tracking-wider px-3 py-1 border ${event.status === 'Sold Out' ? 'border-fw-white/20 text-fw-white/50' : event.status === 'Selling Fast' ? 'border-fw-red/50 text-fw-red' : 'border-fw-gold/50 text-fw-gold'}`}>
                    
                      {event.status}
                    </span>
                    <button
                    disabled={event.status === 'Sold Out'}
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${event.status === 'Sold Out' ? 'bg-fw-white/5 text-fw-white/20 cursor-not-allowed' : 'bg-fw-white text-fw-black hover:bg-fw-red hover:text-fw-white'}`}>
                    
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 p-6 border border-dashed border-fw-white/20 text-center">
              <p className="text-fw-white/60 mb-4">
                Want to book 4Mr Frank White for a private event?
              </p>
              <button className="px-8 py-3 border border-fw-white text-fw-white font-bold uppercase tracking-widest hover:bg-fw-white hover:text-fw-black transition-colors">
                Book Artist
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}