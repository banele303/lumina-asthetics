import React from 'react';
import { Star, ShoppingBag, Eye } from 'lucide-react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  cartQuantity: number;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  cartQuantity,
  onAddToCart,
  onQuickView,
}) => {
  return (
    <div className="product-card group relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] glass p-5 hover:shadow-2xl transition duration-500 border border-[#588157]/20">
      
      {/* Badge & Quick View Hover Layer */}
      <div className="absolute top-8 left-8 z-20 flex flex-col gap-2">
        <span className="bg-[#344E41]/90 text-[#F9F7F2] text-[10px] font-medium uppercase tracking-widest px-3.5 py-1.5 rounded-full backdrop-blur-md">
          {product.category}
        </span>
      </div>

      {/* Image container */}
      <div className="relative aspect-square w-full rounded-[2rem] overflow-hidden bg-white/40 flex items-center justify-center mb-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          onError={(e) => {
            // Fallback for image loading error
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1556228578-0004125b2492?q=80&w=600&auto=format&fit=crop';
          }}
        />
        {/* Hover action layer */}
        <div className="absolute inset-0 bg-[#344E41]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={() => onQuickView(product)}
            className="w-12 h-12 bg-[#F9F7F2] hover:bg-[#A3B18A] text-[#344E41] hover:text-[#F9F7F2] rounded-full flex items-center justify-center shadow-lg transition transform translate-y-4 group-hover:translate-y-0 duration-300"
            title="Quick View"
          >
            <Eye size={20} />
          </button>
          <button
            onClick={() => onAddToCart(product)}
            className="w-12 h-12 bg-[#344E41] hover:bg-[#588157] text-[#F9F7F2] rounded-full flex items-center justify-center shadow-lg transition transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
            title="Add to Cart"
          >
            <ShoppingBag size={20} />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex-grow flex flex-col justify-between px-2 pb-2">
        <div>
          <div className="flex items-center gap-1.5 mb-2.5">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  className={i < Math.floor(product.rating) ? 'text-amber-500' : 'text-gray-300'}
                />
              ))}
            </div>
            <span className="text-xs text-[#344E41]/60 font-medium font-sans">
              {product.rating} ({product.reviewsCount})
            </span>
          </div>

          <h3 className="text-2xl font-serif text-[#344E41] mb-1 font-medium leading-tight group-hover:text-[#588157] transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-xs text-[#588157] tracking-wider uppercase mb-3.5">
            {product.subCategory}
          </p>
        </div>

        <div className="flex justify-between items-center mt-3 pt-3 border-t border-[#588157]/10">
          <span className="text-2xl font-light text-[#344E41] font-serif">
            R{product.price}
          </span>
          <button
            onClick={() => onAddToCart(product)}
            className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-widest transition duration-300 flex items-center gap-1.5 ${
              cartQuantity > 0
                ? 'bg-[#588157] text-[#F9F7F2]'
                : 'bg-[#344E41] hover:bg-[#588157] text-[#F9F7F2]'
            }`}
          >
            {cartQuantity > 0 ? (
              <>
                <ShoppingBag size={12} />
                <span>In Cart ({cartQuantity})</span>
              </>
            ) : (
              <span>Add +</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
