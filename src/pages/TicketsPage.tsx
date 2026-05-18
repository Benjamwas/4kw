import React, { useEffect, useState, useRef, createElement } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiteHeader } from '../components/SiteHeader';
import { Footer } from '../components/Footer';
import {
  MapPin,
  Calendar,
  Clock,
  ChevronLeft,
  ChevronRight,
  Users,
  Ticket,
  Smartphone,
  CheckCircle2,
  Loader2,
  X,
  Sparkles,
  Flame } from
'lucide-react';
type TicketTier = {
  name: string;
  price: number;
  perks: string[];
  total: number;
  sold: number;
  accent: 'red' | 'gold' | 'white';
};
type Event = {
  id: number;
  date: string;
  fullDate: string;
  city: string;
  country: string;
  venue: string;
  image: string;
  vibe: string;
  tiers: TicketTier[];
};
const EVENTS: Event[] = [
{
  id: 1,
  date: 'OCT 24',
  fullDate: 'Friday, October 24 · 8:00 PM EAT',
  city: 'Nairobi',
  country: 'Kenya',
  venue: 'KICC Grounds',
  image:
  'https://images.unsplash.com/photo-1470229722913-7c090b332da8?q=80&w=2070&auto=format&fit=crop',
  vibe: 'Hometown Takeover',
  tiers: [
  {
    name: 'Early Bird',
    price: 1500,
    perks: ['General Standing', 'Free Wristband'],
    total: 500,
    sold: 500,
    accent: 'white'
  },
  {
    name: 'General',
    price: 2500,
    perks: ['Standing Pit Access', 'Free Wristband'],
    total: 2000,
    sold: 1740,
    accent: 'red'
  },
  {
    name: 'VIP',
    price: 6500,
    perks: [
    'Front Stage Access',
    'Free Drink',
    'Exclusive Tee',
    'After-Party Pass'],

    total: 300,
    sold: 142,
    accent: 'gold'
  }]

},
{
  id: 2,
  date: 'NOV 12',
  fullDate: 'Tuesday, November 12 · 9:00 PM WAT',
  city: 'Lagos',
  country: 'Nigeria',
  venue: 'Eko Convention Center',
  image:
  'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=2070&auto=format&fit=crop',
  vibe: 'Afro-Swing Wave',
  tiers: [
  {
    name: 'General',
    price: 3000,
    perks: ['Standing Pit Access'],
    total: 1500,
    sold: 420,
    accent: 'red'
  },
  {
    name: 'VIP',
    price: 8000,
    perks: ['Reserved Seating', 'Meet & Greet'],
    total: 200,
    sold: 65,
    accent: 'gold'
  },
  {
    name: 'Inner Circle',
    price: 18000,
    perks: ['Backstage Access', 'Signed Vinyl', 'After-Party', 'Photo Op'],
    total: 50,
    sold: 12,
    accent: 'gold'
  }]

},
{
  id: 3,
  date: 'DEC 05',
  fullDate: 'Friday, December 5 · 7:30 PM GMT',
  city: 'London',
  country: 'United Kingdom',
  venue: 'O2 Academy Brixton',
  image:
  'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=2070&auto=format&fit=crop',
  vibe: 'European Debut',
  tiers: [
  {
    name: 'General',
    price: 4500,
    perks: ['Standing Access'],
    total: 1200,
    sold: 1200,
    accent: 'white'
  },
  {
    name: 'VIP Balcony',
    price: 12000,
    perks: ['Balcony Seating', 'Premium Bar'],
    total: 250,
    sold: 250,
    accent: 'gold'
  }]

},
{
  id: 4,
  date: 'JAN 18',
  fullDate: 'Saturday, January 18 · 8:00 PM EAT',
  city: 'Mombasa',
  country: 'Kenya',
  venue: 'Nyali Beach Arena',
  image:
  'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=2070&auto=format&fit=crop',
  vibe: 'Coast Festival',
  tiers: [
  {
    name: 'Early Bird',
    price: 1800,
    perks: ['General Standing'],
    total: 800,
    sold: 312,
    accent: 'white'
  },
  {
    name: 'General',
    price: 3000,
    perks: ['Standing Pit', 'Beach Bonfire Access'],
    total: 2500,
    sold: 480,
    accent: 'red'
  },
  {
    name: 'Beachfront VIP',
    price: 9500,
    perks: ['Private Cabana', 'Open Bar', 'Sunset Soundcheck Access'],
    total: 100,
    sold: 23,
    accent: 'gold'
  }]

}];

