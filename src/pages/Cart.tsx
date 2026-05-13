import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, ArrowRight, Tag, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoMsg, setPromoMsg] = useState('');

  const shipping = cartTotal > 999 ? 0 : 99;
  const finalTotal = cartTotal - (cartTotal * discount) + shipping;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'KWAS10') {
      setDiscount(0.1);
      setPromoMsg('✅ Promo "KWAS10" applied! 10% discount added.');
    } else if (promoCode) {
      setPromoMsg('❌ Invalid promo code.');
    }
  };

  return (
    <div className="bg-primary min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-text-muted mb-12 uppercase">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <span className="opacity-30">/</span>
          <span className="text-white">Shopping Cart</span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-black mb-16 tracking-tighter">Your <span className="text-accent underline underline-offset-8 decoration-accent/30 decoration-4">Gear.</span></h1>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Left: Cart Items */}
            <div className="lg:col-span-8 space-y-6">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div 
                    key={`${item.id}-${item.selectedColor}-${item.selectedStorage}`}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="glass p-6 md:p-8 rounded-[32px] flex flex-col md:flex-row items-center gap-8 relative group"
                  >
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden shrink-0 bg-primary/20">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>

                    <div className="flex-grow text-center md:text-left">
                      <div className="flex flex-col md:flex-row justify-between mb-4 gap-4">
                        <div>
                          <h3 className="font-display font-bold text-xl md:text-2xl mb-1">{item.name}</h3>
                          <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-2">
                             {item.selectedColor && <span className="text-[10px] font-bold py-1 px-3 glass rounded-full text-accent uppercase tracking-widest">{item.selectedColor}</span>}
                             {item.selectedStorage && <span className="text-[10px] font-bold py-1 px-3 glass rounded-full text-white uppercase tracking-widest">{item.selectedStorage}</span>}
                          </div>
                        </div>
                        <div className="text-xl font-mono font-bold text-white">
                           R {(item.price * item.quantity).toLocaleString()}
                        </div>
                      </div>

                      <div className="flex items-center justify-center md:justify-start gap-8">
                        <div className="flex items-center glass rounded-full px-1 py-1">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-10 h-10 rounded-full hover:bg-white/5 flex items-center justify-center transition-all"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-10 text-center font-mono font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-10 h-10 rounded-full hover:bg-white/5 flex items-center justify-center transition-all"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-text-muted hover:text-red-500 transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              <Link to="/shop" className="inline-flex items-center gap-3 text-accent font-bold hover:gap-5 transition-all mt-6 group">
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span>Continue Shopping</span>
              </Link>
            </div>

            {/* Right: Summary */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 space-y-8">
                 <div className="glass p-8 rounded-[40px] border-t-4 border-accent">
                    <h3 className="font-display font-bold text-2xl mb-8">Order Summary</h3>
                    
                    <div className="space-y-6 mb-10">
                       <div className="flex justify-between text-text-muted">
                          <span>Subtotal</span>
                          <span className="font-mono text-white">R {cartTotal.toLocaleString()}</span>
                       </div>
                       <div className="flex justify-between items-center text-text-muted">
                          <div className="flex items-center gap-2">
                             <span>Delivery</span>
                             {shipping === 0 && <span className="text-[10px] font-black bg-success/20 text-success px-2 py-0.5 rounded uppercase">Free</span>}
                          </div>
                          <span className="font-mono text-white">{shipping === 0 ? 'R 0' : `R ${shipping}`}</span>
                       </div>
                       {discount > 0 && (
                         <div className="flex justify-between text-success font-bold">
                            <span>Promo Discount</span>
                            <span className="font-mono">- R {(cartTotal * discount).toLocaleString()}</span>
                         </div>
                       )}
                       <div className="pt-6 border-t border-white/5 flex justify-between items-end">
                          <span className="font-bold text-white uppercase text-sm tracking-widest">Total</span>
                          <span className="text-4xl font-mono font-black text-accent drop-shadow-[0_0_15px_rgba(0,229,255,0.4)]">
                             R {finalTotal.toLocaleString()}
                          </span>
                       </div>
                    </div>

                    {/* Promo Code */}
                    <div className="mb-10">
                       <div className="flex gap-2 relative">
                          <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                          <input 
                            type="text" 
                            placeholder="Promo code"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                            className="bg-primary/50 border border-white/10 rounded-full pl-12 pr-6 py-4 w-full focus:outline-none focus:border-accent/50 text-sm font-mono"
                          />
                          <button 
                            onClick={handleApplyPromo}
                            className="absolute right-2 top-2 bottom-2 bg-white text-primary px-5 rounded-full font-bold text-[10px] uppercase hover:scale-105 active:scale-95 transition-all"
                          >
                             Apply
                          </button>
                       </div>
                       {promoMsg && <p className={`text-[10px] font-bold mt-3 px-2 ${promoMsg.includes('✅') ? 'text-success' : 'text-red-400'}`}>{promoMsg}</p>}
                    </div>

                    <button className="w-full bg-highlight text-white py-6 rounded-full font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(255,107,53,0.3)] flex items-center justify-center gap-4">
                       Checkout
                       <ArrowRight className="w-6 h-6" />
                    </button>
                    
                    <div className="mt-8 pt-8 border-t border-white/5 flex flex-col items-center gap-4 opacity-50 grayscale">
                       <span className="text-[10px] font-bold tracking-widest text-text-muted">SECURED CHECKOUT</span>
                       <div className="flex gap-4">
                          <div className="w-10 h-6 bg-white rounded flex items-center justify-center font-bold text-[8px] text-[#1434CB]">VISA</div>
                          <div className="w-10 h-6 bg-white rounded flex items-center justify-center font-bold text-[8px] text-[#EB001B]">MC</div>
                          <div className="w-10 h-6 bg-white rounded flex items-center justify-center font-bold text-[10px] text-primary">Snap</div>
                       </div>
                    </div>
                 </div>

                 {/* Extra Info */}
                 <div className="glass p-8 rounded-[40px] flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                       <Truck className="w-7 h-7" />
                    </div>
                    <div>
                       <p className="text-sm font-bold text-white mb-1">Nationwide Delivery</p>
                       <p className="text-xs text-text-muted leading-tight">Fast, secure shipping to your doorstep across SA.</p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
             <div className="w-32 h-32 bg-surface rounded-full flex items-center justify-center mb-8 relative">
                <ShoppingCart className="w-16 h-16 text-accent/10" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-accent rounded-full animate-ping"></div>
             </div>
             <h2 className="text-3xl font-bold font-display mb-4">Your cart is empty</h2>
             <p className="text-text-muted max-w-sm mb-12">Looks like you haven't added any tech to your arsenal yet. Scan our shop for the best deals!</p>
             <Link to="/shop" className="bg-accent text-primary px-12 py-5 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(0,229,255,0.2)]">
                Start Shopping
             </Link>
          </div>
        )}
      </div>
    </div>
  );
}
