import React, { createContext, useContext, useState, useEffect } from 'react';
import { createRootRoute, createRoute, createRouter, Outlet } from '@tanstack/react-router';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { Home } from './routes/Home';
import { Shop } from './routes/Shop';
import { Book } from './routes/Book';
import type { Product, CartItem } from './types';
import { products } from './mockData';
import { Logo } from './components/Logo';

// ==========================================
// 1. CART STATE MANAGEMENT (REACT CONTEXT)
// ==========================================

interface CartContextType {
  cart: { [productId: string]: number };
  cartItemsList: CartItem[];
  cartCount: number;
  addToCart: (product: Product) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<{ [productId: string]: number }>(() => {
    const saved = localStorage.getItem('lumina_cart');
    return saved ? JSON.parse(saved) : {};
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('lumina_cart', JSON.stringify(cart));
  }, [cart]);

  // Map flat ID list back to full Product details
  const cartItemsList: CartItem[] = Object.keys(cart)
    .map((id) => {
      const product = products.find((p) => p.id === id);
      return product ? { product, quantity: cart[id] } : null;
    })
    .filter((item): item is CartItem => item !== null);

  const cartCount = Object.values(cart).reduce((sum, q) => sum + q, 0);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const current = prev[product.id] || 0;
      return { ...prev, [product.id]: current + 1 };
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setCart((prev) => ({ ...prev, [productId]: quantity }));
  };

  const removeItem = (productId: string) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  };

  const clearCart = () => {
    setCart({});
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartItemsList,
        cartCount,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// ==========================================
// 2. ROOT LAYOUT COMPONENT
// ==========================================

const RootComponent: React.FC = () => {
  const { cartCount, isCartOpen, setIsCartOpen, cartItemsList, updateQuantity, removeItem, clearCart } = useCart();

  const handleCheckout = () => {
    alert('Thank you for your purchase! This is a demonstration check-out. Your order is processed.');
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F9F7F2]">
      {/* Navigation */}
      <Navbar cartCount={cartCount} onCartOpen={() => setIsCartOpen(true)} />

      {/* Pages Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItemsList}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
      />

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/27820000000?text=Hi%20Lumina%20Aesthetics,%20I'd%20like%20to%20inquire%20about%20booking%20a%20treatment."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl transition duration-300 hover:scale-110 flex items-center justify-center group hover:bg-[#128C7E]"
        title="Chat on WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping group-hover:hidden" />
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="w-6 h-6 relative z-10">
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
        </svg>
      </a>

      {/* Footer & Contact */}
      <footer id="contact" className="bg-[#344E41] text-[#F9F7F2] py-24 px-6 relative z-10 border-t border-[#F9F7F2]/10 font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="md:col-span-2">
            <Logo className="mb-6" />
            <p className="text-[#F9F7F2]/65 font-light leading-relaxed max-w-sm text-sm">
              123 Aesthetic Ave, Suite 100<br />
              Beverly Hills, CA 90210<br /><br />
              hello@lumina.com<br />
              (310) 555-0192
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 border border-[#F9F7F2]/20 rounded-full flex items-center justify-center hover:bg-[#F9F7F2]/10 transition text-sm font-serif">f</a>
              <a href="#" className="w-10 h-10 border border-[#F9F7F2]/20 rounded-full flex items-center justify-center hover:bg-[#F9F7F2]/10 transition text-sm font-serif">in</a>
              <a href="#" className="w-10 h-10 border border-[#F9F7F2]/20 rounded-full flex items-center justify-center hover:bg-[#F9F7F2]/10 transition text-sm font-serif">ig</a>
            </div>
          </div>
          <div>
            <h4 className="text-sm mb-4 font-semibold uppercase tracking-widest text-[#A3B18A]">Hours</h4>
            <p className="text-[#F9F7F2]/65 font-light leading-relaxed text-sm">
              Monday - Friday: 9am - 7pm<br />
              Saturday: 10am - 5pm<br />
              Sunday: Closed
            </p>
          </div>
          <div>
            <h4 className="text-sm mb-4 font-semibold uppercase tracking-widest text-[#A3B18A]">Newsletter</h4>
            <p className="text-[#F9F7F2]/65 font-light mb-4 text-sm">Join for exclusive offers and skincare tips.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }} className="flex gap-2">
              <input
                required
                type="email"
                placeholder="Email Address"
                className="bg-transparent border-b border-[#F9F7F2]/30 focus:outline-none focus:border-[#A3B18A] py-2 w-full text-sm text-[#F9F7F2]"
              />
              <button type="submit" className="text-[#A3B18A] hover:text-white transition text-2xl">→</button>
            </form>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#F9F7F2]/10 flex flex-col md:flex-row justify-between items-center text-xs text-[#F9F7F2]/40 gap-4">
          <p>© 2026 Lumina Aesthetics. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#A3B18A] transition">Privacy Policy</a>
            <a href="#" className="hover:text-[#A3B18A] transition">Terms of Service</a>
            <a href="#" className="hover:text-[#A3B18A] transition">Accessibility</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

// ==========================================
// 3. ROUTE DEFINITIONS & TREE
// ==========================================

const rootRoute = createRootRoute({
  component: () => (
    <CartProvider>
      <RootComponent />
    </CartProvider>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const shopRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/shop',
  component: () => {
    const { cart, addToCart } = useCart();
    return <Shop cartItems={cart} onAddToCart={addToCart} />;
  },
});

const bookRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/book',
  validateSearch: (search: Record<string, unknown>) => {
    return {
      service: (search.service as string) || undefined,
    };
  },
  component: Book,
});

// Build route tree
const routeTree = rootRoute.addChildren([indexRoute, shopRoute, bookRoute]);

// Create type-safe router
export const router = createRouter({ routeTree });

// Register router types for type safety in TanStack Router
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
