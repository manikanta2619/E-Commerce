import { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { useStore } from '../store/useStore';

export const ProductCard = ({ product }) => {
  const addToCart = useStore((state) => state.addToCart);
  const setMiniCartOpen = useStore((state) => state.setMiniCartOpen);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setIsAdded(true);
    setMiniCartOpen(true);
    
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <div className="group flex flex-col bg-white rounded-2xl border border-surface-200 overflow-hidden hover:shadow-xl hover:border-primary-200 transition-all duration-300">
      {/* Image Container */}
      <div className="relative aspect-square p-6 bg-white flex items-center justify-center overflow-hidden">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 ease-out"
        />
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-surface-100 text-surface-800 capitalize shadow-sm">
            {product.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1 border-t border-surface-100 bg-surface-50">
        <h3 className="text-surface-900 font-semibold line-clamp-2 min-h-[3rem] mb-2" title={product.title}>
          {product.title}
        </h3>
        
        <div className="flex items-center justify-between mt-auto pt-4">
          <span className="text-xl font-bold text-surface-900">
            ${product.price.toFixed(2)}
          </span>
          
          <button
            onClick={handleAddToCart}
            className={`
              flex items-center justify-center p-3 rounded-xl transition-all duration-300
              ${isAdded 
                ? 'bg-green-500 text-white shadow-lg shadow-green-500/30' 
                : 'bg-primary-600 hover:bg-primary-500 text-white shadow-lg shadow-primary-600/30 hover:-translate-y-1'
              }
            `}
            aria-label="Add to cart"
          >
            {isAdded ? <Check className="w-5 h-5 animate-pop-in" /> : <ShoppingCart className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};
