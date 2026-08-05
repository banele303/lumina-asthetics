import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import type { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) => {
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 1500;
  const shippingCost = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 150;
  const total = subtotal + shippingCost;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#344E41]/30 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md glass border-l border-[#588157]/20 flex flex-col shadow-2xl h-full animate-slide-in">
          
          {/* Header */}
          <div className="px-6 py-6 border-b border-[#588157]/10 flex items-center justify-between">
            <h2 className="text-3xl font-serif text-[#344E41] flex items-center gap-3">
              <ShoppingCart size={24} />
              <span>Your Cart</span>
            </h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-[#A3B18A]/20 text-[#344E41] rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-[#A3B18A]/10 text-[#588157] rounded-full flex items-center justify-center mb-6">
                  <ShoppingCart size={32} />
                </div>
                <h3 className="text-2xl font-serif text-[#344E41] mb-2">Your cart is empty</h3>
                <p className="text-sm text-[#344E41]/60 max-w-xs mb-8">
                  Fill it with our premium medical-grade skincare products to enhance your daily glow.
                </p>
                <button
                  onClick={onClose}
                  className="btn-primary px-8 py-3 rounded-full text-xs uppercase tracking-widest"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.product.id} className="flex gap-4 p-4 rounded-2xl bg-white/50 border border-[#588157]/10">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-xl bg-white/40"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1556228578-0004125b2492?q=80&w=600&auto=format&fit=crop';
                    }}
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-serif text-lg font-medium text-[#344E41] leading-tight">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-[#344E41]/40 hover:text-red-600 transition-colors p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-xs text-[#588157] uppercase tracking-wider mt-0.5">
                        {item.product.category}
                      </p>
                    </div>

                    <div className="flex justify-between items-center mt-3">
                      <div className="flex items-center border border-[#588157]/20 rounded-full bg-white/80 overflow-hidden">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2.5 py-1 text-[#344E41] hover:bg-[#A3B18A]/20 transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-sm font-medium text-[#344E41]">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2.5 py-1 text-[#344E41] hover:bg-[#A3B18A]/20 transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-lg font-serif font-medium text-[#344E41]">
                        R{item.product.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer (Total & Checkout) */}
          {cartItems.length > 0 && (
            <div className="border-t border-[#588157]/10 px-6 py-6 bg-white/40 space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#344E41]/80">
                  <span>Subtotal</span>
                  <span className="font-medium">R{subtotal}</span>
                </div>
                
                <div className="flex justify-between text-[#344E41]/80">
                  <span>Shipping</span>
                  <span>{shippingCost === 0 ? 'Free' : `R${shippingCost}`}</span>
                </div>

                {subtotal < freeShippingThreshold && (
                  <p className="text-xs text-[#588157] italic">
                    Add <span className="font-semibold">R{freeShippingThreshold - subtotal}</span> more for free shipping!
                  </p>
                )}
              </div>

              <div className="flex justify-between text-2xl font-serif text-[#344E41] pt-3 border-t border-[#588157]/10">
                <span>Total</span>
                <span className="font-semibold">R{total}</span>
              </div>

              <button
                onClick={onCheckout}
                className="w-full btn-primary py-4 rounded-full text-xs uppercase tracking-[0.15em] font-medium flex justify-center items-center gap-2 mt-4"
              >
                <span>Proceed to Checkout</span>
              </button>

              <button
                onClick={onClose}
                className="w-full text-center text-[#588157] hover:text-[#344E41] text-xs uppercase tracking-widest font-medium py-1 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
