import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useCart, Product } from '../context/CartContext';
import { motion } from 'motion/react';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass-glow rounded-3xl overflow-hidden group flex flex-col h-full"
    >
      {/* Image Wrapper */}
      <div className="relative aspect-[4/5] overflow-hidden bg-primary/50">
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        </Link>
        
        {/* Badges */}
        {product.discount && (
          <div className="absolute top-4 right-4 bg-highlight text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-highlight/40">
            {product.discount}
          </div>
        )}
        <button className="absolute top-4 left-4 p-2 rounded-full glass hover:text-red-500 transition-colors">
          <Heart className="w-4 h-4" />
        </button>

        {/* Brand Overlay */}
        <div className="absolute bottom-4 left-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-accent glass px-2 py-1 rounded bg-accent/20 border-accent/30">
            {product.brand}
          </span>
        </div>
      </div>

      {/* Info Section */}
      <div className="p-6 flex flex-col flex-grow">
        <Link to={`/product/${product.id}`} className="hover:text-accent transition-colors">
          <h3 className="font-display font-bold text-lg mb-1 line-clamp-1">{product.name}</h3>
        </Link>
        <p className="text-text-muted text-xs mb-3 font-mono">{product.specs}</p>
        
        <div className="flex items-center gap-2 mb-4">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-current' : 'fill-none opacity-30'}`} 
              />
            ))}
          </div>
          <span className="text-[10px] text-text-muted">({product.reviews})</span>
        </div>

        <div className="mt-auto flex items-end justify-between">
          <div className="flex flex-col">
            {product.oldPrice && (
              <span className="text-xs text-text-muted line-through font-mono">R {product.oldPrice.toLocaleString()}</span>
            )}
            <span className="text-xl font-bold font-mono text-white">R {product.price.toLocaleString()}</span>
          </div>
          
          <button 
            onClick={() => {
              addToCart(product);
              // Simple alert for now, could be a toast
              alert('✅ Added to cart!');
            }}
            className="w-10 h-10 rounded-full bg-accent text-primary flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg shadow-accent/20"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
