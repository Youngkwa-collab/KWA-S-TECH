import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Headphones, Watch, Laptop, Cable, Flame, Truck, ShieldCheck, CreditCard, Headphones as Support, Star } from 'lucide-react';
import { motion } from 'motion/react';
import ProductCard from '../components/ProductCard';
import { SAMPLE_PRODUCTS } from '../data';

export default function Home() {
  const [timeLeft, setTimeLeft] = useState<{h: number, m: number, s: number}>({ h: 48, m: 0, s: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { h, m, s } = prev;
        if (s > 0) s--;
        else if (m > 0) { m--; s = 59; }
        else if (h > 0) { h--; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const categories = [
    { name: 'Smartphones', icon: Smartphone, count: '45' },
    { name: 'Earbuds & Audio', icon: Headphones, count: '32' },
    { name: 'Smartwatches', icon: Watch, count: '18' },
    { name: 'Laptops & Tablets', icon: Laptop, count: '24' },
    { name: 'Accessories', icon: Cable, count: '89' },
    { name: 'Hot Deals', icon: Flame, count: '12' },
  ];

  const features = [
    { title: 'Fast Delivery', desc: 'Same-day in GP. Nationwide 2-3 days.', icon: Truck },
    { title: 'Secure Payments', desc: 'EFT, Card, or SnapScan.', icon: CreditCard },
    { title: 'Warranty', desc: '12-month manufacturer warranty.', icon: ShieldCheck },
    { title: '24/7 Support', desc: 'WhatsApp, call, or email.', icon: Support },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-10 overflow-hidden grid-bg">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent blur-[180px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-highlight blur-[180px] animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
          <div className="flex flex-col justify-center text-center lg:text-left order-2 lg:order-1">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-accent font-bold tracking-widest text-sm mb-4 inline-block drop-shadow-[0_0_10px_rgba(0,229,255,0.4)]"
            >
              NEW ARRIVAL 2025
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-display font-black leading-none mb-8 tracking-tighter"
            >
              The Future Is <br />
              <span className="text-accent">In Your Hands</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-text-muted text-lg max-w-xl mb-12 mx-auto lg:mx-0 leading-relaxed"
            >
              Shop the latest smartphones, smartwatches, earbuds and more — 
              premium tech delivered across South Africa.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start"
            >
              <Link to="/shop" className="bg-accent text-primary px-10 py-5 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-all w-full sm:w-auto flex items-center justify-center gap-3 group shadow-[0_0_30px_rgba(0,229,255,0.2)]">
                Shop Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link to="/shop?filter=deals" className="border border-white/20 hover:border-accent hover:text-accent px-10 py-5 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-all w-full sm:w-auto text-center">
                View Deals
              </Link>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.6 }}
               className="mt-16 flex flex-wrap justify-center lg:justify-start gap-8 opacity-60"
            >
               <span className="text-xs font-bold flex items-center gap-2">✅ Free Delivery Over R999</span>
               <span className="text-xs font-bold flex items-center gap-2">✅ 12-Month Warranty</span>
               <span className="text-xs font-bold flex items-center gap-2">✅ Secure Checkout</span>
            </motion.div>
          </div>

          <div className="relative flex items-center justify-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80" 
                alt="Product"
                className="w-full h-auto max-w-[500px] drop-shadow-[0_0_100px_rgba(0,229,255,0.2)] animate-levitate"
              />
              <div className="absolute inset-0 bg-accent/20 blur-[120px] -z-10 rounded-full animate-pulse"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div className="reveal">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">Shop By Category</h2>
              <div className="h-1.5 w-24 bg-accent rounded-full"></div>
            </div>
            <Link to="/shop" className="text-accent font-bold hover:underline underline-offset-8 transition-all flex items-center gap-2">
              Browse All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <motion.div 
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative glass-glow p-8 rounded-3xl h-64 flex flex-col justify-between cursor-pointer"
              >
                <div className="w-16 h-16 rounded-2xl bg-surface flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                  <cat.icon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-display group-hover:text-accent transition-colors">{cat.name}</h3>
                  <p className="text-text-muted text-sm flex items-center gap-2 mt-2">
                    {cat.count} Items <ArrowRight className="w-3 h-3 translate-x-[-4px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6 reveal">
            <div>
              <span className="text-highlight font-bold tracking-widest text-xs uppercase mb-2 block">Weekly Drops</span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter">🔥 Featured This Week</h2>
            </div>
          </div>
          
          <div className="flex overflow-x-auto pb-8 gap-6 scrollbar-hide md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible">
            {SAMPLE_PRODUCTS.slice(0, 4).map((product, i) => (
              <div key={product.id} className="min-w-[280px] flex-shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="relative rounded-[40px] overflow-hidden flex flex-col lg:flex-row">
            <div className="flex-1 bg-primary border-y border-l border-white/5 p-12 lg:p-20 relative z-10">
              <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">Limited Time <br /><span className="text-highlight">Offer 🔥</span></h2>
              <p className="text-text-muted text-lg mb-10 max-w-lg">Get FREE earbuds with every high-end smartphone purchase over R10,000. Limited stock available.</p>
              <button className="bg-highlight text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(255,107,53,0.3)]">
                Claim Offer
              </button>
            </div>
            
            <div className="flex-1 bg-accent/90 p-12 lg:p-20 flex flex-col items-center justify-center text-primary relative">
              <span className="text-primary/60 font-bold tracking-widest text-xs uppercase mb-6 drop-shadow-sm">OFFER EXPIRES IN</span>
              <div className="flex gap-4">
                {[
                  { label: 'HOURS', val: timeLeft.h.toString().padStart(2, '0') },
                  { label: 'MINUTES', val: timeLeft.m.toString().padStart(2, '0') },
                  { label: 'SECONDS', val: timeLeft.s.toString().padStart(2, '0') }
                ].map((t, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-20 h-24 bg-primary text-white text-4xl font-mono font-black flex items-center justify-center rounded-2xl shadow-xl">
                      {t.val}
                    </div>
                    <span className="text-[10px] font-bold mt-2 tracking-widest">{t.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute inset-0 border-[6px] border-accent/20 rounded-[40px] pointer-events-none animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
             <motion.div 
               key={i}
               whileHover={{ y: -10 }}
               className="p-8 rounded-[32px] glass hover:bg-surface/60 transition-all duration-300 reveal overflow-hidden relative group"
             >
               <f.icon className="w-12 h-12 text-accent mb-6 group-hover:scale-110 transition-transform" />
               <h3 className="text-xl font-bold mb-3">{f.title}</h3>
               <p className="text-text-muted text-sm leading-relaxed">{f.desc}</p>
               <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/5 rounded-full blur-2xl group-hover:bg-accent/20 transition-all"></div>
             </motion.div>
          ))}
        </div>
      </section>

      {/* Bestsellers Slider */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12 flex items-center justify-between">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter">Bestsellers 🏆</h2>
          <div className="flex gap-3">
             <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                <ArrowRight className="w-5 h-5 rotate-180" />
             </button>
             <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                <ArrowRight className="w-5 h-5" />
             </button>
          </div>
        </div>

        <div className="flex overflow-x-auto gap-8 px-4 md:px-8 pb-12 scroll-smooth scrollbar-hide">
          {SAMPLE_PRODUCTS.map((product) => (
            <div key={product.id} className="min-w-[320px]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-secondary/20 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 blur-[200px] -z-10 rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-8">
           <div className="text-center mb-16 reveal">
             <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">What Our Customers Say</h2>
             <p className="text-text-muted">Tech lovers in SA trust us with their flagship gear.</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { text: "Ordered an iPhone on Friday, got it Saturday morning. Packaging was perfect!", author: "Thabo M., Johannesburg", avatar: "TM" },
               { text: "Best prices I found in SA for Samsung gear. Legit and fast!", author: "Aisha K., Pretoria", avatar: "AK" },
               { text: "The warranty process was smooth when my watch had a defect. 10/10 service.", author: "Ruan P., Cape Town", avatar: "RP" }
             ].map((t, i) => (
               <div key={i} className="glass p-10 rounded-[40px] flex flex-col reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                  <div className="flex text-yellow-400 mb-6 font-bold">
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                  <p className="text-lg italic mb-8 flex-grow">"{t.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent text-primary flex items-center justify-center font-bold text-lg">
                      {t.avatar}
                    </div>
                    <span className="font-bold text-white tracking-widest uppercase text-xs">{t.author}</span>
                  </div>
               </div>
             ))}
           </div>
        </div>
      </section>
    </div>
  );
}
