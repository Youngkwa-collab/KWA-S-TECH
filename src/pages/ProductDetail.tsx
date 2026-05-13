import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, Truck, ShieldCheck, RefreshCw, Lock, ChevronRight, Minus, Plus, Heart } from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../data';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [activeImg, setActiveImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [selectedColor, setSelectedColor] = useState('Titanium Black');
  const [selectedStorage, setSelectedStorage] = useState('256GB');

  const product = useMemo(() => {
    return SAMPLE_PRODUCTS.find(p => p.id === id) || SAMPLE_PRODUCTS[0];
  }, [id]);

  const images = [
    product.image,
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=800&q=80'
  ];

  const colors = [
    { name: 'Titanium Black', hex: '#000000' },
    { name: 'Titanium Gray', hex: '#555555' },
    { name: 'Titanium Blue', hex: '#0055AA' }
  ];

  const storages = ['256GB', '512GB', '1TB'];

  const updatedPrice = useMemo(() => {
    if (selectedStorage === '512GB') return product.price + 2000;
    if (selectedStorage === '1TB') return product.price + 5000;
    return product.price;
  }, [selectedStorage, product.price]);

  return (
    <div className="bg-primary min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-text-muted mb-12 uppercase">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 opacity-30" />
          <Link to="/shop" className="hover:text-accent transition-colors">Shop</Link>
          <ChevronRight className="w-3 h-3 opacity-30" />
          <span className="text-white truncate">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Left: Images */}
          <div className="space-y-6">
            <motion.div 
              layoutId="main-img"
              className="aspect-[4/5] bg-surface/30 rounded-[40px] overflow-hidden border border-white/5 relative group"
            >
              <img 
                src={images[activeImg]} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <button className="absolute top-6 right-6 w-14 h-14 rounded-full glass flex items-center justify-center text-white hover:text-red-500 transition-all">
                <Heart className="w-6 h-6" />
              </button>
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                    activeImg === i ? 'border-accent p-1' : 'border-transparent opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover rounded-xl" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <span className="text-accent font-bold tracking-[0.2em] text-xs uppercase mb-3 block">{product.brand} | {product.category}</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-display tracking-tight leading-none mb-6">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-bold text-text-muted hover:text-accent cursor-pointer transition-colors border-b border-transparent hover:border-accent">
                  124 verified reviews
                </span>
              </div>
            </div>

            <div className="flex items-end gap-4 mb-10">
              <span className="text-4xl font-mono font-bold text-white">R {updatedPrice.toLocaleString()}</span>
              {product.oldPrice && (
                <span className="text-xl text-text-muted line-through font-mono mb-1">R {(product.oldPrice + (updatedPrice - product.price)).toLocaleString()}</span>
              )}
              <span className="bg-highlight/20 text-highlight text-[10px] font-black px-3 py-1 rounded-full mb-2 uppercase border border-highlight/30">
                Save R {product.oldPrice ? (product.oldPrice - product.price).toLocaleString() : '0'}
              </span>
            </div>

            <p className="text-text-muted text-lg leading-relaxed mb-10 max-w-xl">
              The ultimate Android powerhouse. Built-in S Pen, 200MP camera, Snapdragon 8 Elite, and a battery that lasts for days. Experience the future of mobile productivity.
            </p>

            {/* Config Options */}
            <div className="space-y-10 mb-12">
              {/* Colors */}
              <div>
                <span className="text-xs font-black tracking-widest uppercase mb-4 block text-text-muted">COLOR: <span className="text-white">{selectedColor}</span></span>
                <div className="flex gap-4">
                  {colors.map(c => (
                    <button 
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-10 h-10 rounded-full p-1 border-2 transition-all ${
                        selectedColor === c.name ? 'border-accent' : 'border-transparent'
                      }`}
                    >
                      <div className="w-full h-full rounded-full" style={{ backgroundColor: c.hex }}></div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Storage */}
              <div>
                <span className="text-xs font-black tracking-widest uppercase mb-4 block text-text-muted">STORAGE: <span className="text-white">{selectedStorage}</span></span>
                <div className="flex flex-wrap gap-3">
                  {storages.map(s => (
                    <button 
                      key={s}
                      onClick={() => setSelectedStorage(s)}
                      className={`px-6 py-3 rounded-xl font-bold text-sm border transition-all ${
                        selectedStorage === s ? 'bg-white text-primary border-white scale-105' : 'border-white/10 text-text-muted hover:border-white/30'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Qty & Add to Cart */}
              <div className="flex flex-col sm:flex-row items-center gap-6 pt-6">
                <div className="flex items-center glass rounded-full px-2 py-2">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-12 h-12 rounded-full hover:bg-white/5 flex items-center justify-center transition-all"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-mono font-bold text-lg">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-12 h-12 rounded-full hover:bg-white/5 flex items-center justify-center transition-all"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                <button 
                  onClick={() => addToCart(product, { color: selectedColor, storage: selectedStorage })}
                  className="bg-accent text-primary h-16 px-12 rounded-full font-bold text-xl flex items-center justify-center gap-4 hover:scale-105 active:scale-95 transition-all w-full flex-grow shadow-[0_0_40px_rgba(0,229,255,0.3)]"
                >
                  <ShoppingCart className="w-6 h-6" />
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Trust Mini Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10 border-y border-white/5">
              <div className="flex flex-col items-center gap-3 text-center">
                <Truck className="w-5 h-5 text-accent" />
                <span className="text-[10px] font-bold tracking-widest text-text-muted uppercase leading-tight">Free <br /> Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-3 text-center">
                <ShieldCheck className="w-5 h-5 text-accent" />
                <span className="text-[10px] font-bold tracking-widest text-text-muted uppercase leading-tight">12-Month <br /> Warranty</span>
              </div>
              <div className="flex flex-col items-center gap-3 text-center">
                <RefreshCw className="w-5 h-5 text-accent" />
                <span className="text-[10px] font-bold tracking-widest text-text-muted uppercase leading-tight">7-Day <br /> Returns</span>
              </div>
              <div className="flex flex-col items-center gap-3 text-center">
                <Lock className="w-5 h-5 text-accent" />
                <span className="text-[10px] font-bold tracking-widest text-text-muted uppercase leading-tight">Secured <br /> Checkout</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <section className="mb-24">
           <div className="flex border-b border-white/5 mb-10 overflow-x-auto gap-12 scrollbar-hide">
              {['description', 'specifications', 'reviews', 'shipping'].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-6 text-sm font-black tracking-widest uppercase relative transition-all whitespace-nowrap ${
                    activeTab === tab ? 'text-accent' : 'text-text-muted hover:text-white'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-1 bg-accent rounded-full shadow-[0_-4px_10px_rgba(0,229,255,0.5)]" />
                  )}
                </button>
              ))}
           </div>

           <div className="max-w-4xl">
              <AnimatePresence mode="wait">
                 <motion.div
                   key={activeTab}
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                   className="text-text-muted leading-relaxed text-lg"
                 >
                   {activeTab === 'description' && (
                     <div className="space-y-6">
                        <p>The Samsung Galaxy S25 Ultra redefines what a smartphone can be. Powered by the all-new Snapdragon 8 Elite chipset, it delivers unprecedented speed and efficiency. The breathtaking 6.8-inch Dynamic AMOLED 2X display offers true-to-life colors and peak brightness that ensures clarity even under direct sunlight.</p>
                        <p>Capture the world in stunning detail with the industry-leading 200MP Quad Tele Photo camera system. From 100x Space Zoom to cinematic 8K video, every shot is a masterpiece.</p>
                     </div>
                   )}
                   {activeTab === 'specifications' && (
                     <table className="w-full text-sm border-collapse">
                        <tbody>
                           {[
                             { k: 'Display', v: '6.8" QHD+ Dynamic AMOLED 2X' },
                             { k: 'Processor', v: 'Snapdragon 8 Elite (Titanium Edition)' },
                             { k: 'RAM', v: '12GB LPDDR5X' },
                             { k: 'Main Camera', v: '200MP + 50MP + 12MP + 10MP' },
                             { k: 'Battery', v: '5,000mAh with 45W Fast Charge' },
                             { k: 'Build', v: 'Titanium Frame, Gorilla Armor' }
                           ].map((s, i) => (
                             <tr key={i} className="border-b border-white/5">
                                <td className="py-6 font-bold text-white w-1/3 uppercase tracking-widest text-[10px]">{s.k}</td>
                                <td className="py-6">{s.v}</td>
                             </tr>
                           ))}
                        </tbody>
                     </table>
                   )}
                   {activeTab === 'reviews' && (
                     <div className="space-y-10">
                        {[
                          { name: 'Thabo M.', date: 'May 12, 2025', text: 'This phone is a beast. The camera is out of this world!' },
                          { name: 'Sipho K.', date: 'April 28, 2025', text: 'Best purchase ever. Delivery was super fast too.' }
                        ].map((r, i) => (
                          <div key={i} className="glass p-8 rounded-3xl">
                             <div className="flex items-center gap-4 mb-4">
                                <div className="w-10 h-10 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold">{r.name[0]}</div>
                                <div>
                                   <h4 className="font-bold text-white text-sm">{r.name}</h4>
                                   <span className="text-[10px] text-text-muted">{r.date}</span>
                                </div>
                             </div>
                             <div className="flex text-yellow-400 mb-4 h-3">
                                <Star className="w-3 h-3 fill-current" />
                                <Star className="w-3 h-3 fill-current" />
                                <Star className="w-3 h-3 fill-current" />
                                <Star className="w-3 h-3 fill-current" />
                                <Star className="w-3 h-3 fill-current" />
                             </div>
                             <p className="text-sm">"{r.text}"</p>
                          </div>
                        ))}
                     </div>
                   )}
                   {activeTab === 'shipping' && (
                     <div className="space-y-6">
                        <p>We offer nationwide delivery across South Africa. All orders placed before 10 AM are eligible for same-day delivery in Gauteng.</p>
                        <ul className="list-disc pl-6 space-y-3">
                           <li>Gauteng: R69 (Free over R999) - Same day / 24 hours</li>
                           <li>National: R99 (Free over R999) - 2 to 3 business days</li>
                           <li>Returns: 7-day hassle-free return policy if packaging is unopened.</li>
                        </ul>
                     </div>
                   )}
                 </motion.div>
              </AnimatePresence>
           </div>
        </section>

        {/* Related Products */}
        <section>
          <h2 className="text-3xl font-display font-black mb-10 tracking-tight">You May Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SAMPLE_PRODUCTS.slice(0, 4).map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
