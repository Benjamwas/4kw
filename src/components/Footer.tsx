import React from 'react';
import { Instagram, Youtube, Twitter, Disc } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-fw-black pt-24 pb-32 md:pb-12 border-t border-fw-white/10 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <a
              href="#"
              className="font-display text-3xl tracking-tighter uppercase flex items-center gap-2 mb-6">
              
              <span className="text-fw-white">4MR</span>
              <span className="text-fw-gold">FRANK WHITE</span>
            </a>
            <p className="text-fw-white/50 max-w-sm mb-8">
              Afro-Swing • Street Culture • Positive Energy. Bringing the sound
              of Nairobi to the global stage.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-fw-red hover:border-fw-red transition-colors">
                
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-fw-red hover:border-fw-red transition-colors">
                
                <Youtube size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-fw-red hover:border-fw-red transition-colors">
                
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-fw-red hover:border-fw-red transition-colors">
                
                <Disc size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-fw-white/50">
              Explore
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#music"
                  className="hover:text-fw-red transition-colors uppercase text-sm font-bold">
                  
                  Music
                </a>
              </li>
              <li>
                <a
                  href="#story"
                  className="hover:text-fw-red transition-colors uppercase text-sm font-bold">
                  
                  Story
                </a>
              </li>
              <li>
                <a
                  href="#merch"
                  className="hover:text-fw-red transition-colors uppercase text-sm font-bold">
                  
                  Merch
                </a>
              </li>
              <li>
                <a
                  href="#events"
                  className="hover:text-fw-red transition-colors uppercase text-sm font-bold">
                  
                  Events
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-fw-white/50">
              Support
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#support"
                  className="hover:text-fw-gold transition-colors uppercase text-sm font-bold">
                  
                  Join Inner Circle
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-fw-white transition-colors uppercase text-sm font-bold">
                  
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-fw-white transition-colors uppercase text-sm font-bold">
                  
                  Shipping Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-fw-white transition-colors uppercase text-sm font-bold">
                  
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Massive Wordmark */}
        <div className="w-full overflow-hidden flex justify-center mb-12 opacity-20 pointer-events-none select-none">
          <h2 className="font-display text-[15vw] leading-none tracking-tighter whitespace-nowrap text-stroke">
            FRANK WHITE
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-fw-white/10 text-xs font-bold uppercase tracking-widest text-fw-white/30">
          <p>© 2026 4Mr Frank White. All Rights Reserved.</p>
          <p className="mt-4 md:mt-0 flex items-center gap-2">
            Made with fire in Nairobi
          </p>
        </div>
      </div>
    </footer>);

}