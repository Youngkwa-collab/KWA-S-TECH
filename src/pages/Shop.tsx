import { useState, useMemo } from 'react';
import { Filter, Search, ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../data';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence } from 'motion/react';

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeBrand, setActiveBrand] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const categories = ['All', 'Smartphones', 'Earbuds & Audio', 'Smartwatches', 'Laptops & Tablets', 'Accessories'];
  const brands = ['Samsung', 'Apple', 'Xiaomi', 'Huawei', 'JBL', 'Anker', 'Sony'];

  const filteredProducts = useMemo(() => {
    return SAMPLE_PRODUCTS.filter(p => {
      const categoryMatch = activeCategory === 'All' || p.category === activeCategory;
      const brandMatch = activeBrand.length === 0 || activeBrand.includes(p.brand);
      const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return categoryMatch && brandMatch && searchMatch;
    }).sort((a, b) => {
      if (sortBy === 'Price Low-High') return a.price - b.price;
      if (sortBy === 'Price High-Low') return b.price - a.price;
      if (sortBy === 'Rating') return b.rating - a.rating;
      return 0; // Featured
    });
  }, [activeCategory, activeBrand, searchQuery, sortBy]);

  const toggleBrand = (brand: string) => {
    setActiveBrand(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]);
  };

  return (
    <div className="bg-primary min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-text-muted mb-8 uppercase">
          <a href="/" className="hover:text-accent transition-colors">Home</a>
          <span className="opacity-30">/</span>
          <span className="text-white">Shop</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-28 space-y-10">
              {/* Category */}
              <div>
                <h4 className="font-display font-bold text-lg mb-6 border-b border-white/5 pb-2">Category</h4>
                <div className="flex flex-col gap-4">
                  {categories.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`text-sm flex items-center justify-between text-left transition-all ${
                        activeCategory === cat ? 'text-accent font-bold pl-2' : 'text-text-muted hover:text-white'
                      }`}
                    >
                      {cat}
                      {activeCategory === cat && <div className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(0,229,255,1)]"></div>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand Filters */}
              <div>
                <h4 className="font-display font-bold text-lg mb-6 border-b border-white/5 pb-2">Brand</h4>
                <div className="grid grid-cols-1 gap-3">
                  {brands.map(brand => (
                    <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                      <div 
                        onClick={() => toggleBrand(brand)}
                        className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                          activeBrand.includes(brand) ? 'bg-accent border-accent text-primary' : 'border-white/20 group-hover:border-accent/40'
                        }`}
                      >
                        {activeBrand.includes(brand) && <div className="w-2.5 h-2.5 bg-primary rounded-sm"></div>}
                      </div>
                      <span className={`text-sm ${activeBrand.includes(brand) ? 'text-white' : 'text-text-muted'}`}>{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Placeholder */}
              <div>
                 <h4 className="font-display font-bold text-lg mb-6 border-b border-white/5 pb-2">Price Range</h4>
                 <div className="flex flex-col gap-4">
                    <div className="h-1.5 bg-surface rounded-full relative">
                       <div className="absolute left-[10%] right-[30%] top-0 bottom-0 bg-accent rounded-full"></div>
                       <div className="absolute left-[10%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg"></div>
                       <div className="absolute right-[30%] top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg"></div>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono text-text-muted">
                        <span>R 0</span>
                        <span>R 50,000</span>
                    </div>
                 </div>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-grow">
            {/* Top Bar Actions */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 bg-surface/30 p-6 rounded-[32px] border border-white/5">
              <div className="w-full md:w-auto relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted group-focus-within:text-accent" />
                <input 
                  type="text" 
                  placeholder="Search gear..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-primary/50 border border-white/10 rounded-full pl-12 pr-6 py-3 w-full md:w-80 focus:outline-none focus:border-accent/50 text-sm"
                />
              </div>

              <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                <span className="text-xs text-text-muted font-bold tracking-widest hidden md:block">
                  {filteredProducts.length} PRODUCTS
                </span>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <select 
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none bg-primary/50 border border-white/10 rounded-full pl-6 pr-12 py-3 text-sm focus:outline-none focus:border-accent/50 cursor-pointer"
                    >
                      <option>Featured</option>
                      <option>Price Low-High</option>
                      <option>Price High-Low</option>
                      <option>Rating</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-accent pointer-events-none" />
                  </div>
                  <button 
                    onClick={() => setIsMobileFilterOpen(true)}
                    className="lg:hidden w-12 h-12 rounded-full glass flex items-center justify-center text-accent"
                  >
                    <SlidersHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <AnimatePresence mode="wait">
              {filteredProducts.length > 0 ? (
                <motion.div 
                  key="grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
                >
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center mb-6">
                    <Search className="w-10 h-10 text-accent/20" />
                  </div>
                  <h3 className="text-2xl font-bold font-display mb-2">No matching gear found</h3>
                  <p className="text-text-muted max-w-xs">Try adjusting your filters or search terms.</p>
                  <button 
                    onClick={() => { setActiveCategory('All'); setActiveBrand([]); setSearchQuery(''); }}
                    className="mt-6 text-accent font-bold hover:underline"
                  >
                    Clear all filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Pagination Placeholder */}
            {filteredProducts.length > 0 && (
              <div className="mt-20 flex justify-center items-center gap-4">
                 <button className="w-12 h-12 rounded-xl glass flex items-center justify-center opacity-50 cursor-not-allowed">
                    <X className="w-5 h-5 rotate-45" />
                 </button>
                 <button className="w-12 h-12 rounded-xl bg-accent text-primary flex items-center justify-center font-bold">1</button>
                 <button className="w-12 h-12 rounded-xl glass flex items-center justify-center font-bold hover:bg-white/10">2</button>
                 <button className="w-12 h-12 rounded-xl glass flex items-center justify-center font-bold hover:bg-white/10">3</button>
                 <button className="w-12 h-12 rounded-xl glass flex items-center justify-center">
                    <ChevronDown className="w-5 h-5 -rotate-90" />
                 </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-primary/80 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-xs bg-surface z-[70] p-8 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-bold font-display">Filters</h3>
                <button onClick={() => setIsMobileFilterOpen(false)} className="w-10 h-10 rounded-full glass flex items-center justify-center">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Duplicate Filter Logic for Mobile */}
              <div className="space-y-12">
                 <div>
                    <h4 className="font-display font-bold text-lg mb-6 text-accent">Category</h4>
                    <div className="flex flex-wrap gap-2">
                       {categories.map(cat => (
                         <button 
                           key={cat}
                           onClick={() => setActiveCategory(cat)}
                           className={`px-4 py-2 rounded-full text-sm border transition-all ${
                             activeCategory === cat ? 'bg-accent border-accent text-primary font-bold' : 'border-white/10 text-text-muted'
                           }`}
                         >
                           {cat}
                         </button>
                       ))}
                    </div>
                 </div>

                 <div>
                    <h4 className="font-display font-bold text-lg mb-6 text-accent">Brand</h4>
                    <div className="grid grid-cols-2 gap-4">
                       {brands.map(brand => (
                         <button 
                           key={brand}
                           onClick={() => toggleBrand(brand)}
                           className={`px-4 py-2 rounded-xl text-xs border text-center transition-all ${
                             activeBrand.includes(brand) ? 'bg-white text-primary font-bold border-white' : 'border-white/10 text-text-muted hover:border-white/30'
                           }`}
                         >
                           {brand}
                         </button>
                       ))}
                    </div>
                 </div>

                 <button 
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full bg-highlight text-white py-5 rounded-2xl font-bold mt-10 shadow-lg shadow-highlight/40"
                 >
                   Apply Filters
                 </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
