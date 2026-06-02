import { Link } from 'react-router-dom';
import { Plus, Minus, Trash2, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';
import { useStore } from '../store/useStore';

export const FullCartPage = () => {
  const cart = useStore((state) => state.cart);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const cartSubtotal = useStore((state) => state.cartSubtotal());
  
  const shippingCost = cart.length > 0 ? 10.00 : 0;
  const total = cartSubtotal + shippingCost;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-surface-50 py-20 flex flex-col items-center justify-center">
        <div className="bg-white p-12 rounded-3xl shadow-sm border border-surface-200 text-center max-w-lg w-full mx-4">
          <div className="w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trash2 className="w-10 h-10 text-primary-500" />
          </div>
          <h2 className="text-3xl font-bold text-surface-900 mb-4">Your cart is empty</h2>
          <p className="text-surface-500 mb-8 text-lg">Looks like you haven't added any items to your cart yet.</p>
          <Link 
            to="/products"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-primary-600 rounded-xl hover:bg-primary-500 transition-colors shadow-lg shadow-primary-600/30"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center mb-8">
          <Link to="/products" className="text-surface-500 hover:text-primary-600 flex items-center transition-colors font-medium">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Continue Shopping
          </Link>
        </div>

        <h1 className="text-4xl font-bold text-surface-900 mb-10">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Left Column - Cart Items */}
          <div className="w-full lg:w-2/3 space-y-6">
            <div className="bg-white rounded-3xl border border-surface-200 overflow-hidden shadow-sm">
              {cart.map((item, index) => (
                <div 
                  key={item.id} 
                  className={`flex flex-col sm:flex-row p-6 gap-6 ${index !== cart.length - 1 ? 'border-b border-surface-100' : ''}`}
                >
                  {/* Image */}
                  <div className="w-full sm:w-32 h-32 flex-shrink-0 bg-white border border-surface-100 rounded-2xl p-3 flex items-center justify-center">
                    <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-4 sm:mb-0">
                      <div>
                        <h3 className="text-lg font-semibold text-surface-900 leading-tight mb-2 pr-4">{item.title}</h3>
                        <p className="text-sm text-surface-500 capitalize">{item.category}</p>
                      </div>
                      <p className="text-xl font-bold text-surface-900">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>

                    <div className="flex items-center justify-between mt-auto">
                      {/* Quantity Adjuster */}
                      <div className="flex items-center bg-surface-50 border border-surface-200 rounded-xl">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-3 text-surface-500 hover:text-surface-900 disabled:opacity-50 transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 font-medium text-surface-900 min-w-[2.5rem] text-center">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-3 text-surface-500 hover:text-surface-900 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-600 hover:bg-red-50 p-3 rounded-xl transition-colors flex items-center"
                      >
                        <Trash2 className="w-5 h-5 mr-2 sm:mr-0" />
                        <span className="sm:hidden font-medium">Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white rounded-3xl border border-surface-200 p-8 shadow-sm sticky top-24">
              <h2 className="text-2xl font-bold text-surface-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-surface-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-surface-900">${cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-surface-600">
                  <span>Shipping estimate</span>
                  <span className="font-medium text-surface-900">${shippingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-surface-600">
                  <span>Tax estimate</span>
                  <span className="font-medium text-surface-900">Calculated at checkout</span>
                </div>
                
                <div className="border-t border-surface-200 pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-surface-900">Total</span>
                    <span className="text-3xl font-bold text-surface-900">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button className="w-full py-4 px-6 bg-primary-600 hover:bg-primary-500 text-white text-lg font-bold rounded-xl transition-all duration-300 shadow-lg shadow-primary-600/30 hover:-translate-y-1 mb-6">
                Proceed to Checkout
              </button>

              {/* Trust Badges */}
              <div className="space-y-4">
                <div className="flex items-center text-surface-500">
                  <ShieldCheck className="w-5 h-5 mr-3 text-green-500" />
                  <span className="text-sm">Secure checkout with SSL encryption</span>
                </div>
                <div className="flex items-center text-surface-500">
                  <Truck className="w-5 h-5 mr-3 text-blue-500" />
                  <span className="text-sm">Free shipping on orders over $100</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
