import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiteHeader } from '../components/SiteHeader';
import { Footer } from '../components/Footer';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import {
  Smartphone,
  CreditCard,
  Banknote,
  CheckCircle2,
  Loader2,
  ArrowRight } from
'lucide-react';
export function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'card' | 'cod'>(
    'mpesa'
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [phone, setPhone] = useState('');
  const shipping = subtotal > 5000 ? 0 : 500;
  const total = subtotal + shipping;
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Mock STK Push / Processing delay
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 3000);
  };
  if (isSuccess) {
    return (
      <div className="min-h-screen bg-fw-black text-fw-white font-sans pt-24 flex flex-col">
        <SiteHeader />
        <main className="flex-grow flex items-center justify-center p-6">
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            className="glass p-12 rounded-2xl border-fw-gold/30 text-center max-w-lg w-full">
            
            <div className="w-20 h-20 bg-fw-gold/20 rounded-full flex items-center justify-center mx-auto mb-6 text-fw-gold">
              <CheckCircle2 size={40} />
            </div>
            <h1 className="font-display text-4xl uppercase mb-4 text-fw-gold">
              Order Confirmed
            </h1>
            <p className="text-fw-white/70 mb-8">
              Thank you for supporting the movement. Your order #FW-
              {Math.floor(Math.random() * 10000)} is being processed.
            </p>
            <Link
              to="/shop"
              className="inline-block px-8 py-4 bg-fw-gold text-fw-black font-bold uppercase tracking-widest hover:bg-fw-white transition-colors">
              
              Continue Shopping
            </Link>
          </motion.div>
        </main>
        <Footer />
      </div>);

  }
  return (
    <div className="min-h-screen bg-fw-black text-fw-white font-sans pt-24 flex flex-col">
      <SiteHeader />

      <main className="flex-grow container mx-auto px-4 md:px-6 py-12">
        <h1 className="font-display text-4xl md:text-5xl uppercase mb-8">
          Checkout
        </h1>

        {items.length === 0 ?
        <div className="text-center py-20 glass rounded-xl border-fw-white/10">
            <p className="text-xl text-fw-white/60 mb-6">Your cart is empty.</p>
            <Link
            to="/shop"
            className="inline-block px-8 py-4 bg-fw-red text-fw-white font-bold uppercase tracking-widest hover:bg-fw-white hover:text-fw-black transition-colors">
            
              Shop The Collection
            </Link>
          </div> :

        <div className="flex flex-col lg:flex-row gap-12">
            {/* Left Column: Forms */}
            <div className="flex-grow space-y-8">
              {/* Shipping Details */}
              <div className="glass p-6 md:p-8 rounded-xl border-fw-white/10">
                <h2 className="font-display text-2xl uppercase mb-6 border-b border-fw-white/10 pb-4">
                  Shipping Details
                </h2>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                    type="text"
                    placeholder="First Name"
                    className="w-full bg-fw-black/50 border border-fw-white/20 rounded px-4 py-3 focus:outline-none focus:border-fw-gold transition-colors"
                    required />
                  
                    <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full bg-fw-black/50 border border-fw-white/20 rounded px-4 py-3 focus:outline-none focus:border-fw-gold transition-colors"
                    required />
                  
                  </div>
                  <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-fw-black/50 border border-fw-white/20 rounded px-4 py-3 focus:outline-none focus:border-fw-gold transition-colors"
                  required />
                
                  <input
                  type="text"
                  placeholder="Street Address"
                  className="w-full bg-fw-black/50 border border-fw-white/20 rounded px-4 py-3 focus:outline-none focus:border-fw-gold transition-colors"
                  required />
                
                  <div className="grid grid-cols-2 gap-4">
                    <input
                    type="text"
                    placeholder="City"
                    className="w-full bg-fw-black/50 border border-fw-white/20 rounded px-4 py-3 focus:outline-none focus:border-fw-gold transition-colors"
                    required />
                  
                    <input
                    type="text"
                    placeholder="Postal Code"
                    className="w-full bg-fw-black/50 border border-fw-white/20 rounded px-4 py-3 focus:outline-none focus:border-fw-gold transition-colors" />
                  
                  </div>
                </form>
              </div>

              {/* Payment Method */}
              <div className="glass p-6 md:p-8 rounded-xl border-fw-white/10">
                <h2 className="font-display text-2xl uppercase mb-6 border-b border-fw-white/10 pb-4">
                  Payment Method
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  <button
                  onClick={() => setPaymentMethod('mpesa')}
                  className={`p-4 rounded-lg border flex flex-col items-center justify-center gap-2 transition-colors ${paymentMethod === 'mpesa' ? 'border-green-500 bg-green-500/10 text-green-400' : 'border-fw-white/20 text-fw-white/60 hover:border-fw-white/50'}`}>
                  
                    <Smartphone size={24} />
                    <span className="font-bold uppercase tracking-wider text-sm">
                      M-Pesa
                    </span>
                  </button>
                  <button
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-lg border flex flex-col items-center justify-center gap-2 transition-colors ${paymentMethod === 'card' ? 'border-fw-gold bg-fw-gold/10 text-fw-gold' : 'border-fw-white/20 text-fw-white/60 hover:border-fw-white/50'}`}>
                  
                    <CreditCard size={24} />
                    <span className="font-bold uppercase tracking-wider text-sm">
                      Card
                    </span>
                  </button>
                  <button
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-lg border flex flex-col items-center justify-center gap-2 transition-colors ${paymentMethod === 'cod' ? 'border-fw-white bg-fw-white/10 text-fw-white' : 'border-fw-white/20 text-fw-white/60 hover:border-fw-white/50'}`}>
                  
                    <Banknote size={24} />
                    <span className="font-bold uppercase tracking-wider text-sm">
                      Cash
                    </span>
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {paymentMethod === 'mpesa' &&
                <motion.div
                  initial={{
                    opacity: 0,
                    height: 0
                  }}
                  animate={{
                    opacity: 1,
                    height: 'auto'
                  }}
                  exit={{
                    opacity: 0,
                    height: 0
                  }}
                  className="space-y-4">
                  
                      <div className="p-4 bg-green-900/20 border border-green-500/30 rounded-lg text-sm text-green-400 mb-4">
                        Enter your M-Pesa number. A prompt will appear on your
                        phone to enter your PIN.
                      </div>
                      <label className="text-xs font-bold uppercase tracking-wider text-fw-white/70 block mb-2">
                        M-Pesa Phone Number
                      </label>
                      <div className="flex">
                        <span className="bg-fw-black border border-r-0 border-fw-white/20 rounded-l px-4 py-3 text-fw-white/50">
                          +254
                        </span>
                        <input
                      type="tel"
                      placeholder="7XX XXX XXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-fw-black/50 border border-fw-white/20 rounded-r px-4 py-3 focus:outline-none focus:border-green-500 transition-colors" />
                    
                      </div>
                    </motion.div>
                }

                  {paymentMethod === 'card' &&
                <motion.div
                  initial={{
                    opacity: 0,
                    height: 0
                  }}
                  animate={{
                    opacity: 1,
                    height: 'auto'
                  }}
                  exit={{
                    opacity: 0,
                    height: 0
                  }}
                  className="space-y-4">
                  
                      <input
                    type="text"
                    placeholder="Card Number"
                    className="w-full bg-fw-black/50 border border-fw-white/20 rounded px-4 py-3 focus:outline-none focus:border-fw-gold" />
                  
                      <div className="grid grid-cols-2 gap-4">
                        <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full bg-fw-black/50 border border-fw-white/20 rounded px-4 py-3 focus:outline-none focus:border-fw-gold" />
                    
                        <input
                      type="text"
                      placeholder="CVC"
                      className="w-full bg-fw-black/50 border border-fw-white/20 rounded px-4 py-3 focus:outline-none focus:border-fw-gold" />
                    
                      </div>
                    </motion.div>
                }
                </AnimatePresence>
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="w-full lg:w-[400px] flex-shrink-0">
              <div className="glass p-6 md:p-8 rounded-xl border-fw-white/10 sticky top-32">
                <h2 className="font-display text-2xl uppercase mb-6 border-b border-fw-white/10 pb-4">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                  {items.map((item) =>
                <div
                  key={`${item.id}-${item.variant}`}
                  className="flex gap-4">
                  
                      <div className="w-16 h-16 bg-fw-dark rounded overflow-hidden flex-shrink-0">
                        <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover" />
                    
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-bold text-sm uppercase leading-tight">
                          {item.name}
                        </h4>
                        {item.variant &&
                    <p className="text-xs text-fw-white/50 mt-1">
                            Size: {item.variant}
                          </p>
                    }
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-xs text-fw-white/50">
                            Qty: {item.quantity}
                          </span>
                          <span className="font-bold text-sm">
                            KSh {(item.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                )}
                </div>

                <div className="space-y-3 border-t border-fw-white/10 pt-4 mb-6 text-sm">
                  <div className="flex justify-between">
                    <span className="text-fw-white/60">Subtotal</span>
                    <span>KSh {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-fw-white/60">Shipping</span>
                    <span>
                      {shipping === 0 ?
                    'Free' :
                    `KSh ${shipping.toLocaleString()}`}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-3 border-t border-fw-white/10">
                    <span>Total</span>
                    <span className="text-fw-gold">
                      KSh {total.toLocaleString()}
                    </span>
                  </div>
                </div>

                <button
                onClick={handleCheckout}
                disabled={
                isProcessing ||
                paymentMethod === 'mpesa' && phone.length < 9
                }
                className="w-full py-4 bg-fw-red text-fw-white font-bold uppercase tracking-widest rounded hover:bg-fw-white hover:text-fw-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                
                  {isProcessing ?
                <>
                      <Loader2 size={20} className="animate-spin" />{' '}
                      Processing...
                    </> :
                paymentMethod === 'mpesa' ?
                'Send STK Push' :

                'Complete Order'
                }
                </button>
              </div>
            </div>
          </div>
        }
      </main>
      <Footer />
    </div>);

}