import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, QrCode, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import merch from '../assets/images/merch.jpg';
import { useCart } from '../context/CartContext';
const PRODUCTS = [
{
  id: 1,
  name: "Heavyweight 'Movement' Hoodie",
  price: 4500,
  priceStr: 'KSh 4,500',
  image:
  'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop',
  badge: 'Limited Edition',
  badgeColor: 'gold'
},
{
  id: 2,
  name: 'Frank White Signature Tee',
  price: 2500,
  priceStr: 'KSh 2,500',
  image:
  'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=1000&auto=format&fit=crop',
  badge: 'Best Seller',
  badgeColor: 'red'
},
{
  id: 3,
  name: 'Afro-Swing Vinyl Record',
  price: 3500,
  priceStr: 'KSh 3,500',
  image:
  'https://images.unsplash.com/photo-1603048297172-c92544798d5e?q=80&w=1000&auto=format&fit=crop',
  badge: 'Pre-Order',
  badgeColor: 'white'
}];

export function MerchSection({ isPreview = false }: {isPreview?: boolean;}) {
  const { addToCart } = useCart();
  const handleAddToCart = (product: any) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      variant: 'L' // Default mock variant
    });
    // Optional: Add a toast notification here
  };
  return (
    <section id="merch" className="py-32 bg-fw-darker relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <img
          src={merch}
          alt="Fashion Background"
          className="w-full h-full object-cover opacity-100 grayscale" />
        
        <div className="absolute inset-0 bg-gradient-to-t from-fw-black via-fw-red/5 to-fw-black" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-6">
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
            }}>
            
            <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter">
              <span className="text-stroke-red opacity-50 block -mb-2 md:-mb-4">
                Official
              </span>
              <span className="text-fw-white">Merch</span>
            </h2>
          </motion.div>
          {isPreview &&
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
            }}>
            
              <Link
              to="/shop"
              className="text-fw-gold font-bold uppercase tracking-widest text-sm hover:text-fw-white transition-colors border-b border-fw-gold hover:border-fw-white pb-1 flex items-center gap-2 group">
              
                Shop Full Collection
                <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform" />
              
              </Link>
            </motion.div>
          }
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product, i) =>
          <motion.div
            key={product.id}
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
            className="group relative glass rounded-2xl border-fw-white/10 overflow-hidden hover:border-fw-gold/50 hover:-translate-y-2 transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.15)]">
            
              {/* Badge */}
              {product.badge &&
            <div
              className={`absolute top-4 left-4 z-20 px-3 py-1 text-xs font-bold uppercase tracking-wider ${product.badgeColor === 'gold' ? 'bg-fw-gold text-fw-black' : product.badgeColor === 'red' ? 'bg-fw-red text-fw-white' : 'bg-fw-white text-fw-black'}`}>
              
                  {product.badge}
                </div>
            }

              {/* Wishlist */}
              <button className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full glass flex items-center justify-center text-fw-white hover:text-fw-red hover:border-fw-red transition-colors">
                <Heart size={18} />
              </button>

              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-fw-dark">
                <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
              

                {/* QR Callout Overlay */}
                <div className="absolute inset-0 bg-fw-black/80 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                  <QrCode size={48} className="text-fw-gold mb-4" />
                  <span className="font-display uppercase text-xl text-fw-white">
                    NFC Enabled
                  </span>
                  <span className="text-sm text-fw-white/60 mt-2">
                    Scans to unlock exclusive tracks
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="p-6 relative z-10 bg-fw-black/40 backdrop-blur-md border-t border-fw-white/5">
                <h3 className="font-display text-xl uppercase mb-2 group-hover:text-fw-gold transition-colors truncate">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-fw-white/80 font-medium">
                    {product.priceStr}
                  </span>
                  <span className="text-xs font-bold px-2 py-1 bg-green-900/30 text-green-500 border border-green-500/30 rounded">
                    M-Pesa Ready
                  </span>
                </div>

                <button
                onClick={() => handleAddToCart(product)}
                className="w-full py-4 bg-fw-white text-fw-black font-bold uppercase tracking-widest hover:bg-fw-red hover:text-fw-white transition-colors flex items-center justify-center gap-2">
                
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {isPreview &&
        <div className="mt-16 text-center md:hidden">
            <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-fw-gold font-bold uppercase tracking-widest text-sm hover:text-fw-white transition-colors group">
            
              Shop Full Collection
              <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform" />
            
            </Link>
          </div>
        }
      </div>
    </section>);

}