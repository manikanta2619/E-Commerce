import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';

export const MiniCart = () => {
  const isMiniCartOpen = useStore((state) => state.isMiniCartOpen);
  const toggleMiniCart = useStore((state) => state.toggleMiniCart);
  const cart = useStore((state) => state.cart);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const cartSubtotal = useStore((state) => state.cartSubtotal());
  const navigate = useNavigate();

  if (!isMiniCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-surface-900/50 backdrop-blur-sm z-50 animate-fade-in"
        onClick={toggleMiniCart}
      />
      
      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-in-out translate-x-0">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-surface-100">
          <h2 className="text-xl font-bold text-surface-900">Your Cart</h2>
          <button 
            onClick={toggleMiniCart}
            className="p-2 text-surface-400 hover:text-surface-900 transition-colors rounded-full hover:bg-surface-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-surface-500 space-y-4">
              <div className="w-16 h-16 bg-surface-100 rounded-full flex items-center justify-center">
                <Trash2 className="w-8 h-8 text-surface-400" />
              </div>
              <p className="text-lg font-medium">Your cart is empty.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex space-x-4 animate-fade-in">
                <div className="w-20 h-20 rounded-lg border border-surface-200 p-2 flex-shrink-0 bg-white">
                  <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-surface-900 truncate">{item.title}</h3>
                    <p className="text-sm text-surface-500 mt-1">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-surface-200 rounded-md">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 text-surface-500 hover:text-surface-900 disabled:opacity-50"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-3 text-sm font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 text-surface-500 hover:text-surface-900"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-surface-100 bg-surface-50">
          <div className="flex justify-between items-center mb-6">
            <span className="text-surface-600 font-medium">Subtotal</span>
            <span className="text-xl font-bold text-surface-900">${cartSubtotal.toFixed(2)}</span>
          </div>
          <div className="space-y-3">
            <button 
              className="w-full py-3 px-4 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow"
              disabled={cart.length === 0}
            >
              Checkout
            </button>
            <button 
              className="w-full py-3 px-4 bg-white border border-surface-200 hover:bg-surface-50 text-surface-900 font-medium rounded-lg transition-colors shadow-sm"
              onClick={() => {
                toggleMiniCart();
                navigate('/cart');
              }}
            >
              View Cart
            </button>
          </div>
        </div>

      </div>
    </>
  );
};
