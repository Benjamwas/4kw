import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Crown, Check } from 'lucide-react';
const TIERS = [
{
  name: 'Supporter',
  icon: Heart,
  price: 'KSh 500',
  period: '/month',
  color: 'white',
  features: [
  'Exclusive Discord Access',
  'Early Ticket Access',
  'Digital Wall of Fame']

},
{
  name: 'VIP',
  icon: Star,
  price: 'KSh 2,500',
  period: '/month',
  color: 'red',
  popular: true,
  features: [
  'All Supporter Perks',
  'Exclusive Unreleased Tracks',
  '10% Off Merch Store',
  'Monthly Q&A Stream']

},
{
  name: 'Inner Circle',
  icon: Crown,
  price: 'KSh 10,000',
  period: '/year',
  color: 'gold',
  features: [
  'All VIP Perks',
  'Free Annual Exclusive Merch',
  'Backstage Meet & Greet',
  'Name in Album Credits']

}];

export function SupportSection() {
  const [customAmount, setCustomAmount] = useState('');
  return (
    <section id="support" className="py-32 bg-fw-dark relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-fw-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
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
            
            Support The <span className="text-fw-gold">Journey</span>
          </motion.h2>
          <motion.p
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
            transition={{
              delay: 0.2
            }}
            className="text-fw-white/70 text-lg">
            
            Independent music thrives on community. Join the movement, get
            exclusive access, and help fund the next phase of Afro-Swing.
          </motion.p>

          {/* Stats Counter */}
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
            transition={{
              delay: 0.4
            }}
            className="flex justify-center gap-8 mt-12">
            
            <div className="text-center">
              <span className="block font-display text-4xl text-fw-white">
                12.8K
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-fw-white/50">
                Active Supporters
              </span>
            </div>
            <div className="w-px bg-fw-white/20" />
            <div className="text-center">
              <span className="block font-display text-4xl text-fw-gold">
                3
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-fw-white/50">
                Projects Funded
              </span>
            </div>
          </motion.div>
        </div>

        {/* Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
          {TIERS.map((tier, i) => {
            const Icon = tier.icon;
            const isGold = tier.color === 'gold';
            const isRed = tier.color === 'red';
            return (
              <motion.div
                key={tier.name}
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
                className={`relative p-8 glass flex flex-col ${tier.popular ? 'border-fw-red transform md:-translate-y-4 glow-red' : isGold ? 'border-fw-gold/50 hover:border-fw-gold transition-colors' : 'border-fw-white/10 hover:border-fw-white/30 transition-colors'}`}>
                
                {tier.popular &&
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-fw-red text-fw-white text-xs font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                }

                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center mb-6 ${isGold ? 'bg-fw-gold/20 text-fw-gold' : isRed ? 'bg-fw-red/20 text-fw-red' : 'bg-fw-white/10 text-fw-white'}`}>
                  
                  <Icon size={24} />
                </div>

                <h3 className="font-display text-2xl uppercase mb-2">
                  {tier.name}
                </h3>
                <div className="mb-8">
                  <span className="font-display text-4xl">{tier.price}</span>
                  <span className="text-fw-white/50 text-sm">
                    {tier.period}
                  </span>
                </div>

                <ul className="space-y-4 mb-8 flex-grow">
                  {tier.features.map((feature, j) =>
                  <li
                    key={j}
                    className="flex items-start gap-3 text-sm text-fw-white/80">
                    
                      <Check
                      size={16}
                      className={
                      isGold ?
                      'text-fw-gold' :
                      isRed ?
                      'text-fw-red' :
                      'text-fw-white/50'
                      } />
                    
                      <span>{feature}</span>
                    </li>
                  )}
                </ul>

                <button
                  className={`w-full py-4 font-bold uppercase tracking-widest transition-colors ${isGold ? 'bg-fw-gold text-fw-black hover:bg-fw-white' : isRed ? 'bg-fw-red text-fw-white hover:bg-fw-white hover:text-fw-black' : 'border border-fw-white text-fw-white hover:bg-fw-white hover:text-fw-black'}`}>
                  
                  Join Tier
                </button>
              </motion.div>);

          })}
        </div>

        {/* One-Time Donation via M-Pesa */}
        <motion.div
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
          className="max-w-2xl mx-auto p-8 border border-green-900/30 bg-green-900/10 text-center">
          
          <h3 className="font-display text-2xl uppercase mb-4">
            One-Time Support via M-Pesa
          </h3>
          <p className="text-sm text-fw-white/60 mb-6">
            Send love directly to the studio. Every shilling goes into the
            music.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-6">
            {['100', '500', '1000', '5000'].map((amount) =>
            <button
              key={amount}
              onClick={() => setCustomAmount(amount)}
              className={`px-6 py-2 border font-bold transition-colors ${customAmount === amount ? 'border-green-500 bg-green-500/20 text-green-400' : 'border-fw-white/20 text-fw-white hover:border-green-500/50'}`}>
              
                KSh {amount}
              </button>
            )}
          </div>

          <div className="flex gap-4 max-w-md mx-auto">
            <input
              type="number"
              placeholder="Custom Amount"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="flex-grow bg-fw-black border border-fw-white/20 px-4 py-3 text-fw-white focus:outline-none focus:border-green-500 transition-colors" />
            
            <button className="px-8 py-3 bg-green-600 text-white font-bold uppercase tracking-wider hover:bg-green-500 transition-colors">
              Donate
            </button>
          </div>
        </motion.div>
      </div>
    </section>);

}