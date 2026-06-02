import { Mail, MessageCircle, Share2, Globe } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-surface-900 border-t border-surface-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-primary-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-white">SwiftCart</span>
            </div>
            <p className="text-surface-400 text-sm leading-relaxed mb-6">
              Your one-stop destination for premium products. We bring you the best deals with unparalleled quality and design.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-surface-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="text-surface-400 hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="text-surface-400 hover:text-white transition-colors">
                <Share2 className="w-5 h-5" />
              </a>
              <a href="#" className="text-surface-400 hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Shop</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">All Products</a></li>
              <li><a href="#" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Electronics</a></li>
              <li><a href="#" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Jewelry</a></li>
              <li><a href="#" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Men's Clothing</a></li>
              <li><a href="#" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Women's Clothing</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Help Center</a></li>
              <li><a href="#" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-surface-400 hover:text-primary-400 text-sm transition-colors">Returns</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Newsletter</h3>
            <p className="text-surface-400 text-sm mb-4">Subscribe to get special offers, free giveaways, and updates.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-surface-800 text-white text-sm rounded-l-lg px-4 py-2 w-full focus:outline-none focus:ring-1 focus:ring-primary-500 border border-surface-700"
              />
              <button 
                type="submit" 
                className="bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-r-lg text-sm font-medium transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
          
        </div>
        
        <div className="border-t border-surface-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-surface-500 text-sm">© 2026 SwiftCart. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            {/* Placeholder payment icons */}
            <div className="w-8 h-5 bg-surface-800 rounded"></div>
            <div className="w-8 h-5 bg-surface-800 rounded"></div>
            <div className="w-8 h-5 bg-surface-800 rounded"></div>
          </div>
        </div>
      </div>
    </footer>
  );
};
