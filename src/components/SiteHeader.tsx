import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingCart, User, Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const location = useLocation();
  const { itemCount } = useCart();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsAccountOpen(false);
  }, [location.pathname]);
  const navLinks = [
  {
    name: 'Shop',
    href: '/shop'
  },
  {
    name: 'Support',
    href: '/support'
  },
  {
    name: 'Admin',
    href: '/admin'
  }];

  return (
    <>
      <motion.header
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
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${isScrolled ? 'bg-fw-black/90 backdrop-blur-xl border-b border-fw-white/10 py-4' : 'bg-transparent py-6'}`}>
        
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-fw-white w-10 flex justify-start"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link
            to="/"
            className="font-display text-lg md:text-2xl tracking-tighter uppercase flex items-center gap-1 md:gap-2 group">
            
            <span className="text-fw-white group-hover:text-fw-red transition-colors duration-300 text-base md:text-xl">
              4MR
            </span>
            <span className="text-fw-gold text-base md:text-xl font-light tracking-[0.2em]">FRANK WHITE</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-12 ml-auto">
            {navLinks.map((link) =>
            <Link
              key={link.name}
              to={link.href}
              className={`text-xs font-light uppercase tracking-[0.15em] relative group transition-colors ${location.pathname === link.href ? 'text-fw-gold' : 'text-fw-white/70 hover:text-fw-gold'}`}>
              
                {link.name}
                <span
                className={`absolute -bottom-2 left-0 h-0.5 bg-gradient-to-r from-fw-gold to-fw-red transition-all duration-300 ${location.pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              
              </Link>
            )}
          </nav>

          {/* Right Actions (Always Visible) */}
          <div className="flex items-center gap-4 md:gap-6 w-auto md:w-auto justify-end">
            <button className="text-fw-white/80 hover:text-fw-white transition-colors hidden sm:block">
              <Search size={20} />
            </button>

            {/* Account Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsAccountOpen(!isAccountOpen)}
                className="text-fw-white/80 hover:text-fw-white transition-colors flex items-center gap-2">
                
                <User size={20} />
              </button>

              <AnimatePresence>
                {isAccountOpen &&
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                  exit={{
                    opacity: 0,
                    y: 10
                  }}
                  className="absolute right-0 top-full mt-4 w-48 bg-fw-dark border border-fw-white/10 rounded-lg shadow-2xl overflow-hidden py-2">
                  
                    <div className="px-4 py-2 border-b border-fw-white/10 mb-2">
                      <p className="text-xs text-fw-white/50 uppercase tracking-wider">
                        Signed in as
                      </p>
                      <p className="text-sm font-bold truncate">
                        fan@example.com
                      </p>
                    </div>
                    <a
                    href="#"
                    className="block px-4 py-2 text-sm text-fw-white/80 hover:bg-fw-white/5 hover:text-fw-white transition-colors">
                    
                      My Account
                    </a>
                    <a
                    href="#"
                    className="block px-4 py-2 text-sm text-fw-white/80 hover:bg-fw-white/5 hover:text-fw-white transition-colors">
                    
                      Order History
                    </a>
                    <a
                    href="#"
                    className="block px-4 py-2 text-sm text-fw-white/80 hover:bg-fw-white/5 hover:text-fw-white transition-colors">
                    
                      Billing
                    </a>
                    <div className="border-t border-fw-white/10 mt-2 pt-2">
                      <a
                      href="#"
                      className="block px-4 py-2 text-sm text-fw-red hover:bg-fw-red/10 transition-colors">
                      
                        Sign Out
                      </a>
                    </div>
                  </motion.div>
                }
              </AnimatePresence>
            </div>

            {/* Cart */}
            <Link
              to="/checkout"
              className="text-fw-white/80 hover:text-fw-white transition-colors relative group">
              
              <ShoppingCart size={20} />
              {itemCount > 0 &&
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-fw-red text-fw-white text-[10px] font-bold flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
                  {itemCount}
                </span>
              }
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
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
          className="fixed inset-0 z-50 bg-fw-black/95 backdrop-blur-xl pt-24 px-6 flex flex-col">
          
            <div className="flex flex-col gap-8 mt-12">
              {navLinks.map((link, i) =>
            <motion.div
              key={link.name}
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
              }}>
              
                  <Link
                to={link.href}
                className="font-display text-4xl uppercase tracking-tighter hover:text-fw-red transition-colors block">
                
                    {link.name}
                  </Link>
                </motion.div>
            )}
            </div>

            <div className="mt-auto mb-12">
              <div className="flex items-center gap-4 border-t border-fw-white/10 pt-8">
                <Search size={24} className="text-fw-white/50" />
                <input
                type="text"
                placeholder="SEARCH..."
                className="bg-transparent border-none outline-none text-xl font-display uppercase w-full placeholder:text-fw-white/30" />
              
              </div>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </>);

}