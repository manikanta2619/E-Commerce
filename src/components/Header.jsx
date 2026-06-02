import { Link } from 'react-router-dom';
import { ShoppingBag, Search, Menu } from 'lucide-react';
import { useStore } from '../store/useStore';

export const Header = () => {
  const toggleMiniCart = useStore((state) => state.toggleMiniCart);
  const cartItemsCount = useStore((state) => state.cartItemsCount());

  return (
    <header className="sticky top-0 z-50 glass-effect">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-xl flex items-center justify-center transform transition-transform hover:rotate-12">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-surface-900">SwiftCart</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-surface-600 hover:text-primary-600 font-medium transition-colors">Home</Link>
            <Link to="/products" className="text-surface-600 hover:text-primary-600 font-medium transition-colors">Products</Link>
            <Link to="/products" className="text-surface-600 hover:text-primary-600 font-medium transition-colors">Categories</Link>
            <Link to="/about" className="text-surface-600 hover:text-primary-600 font-medium transition-colors">About</Link>
          </nav>

          {/* Right Icons */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            <Link to="/products" className="text-surface-600 hover:text-primary-600 transition-colors p-2 hidden sm:block">
              <Search className="w-5 h-5" />
            </Link>
            
            <button 
              className="relative p-2 text-surface-600 hover:text-primary-600 transition-colors"
              onClick={toggleMiniCart}
            >
              <ShoppingBag className="w-6 h-6" />
              {cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-primary-600 rounded-full animate-pop-in">
                  {cartItemsCount}
                </span>
              )}
            </button>

            <button className="text-surface-600 p-2 md:hidden">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
