import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      cart: [],
      isMiniCartOpen: false,

      // Cart Actions
      toggleMiniCart: () => set((state) => ({ isMiniCartOpen: !state.isMiniCartOpen })),
      setMiniCartOpen: (isOpen) => set({ isMiniCartOpen: isOpen }),
      
      addToCart: (product) => set((state) => {
        const existingItem = state.cart.find(item => item.id === product.id);
        if (existingItem) {
          return {
            cart: state.cart.map(item =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            )
          };
        }
        return { cart: [...state.cart, { ...product, quantity: 1 }] };
      }),

      removeFromCart: (productId) => set((state) => ({
        cart: state.cart.filter(item => item.id !== productId)
      })),

      updateQuantity: (productId, delta) => set((state) => ({
        cart: state.cart.map(item => {
          if (item.id === productId) {
            const newQuantity = item.quantity + delta;
            return { ...item, quantity: Math.max(1, newQuantity) };
          }
          return item;
        })
      })),

      clearCart: () => set({ cart: [] }),

      // Selectors
      cartItemsCount: () => get().cart.reduce((total, item) => total + item.quantity, 0),
      cartSubtotal: () => get().cart.reduce((total, item) => total + (item.price * item.quantity), 0),
    }),
    {
      name: 'ecommerce-cart-storage',
      partialize: (state) => ({ cart: state.cart }), // Only persist cart
    }
  )
);