const accentClass = (a: string, type: 'border' | 'bg' | 'text' | 'glow') => {
  const map: Record<string, Record<string, string>> = {
    red: {
      border: 'border-fw-red/40',
      bg: 'bg-fw-red',
      text: 'text-fw-red',
      glow: 'shadow-[0_0_30px_-10px_rgba(139,0,0,0.6)]'
    },
    gold: {
      border: 'border-fw-gold/40',
      bg: 'bg-fw-gold',
      text: 'text-fw-gold',
      glow: 'shadow-[0_0_30px_-10px_rgba(212,175,55,0.6)]'
    },
    white: {
      border: 'border-fw-white/30',
      bg: 'bg-fw-white',
      text: 'text-fw-white',
      glow: 'shadow-[0_0_30px_-10px_rgba(255,255,255,0.3)]'
    }
  };
  return map[a][type];
};
export function TicketsPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [purchaseModal, setPurchaseModal] = useState<{
    event: Event;
    tier: TicketTier;
  } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  // Countdown for the first event
  const [timeLeft, setTimeLeft] = useState({
    days: 14,
    hours: 8,
    minutes: 45,
    seconds: 0
  });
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
  const goPrev = () =>
  setActiveIndex((i) => (i - 1 + EVENTS.length) % EVENTS.length);
  const goNext = () => setActiveIndex((i) => (i + 1) % EVENTS.length);
  const activeEvent = EVENTS[activeIndex];
  const isSoldOut = (tier: TicketTier) => tier.sold >= tier.total;
  const remaining = (tier: TicketTier) => tier.total - tier.sold;
  const percentSold = (tier: TicketTier) =>
  Math.round(tier.sold / tier.total * 100);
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
      className="min-h-screen bg-fw-black text-fw-white font-sans selection:bg-fw-red selection:text-fw-white pt-20 md:pt-24">
      
      <SiteHeader />

      <main>
        {/* Hero band */}
        <div className="relative overflow-hidden border-b border-fw-white/10">
          <div className="absolute inset-0">
            <img
              src={activeEvent.image}
              alt=""
              className="w-full h-full object-cover opacity-30 grayscale" />
            
            <div className="absolute inset-0 bg-gradient-to-b from-fw-black/60 via-fw-red/10 to-fw-black" />
          </div>
          <div className="container mx-auto px-4 md:px-6 py-14 md:py-24 relative z-10 text-center">
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-fw-red/40 bg-fw-red/10 mb-6">
              
              <Flame size={14} className="text-fw-red" />
              <span className="text-xs font-bold uppercase tracking-widest text-fw-red">
                Live Tour 2026
              </span>
            </motion.div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-8xl uppercase tracking-tighter leading-none">
              <span className="block text-stroke-white opacity-30">
                Live On
              </span>
              <span className="block text-fw-white drop-shadow-[0_0_30px_rgba(139,0,0,0.8)]">
                The Road
              </span>
            </h1>
            <p className="text-fw-gold font-bold tracking-widest uppercase mt-4 text-xs md:text-sm">
              Pick a city · Grab your tickets · Pay with M-Pesa
            </p>

            {/* Countdown */}
            <div className="flex justify-center gap-2 md:gap-4 mt-8 md:mt-12 max-w-md mx-auto">
              {Object.entries(timeLeft).map(([unit, value]) =>
              <div
                key={unit}
                className="flex-1 flex flex-col items-center justify-center p-2 md:p-3 glass border-fw-red/20 rounded-lg">
                
                  <span className="font-display text-xl sm:text-2xl md:text-3xl text-fw-white tabular-nums">
                    {String(value).padStart(2, '0')}
                  </span>
                  <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-fw-white/50 mt-1">
                    {unit}
                  </span>
                </div>
              )}
            </div>
            <p className="text-xs text-fw-white/50 uppercase tracking-widest mt-4">
              Until Nairobi Takeover
            </p>
          </div>
        </div>

        {/* Carousel */}
        <section className="py-12 md:py-20 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-end justify-between mb-8 md:mb-12 gap-4">
              <div>
                <h2 className="font-display text-3xl sm:text-5xl md:text-6xl uppercase tracking-tighter">
                  Upcoming <span className="text-fw-red">Shows</span>
                </h2>
                <p className="text-sm text-fw-white/50 mt-2">
                  Swipe through cities · Tap a tier to book
                </p>
              </div>
              <div className="hidden md:flex gap-2 flex-shrink-0">
                <button
                  onClick={goPrev}
                  className="w-12 h-12 rounded-full glass border-fw-white/20 flex items-center justify-center hover:border-fw-red hover:text-fw-red transition-colors"
                  aria-label="Previous event">
                  
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={goNext}
                  className="w-12 h-12 rounded-full glass border-fw-white/20 flex items-center justify-center hover:border-fw-red hover:text-fw-red transition-colors"
                  aria-label="Next event">
                  
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* Carousel tiles */}
            <div
              ref={scrollRef}
              className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide"
              style={{
                scrollbarWidth: 'none'
              }}>
              
              {EVENTS.map((ev, i) => {
                const totalSold = ev.tiers.reduce((s, t) => s + t.sold, 0);
                const totalCap = ev.tiers.reduce((s, t) => s + t.total, 0);
                const eventSoldOut = totalSold >= totalCap;
                const isActive = i === activeIndex;
                return (
                  <motion.button
                    key={ev.id}
                    onClick={() => setActiveIndex(i)}
                    whileHover={{
                      y: -4
                    }}
                    className={`relative flex-shrink-0 w-[78vw] sm:w-[340px] md:w-[380px] snap-start text-left rounded-2xl overflow-hidden border transition-all duration-300 ${isActive ? 'border-fw-gold shadow-[0_0_40px_-10px_rgba(212,175,55,0.6)]' : 'border-fw-white/10 hover:border-fw-white/30'}`}>
                    
                    <div className="relative aspect-[4/5] overflow-hidden">
                      <img
                        src={ev.image}
                        alt={ev.city}
                        className="w-full h-full object-cover" />
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-fw-black via-fw-black/40 to-fw-black/20" />

                      {/* Badges */}
                      <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                        <span className="px-3 py-1 bg-fw-black/70 backdrop-blur-md text-fw-gold text-[10px] font-bold uppercase tracking-widest rounded-full border border-fw-gold/30">
                          {ev.vibe}
                        </span>
                        {eventSoldOut &&
                        <span className="px-3 py-1 bg-fw-red text-fw-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                            Sold Out
                          </span>
                        }
                      </div>

                      {/* Bottom content */}
                      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                        <div className="flex items-end justify-between mb-3">
                          <div>
                            <p className="font-display text-3xl md:text-4xl uppercase leading-none tracking-tighter">
                              {ev.city}
                            </p>
                            <p className="text-fw-white/60 text-xs uppercase tracking-widest mt-1">
                              {ev.country}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-display text-fw-red text-xl md:text-2xl leading-none">
                              {ev.date.split(' ')[1]}
                            </p>
                            <p className="text-fw-white/60 text-[10px] uppercase tracking-widest">
                              {ev.date.split(' ')[0]}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-fw-white/70">
                          <MapPin size={12} />
                          <span className="truncate">{ev.venue}</span>
                        </div>
                      </div>
                    </div>
                  </motion.button>);

              })}
            </div>

            {/* Mobile nav arrows */}
            <div className="flex md:hidden gap-2 justify-center mt-4">
              <button
                onClick={goPrev}
                className="w-10 h-10 rounded-full glass border-fw-white/20 flex items-center justify-center"
                aria-label="Previous">
                
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={goNext}
                className="w-10 h-10 rounded-full glass border-fw-white/20 flex items-center justify-center"
                aria-label="Next">
                
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </section>

        {/* Active event detail + ticket tiers */}
        <section className="py-12 md:py-20 bg-fw-darker border-t border-fw-white/5">
          <div className="container mx-auto px-4 md:px-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEvent.id}
                initial={{
                  opacity: 0,
                  y: 20
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                exit={{
                  opacity: 0,
                  y: -20
                }}
                transition={{
                  duration: 0.4
                }}>
                
                {/* Event header */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
                  <div>
                    <p className="text-fw-gold text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Sparkles size={12} /> Now Booking
                    </p>
                    <h3 className="font-display text-4xl sm:text-5xl md:text-7xl uppercase tracking-tighter leading-none">
                      {activeEvent.city}
                    </h3>
                    <p className="text-fw-white/70 mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                      <span className="flex items-center gap-2">
                        <Calendar size={14} /> {activeEvent.fullDate}
                      </span>
                      <span className="flex items-center gap-2">
                        <MapPin size={14} /> {activeEvent.venue}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Ticket tiers */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {activeEvent.tiers.map((tier, idx) => {
                    const soldOut = isSoldOut(tier);
                    const left = remaining(tier);
                    const pct = percentSold(tier);
                    const isLowStock = !soldOut && left < tier.total * 0.15;
                    return (
                      <motion.div
                        key={tier.name}
                        initial={{
                          opacity: 0,
                          y: 30
                        }}
                        animate={{
                          opacity: 1,
                          y: 0
                        }}
                        transition={{
                          delay: idx * 0.1
                        }}
                        className={`relative rounded-2xl glass border-2 ${accentClass(tier.accent, 'border')} p-6 md:p-8 flex flex-col ${soldOut ? 'opacity-60' : accentClass(tier.accent, 'glow')}`}>
                        
                        {tier.accent === 'gold' && !soldOut &&
                        <span className="absolute -top-3 left-6 px-3 py-1 bg-fw-gold text-fw-black text-[10px] font-bold uppercase tracking-widest rounded-full">
                            Premium
                          </span>
                        }
                        {soldOut &&
                        <div className="absolute inset-0 rounded-2xl flex items-center justify-center bg-fw-black/40 backdrop-blur-[2px] z-10">
                            <span className="px-6 py-2 bg-fw-red text-fw-white text-sm font-bold uppercase tracking-widest rounded">
                              Sold Out
                            </span>
                          </div>
                        }

                        <div className="flex items-baseline justify-between mb-4">
                          <h4
                            className={`font-display text-2xl md:text-3xl uppercase ${accentClass(tier.accent, 'text')}`}>
                            
                            {tier.name}
                          </h4>
                          <Ticket
                            size={20}
                            className={accentClass(tier.accent, 'text')} />
                          
                        </div>

                        <div className="mb-6">
                          <span className="font-display text-4xl md:text-5xl">
                            KSh {tier.price.toLocaleString()}
                          </span>
                          <span className="text-fw-white/40 text-sm ml-2">
                            /ticket
                          </span>
                        </div>

                        <ul className="space-y-2 mb-6 flex-grow">
                          {tier.perks.map((perk) =>
                          <li
                            key={perk}
                            className="flex items-start gap-2 text-sm text-fw-white/80">
                            
                              <CheckCircle2
                              size={14}
                              className={`mt-0.5 flex-shrink-0 ${accentClass(tier.accent, 'text')}`} />
                            
                              <span>{perk}</span>
                            </li>
                          )}
                        </ul>

                        {/* Availability bar */}
                        <div className="mb-5">
                          <div className="flex justify-between text-[11px] uppercase tracking-widest mb-2">
                            <span className="flex items-center gap-1.5 text-fw-white/60">
                              <Users size={12} />
                              {soldOut ?
                              'Sold Out' :
                              `${left.toLocaleString()} left`}
                            </span>
                            <span
                              className={
                              isLowStock ?
                              'text-fw-red font-bold' :
                              'text-fw-white/40'
                              }>
                              
                              {pct}% sold
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-fw-white/10 overflow-hidden">
                            <motion.div
                              initial={{
                                width: 0
                              }}
                              animate={{
                                width: `${pct}%`
                              }}
                              transition={{
                                duration: 1,
                                delay: 0.3
                              }}
                              className={`h-full ${accentClass(tier.accent, 'bg')}`} />
                            
                          </div>
                          {isLowStock &&
                          <p className="text-[11px] text-fw-red font-bold uppercase tracking-widest mt-2 flex items-center gap-1.5">
                              <Flame size={11} /> Selling fast
                            </p>
                          }
                        </div>

                        <button
                          disabled={soldOut}
                          onClick={() =>
                          setPurchaseModal({
                            event: activeEvent,
                            tier
                          })
                          }
                          className={`relative w-full py-4 font-bold uppercase tracking-widest text-sm transition-all ${soldOut ? 'bg-fw-white/5 text-fw-white/30 cursor-not-allowed' : tier.accent === 'gold' ? 'bg-fw-gold text-fw-black hover:bg-fw-white' : tier.accent === 'red' ? 'bg-fw-red text-fw-white hover:bg-fw-white hover:text-fw-black' : 'border border-fw-white text-fw-white hover:bg-fw-white hover:text-fw-black'}`}>
                          
                          {soldOut ? 'Sold Out' : 'Buy with M-Pesa'}
                        </button>
                      </motion.div>);

                  })}
                </div>

                {/* Private booking CTA */}
                <div className="mt-12 md:mt-16 p-6 md:p-8 rounded-2xl border border-dashed border-fw-white/20 text-center">
                  <p className="text-fw-white/60 mb-4 text-sm md:text-base">
                    Want 4Mr Frank White to perform at your private event?
                  </p>
                  <button className="px-6 md:px-8 py-3 border border-fw-white text-fw-white font-bold uppercase tracking-widest text-sm hover:bg-fw-white hover:text-fw-black transition-colors">
                    Book the Artist
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>

      <Footer />

      {/* Purchase / Billing Modal */}
      <AnimatePresence>
        {purchaseModal &&
        <TicketPurchaseModal
          event={purchaseModal.event}
          tier={purchaseModal.tier}
          onClose={() => setPurchaseModal(null)} />

        }
      </AnimatePresence>
    </motion.div>);

}
/* -------------------- Purchase Modal w/ M-Pesa STK Push -------------------- */
type Stage = 'billing' | 'initiating' | 'prompt' | 'success' | 'failed';
function TicketPurchaseModal({
  event,
  tier,
  onClose




}: {event: Event;tier: TicketTier;onClose: () => void;}) {
  const [stage, setStage] = useState<Stage>('billing');
  const [quantity, setQuantity] = useState(1);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: ''
  });
  const [countdown, setCountdown] = useState(60);
  const [txnId] = useState(
    () => 'QGH' + Math.random().toString(36).substring(2, 7).toUpperCase()
  );
  const serviceFee = 100 * quantity;
  const subtotal = tier.price * quantity;
  const total = subtotal + serviceFee;
  // Run STK push simulation
  useEffect(() => {
    if (stage === 'initiating') {
      const t = setTimeout(() => setStage('prompt'), 1500);
      return () => clearTimeout(t);
    }
    if (stage === 'prompt') {
      const t = setTimeout(() => setStage('success'), 5000);
      return () => clearTimeout(t);
    }
  }, [stage]);
  // Countdown during prompt stage
  useEffect(() => {
    if (stage !== 'prompt') return;
    setCountdown(60);
    const i = setInterval(() => setCountdown((c) => c > 0 ? c - 1 : 0), 1000);
    return () => clearInterval(i);
  }, [stage]);
  const isFormValid =
  form.fullName.trim().length > 1 &&
  form.email.includes('@') &&
  form.phone.replace(/\D/g, '').length >= 9;
  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    setStage('initiating');
  };
  const downloadReceipt = () => {
    const receipt = `4MR FRANK WHITE — TICKET RECEIPT
====================================
Transaction ID: ${txnId}
Date: ${new Date().toLocaleString()}

EVENT: ${event.city} — ${event.venue}
DATE: ${event.fullDate}
TIER: ${tier.name}
QUANTITY: ${quantity}

PAID BY: ${form.fullName}
PHONE: +254 ${form.phone}
EMAIL: ${form.email}

Subtotal: KSh ${subtotal.toLocaleString()}
Service Fee: KSh ${serviceFee.toLocaleString()}
TOTAL: KSh ${total.toLocaleString()}

Method: M-PESA
Status: CONFIRMED

Show this receipt at the gate.
Made with fire in Nairobi.
`;
    const blob = new Blob([receipt], {
      type: 'text/plain'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `frank-white-ticket-${txnId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };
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
      className="fixed inset-0 z-[80] bg-fw-black/80 backdrop-blur-md flex items-end md:items-center justify-center p-0 md:p-6"
      onClick={onClose}>
      
      <motion.div
        initial={{
          y: 50,
          opacity: 0
        }}
        animate={{
          y: 0,
          opacity: 1
        }}
        exit={{
          y: 50,
          opacity: 0
        }}
        onClick={(e) => e.stopPropagation()}
        className="bg-fw-darker w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl md:rounded-2xl border border-fw-gold/30 relative">
        
        {/* Sticky header */}
        <div className="sticky top-0 z-10 bg-fw-darker/95 backdrop-blur-md border-b border-fw-white/10 p-5 md:p-6 flex items-center justify-between">
          <div className="min-w-0">
            <p className="text-fw-gold text-[10px] font-bold uppercase tracking-widest">
              {stage === 'billing' && 'Checkout'}
              {stage === 'initiating' && 'Processing'}
              {stage === 'prompt' && 'Awaiting Payment'}
              {stage === 'success' && 'Confirmed'}
              {stage === 'failed' && 'Failed'}
            </p>
            <h3 className="font-display text-lg md:text-xl uppercase truncate">
              {event.city} · {tier.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-fw-white/10 flex items-center justify-center hover:bg-fw-white/5 flex-shrink-0"
            aria-label="Close">
            
            <X size={18} />
          </button>
        </div>

        <div className="p-5 md:p-8">
          <AnimatePresence mode="wait">
            {/* Stage: BILLING */}
            {stage === 'billing' &&
            <motion.form
              key="billing"
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              exit={{
                opacity: 0
              }}
              onSubmit={handlePay}
              className="space-y-6">
              
                {/* Quantity */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-fw-white/60 mb-3">
                    Quantity
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-12 h-12 rounded-full border border-fw-white/20 flex items-center justify-center hover:border-fw-white">
                    
                      −
                    </button>
                    <span className="font-display text-3xl w-12 text-center">
                      {quantity}
                    </span>
                    <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="w-12 h-12 rounded-full border border-fw-white/20 flex items-center justify-center hover:border-fw-white">
                    
                      +
                    </button>
                    <span className="text-xs text-fw-white/40 ml-2">
                      Max 10
                    </span>
                  </div>
                </div>

                {/* Billing form */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-fw-white/60 mb-2">
                      Full Name
                    </label>
                    <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) =>
                    setForm({
                      ...form,
                      fullName: e.target.value
                    })
                    }
                    placeholder="As shown on ID"
                    className="w-full bg-fw-black/60 border border-fw-white/15 rounded-lg px-4 py-3 focus:outline-none focus:border-fw-gold transition-colors"
                    required />
                  
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-fw-white/60 mb-2">
                      Email
                    </label>
                    <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value
                    })
                    }
                    placeholder="you@example.com"
                    className="w-full bg-fw-black/60 border border-fw-white/15 rounded-lg px-4 py-3 focus:outline-none focus:border-fw-gold transition-colors"
                    required />
                  
                    <p className="text-[11px] text-fw-white/40 mt-2">
                      Tickets will be emailed here as PDF + QR
                    </p>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-fw-white/60 mb-2">
                      M-Pesa Phone Number
                    </label>
                    <div className="flex">
                      <span className="bg-fw-black border border-r-0 border-fw-white/15 rounded-l-lg px-4 py-3 text-fw-white/60 flex items-center text-sm">
                        🇰🇪 +254
                      </span>
                      <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                      setForm({
                        ...form,
                        phone: e.target.value.replace(/\D/g, '')
                      })
                      }
                      placeholder="7XX XXX XXX"
                      maxLength={10}
                      className="w-full bg-fw-black/60 border border-fw-white/15 rounded-r-lg px-4 py-3 focus:outline-none focus:border-green-500 transition-colors"
                      required />
                    
                    </div>
                  </div>
                </div>

                {/* Order summary */}
                <div className="rounded-xl border border-fw-white/10 bg-fw-black/40 p-5 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-fw-white/60">
                      {tier.name} × {quantity}
                    </span>
                    <span>KSh {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-fw-white/60">
                    <span>Service Fee</span>
                    <span>KSh {serviceFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base pt-2 border-t border-fw-white/10">
                    <span>Total</span>
                    <span className="text-fw-gold font-display text-xl">
                      KSh {total.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-fw-white/50 p-3 rounded-lg bg-green-900/15 border border-green-500/20">
                  <Smartphone
                  size={16}
                  className="text-green-400 flex-shrink-0" />
                
                  Paying with M-Pesa. You'll get an STK push on +254{' '}
                  {form.phone || 'XXX XXX XXX'} to confirm.
                </div>

                <button
                type="submit"
                disabled={!isFormValid}
                className="w-full py-4 bg-green-600 text-fw-white font-bold uppercase tracking-widest text-sm hover:bg-green-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 rounded-lg">
                
                  <Smartphone size={18} />
                  Send M-Pesa Prompt · KSh {total.toLocaleString()}
                </button>
              </motion.form>
            }

            {/* Stage: INITIATING */}
            {stage === 'initiating' &&
            <motion.div
              key="initiating"
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              exit={{
                opacity: 0
              }}
              className="text-center py-12">
              
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-fw-gold/30 mb-6">
                  <Loader2 className="animate-spin text-fw-gold" size={32} />
                </div>
                <h4 className="font-display text-2xl uppercase mb-2">
                  Initiating Payment
                </h4>
                <p className="text-fw-white/60 text-sm">
                  Connecting to Safaricom...
                </p>
              </motion.div>
            }

            {/* Stage: STK PROMPT */}
            {stage === 'prompt' &&
            <motion.div
              key="prompt"
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              exit={{
                opacity: 0
              }}
              className="text-center py-8 md:py-12">
              
                <div className="relative inline-flex mb-6">
                  <motion.div
                  animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.4, 0, 0.4]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity
                  }}
                  className="absolute inset-0 rounded-full bg-green-500" />
                
                  <div className="relative w-24 h-24 rounded-full bg-green-600/20 border-2 border-green-500/60 flex items-center justify-center">
                    <Smartphone className="text-green-400" size={36} />
                  </div>
                </div>
                <h4 className="font-display text-2xl md:text-3xl uppercase mb-3">
                  Check Your Phone
                </h4>
                <p className="text-fw-white/70 text-sm max-w-md mx-auto mb-6">
                  An STK push has been sent to{' '}
                  <strong className="text-fw-white">+254 {form.phone}</strong>.
                  Enter your M-Pesa PIN to pay{' '}
                  <strong className="text-fw-gold">
                    KSh {total.toLocaleString()}
                  </strong>
                  .
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-fw-white/10 text-xs text-fw-white/60 mb-6">
                  <Clock size={14} />
                  <span className="tabular-nums">{countdown}s to respond</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                  onClick={() => setStage('initiating')}
                  className="px-5 py-2.5 border border-fw-white/20 text-fw-white/80 text-sm font-bold uppercase tracking-widest rounded hover:bg-fw-white/5">
                  
                    Resend Prompt
                  </button>
                  <button
                  onClick={() => setStage('failed')}
                  className="px-5 py-2.5 text-fw-white/40 text-sm font-bold uppercase tracking-widest hover:text-fw-red">
                  
                    Cancel
                  </button>
                </div>
              </motion.div>
            }

            {/* Stage: SUCCESS */}
            {stage === 'success' &&
            <motion.div
              key="success"
              initial={{
                opacity: 0,
                y: 10
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="text-center py-8">
              
                <motion.div
                initial={{
                  scale: 0
                }}
                animate={{
                  scale: 1
                }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  damping: 15
                }}
                className="inline-flex w-20 h-20 rounded-full bg-green-500/20 border-2 border-green-500 items-center justify-center mb-6">
                
                  <CheckCircle2 className="text-green-400" size={40} />
                </motion.div>
                <h4 className="font-display text-3xl uppercase mb-2 text-fw-gold">
                  Payment Confirmed
                </h4>
                <p className="text-fw-white/60 text-sm mb-8">
                  Your tickets are on the way to{' '}
                  <strong>{form.email || 'your inbox'}</strong>
                </p>

                <div className="rounded-xl bg-fw-black/40 border border-fw-gold/30 p-5 md:p-6 text-left mb-6 space-y-2 text-sm">
                  <div className="flex justify-between border-b border-fw-white/10 pb-2 mb-2">
                    <span className="text-fw-white/50">Transaction</span>
                    <span className="font-mono text-fw-gold">{txnId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-fw-white/50">Event</span>
                    <span className="text-right">{event.city}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-fw-white/50">Tier</span>
                    <span>
                      {tier.name} × {quantity}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-fw-white/10">
                    <span className="text-fw-white/50">Amount Paid</span>
                    <span className="text-fw-gold font-bold">
                      KSh {total.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                  onClick={downloadReceipt}
                  className="flex-1 py-3 border border-fw-gold text-fw-gold font-bold uppercase tracking-widest text-sm hover:bg-fw-gold hover:text-fw-black transition-colors rounded">
                  
                    Download Receipt
                  </button>
                  <button
                  onClick={onClose}
                  className="flex-1 py-3 bg-fw-gold text-fw-black font-bold uppercase tracking-widest text-sm hover:bg-fw-white transition-colors rounded">
                  
                    Done
                  </button>
                </div>
              </motion.div>
            }

            {/* Stage: FAILED */}
            {stage === 'failed' &&
            <motion.div
              key="failed"
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              className="text-center py-12">
              
                <div className="inline-flex w-20 h-20 rounded-full bg-fw-red/20 border-2 border-fw-red items-center justify-center mb-6">
                  <X className="text-fw-red" size={40} />
                </div>
                <h4 className="font-display text-2xl uppercase mb-2">
                  Payment Cancelled
                </h4>
                <p className="text-fw-white/60 text-sm mb-6">
                  No worries — your seat is still here.
                </p>
                <button
                onClick={() => setStage('billing')}
                className="px-6 py-3 bg-fw-red text-fw-white font-bold uppercase tracking-widest text-sm hover:bg-fw-white hover:text-fw-black transition-colors rounded">
                
                  Try Again
                </button>
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>);

}