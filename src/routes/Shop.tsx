import React, { useState } from 'react';
import type { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { products } from '../mockData';
import { Search, SlidersHorizontal, X, Check, Star, ShoppingBag } from 'lucide-react';

interface ShopProps {
  cartItems: { [productId: string]: number };
  onAddToCart: (product: Product) => void;
}

export const Shop: React.FC<ShopProps> = ({ cartItems, onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Categories list derived from mockData
  const categories = ['All', 'Serums', 'Moisturizers', 'Cleansers', 'Protection'];

  // Filtering & Sorting Logic
  const filteredProducts = products
    .filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.subCategory.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // Default featured (mockData order)
    });

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen relative font-sans">
      {/* Background blobs */}
      <div className="organic-blob bg-[#D4E2C5] w-[500px] h-[500px] top-[-100px] right-[-150px]" />
      <div className="organic-blob bg-[#E5D3D3] w-[400px] h-[400px] bottom-[5%] left-[-150px] [animation-delay:3s]" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4 text-[#588157]">Lumina Apothecary</p>
          <h1 className="text-5xl md:text-6xl font-light text-[#344E41] mb-6 font-serif">Luxury Skincare</h1>
          <p className="max-w-xl mx-auto text-[#344E41]/75 font-light text-base leading-relaxed">
            Medical-grade home care formulations curated by our board-certified clinical providers to preserve and boost your treatments.
          </p>
        </div>

        {/* Filter bar controls */}
        <div className="glass p-6 rounded-[2rem] border border-[#588157]/15 mb-12 flex flex-col lg:flex-row gap-6 justify-between items-center shadow-sm">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2.5 justify-center w-full lg:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-[#344E41] text-[#F9F7F2]'
                    : 'bg-white/40 hover:bg-[#A3B18A]/20 text-[#344E41]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search & Sort */}
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto items-stretch sm:items-center">
            {/* Search Input */}
            <div className="relative flex-grow sm:w-64">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#344E41]/40" size={16} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-5 py-3 rounded-full bg-white/70 border border-[#588157]/20 focus:outline-none focus:border-[#344E41] focus:ring-1 focus:ring-[#344E41] text-sm text-[#344E41] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#344E41]/40 hover:text-[#344E41]"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Sort Selector */}
            <div className="relative flex items-center bg-white/70 border border-[#588157]/20 rounded-full px-4 py-3">
              <SlidersHorizontal className="text-[#344E41]/50 mr-2.5" size={16} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent focus:outline-none text-sm text-[#344E41] font-medium pr-2 cursor-pointer appearance-none"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 glass rounded-[2.5rem] p-10 border border-[#588157]/10">
            <h3 className="text-2xl font-serif text-[#344E41] mb-2 font-medium">No products found</h3>
            <p className="text-sm text-[#344E41]/60">Try adjusting your filters or search query.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                cartQuantity={cartItems[product.id] || 0}
                onAddToCart={onAddToCart}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#344E41]/35 backdrop-blur-md transition-opacity"
            onClick={() => setQuickViewProduct(null)}
          />

          {/* Modal Content */}
          <div className="relative glass border border-[#588157]/30 rounded-[3rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in p-6 md:p-10 flex flex-col md:flex-row gap-8 md:gap-12 bg-white/80">
            {/* Close Button */}
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-6 right-6 p-2 bg-[#F9F7F2]/80 hover:bg-[#A3B18A]/20 text-[#344E41] rounded-full transition shadow border border-[#588157]/10 z-10"
            >
              <X size={20} />
            </button>

            {/* Product Image Column */}
            <div className="w-full md:w-[45%] aspect-square rounded-[2rem] overflow-hidden bg-white/40 border border-[#588157]/15">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1556228578-0004125b2492?q=80&w=600&auto=format&fit=crop';
                }}
              />
            </div>

            {/* Product Info Column */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-block bg-[#344E41]/90 text-[#F9F7F2] text-[10px] font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-4">
                  {quickViewProduct.category}
                </span>

                <h2 className="text-4xl font-serif text-[#344E41] mb-2 font-medium leading-tight">
                  {quickViewProduct.name}
                </h2>
                <p className="text-sm text-[#588157] font-semibold tracking-wider uppercase mb-4">
                  {quickViewProduct.subCategory}
                </p>

                {/* Rating & Reviews */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill={i < Math.floor(quickViewProduct.rating) ? 'currentColor' : 'none'}
                        stroke="currentColor"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#344E41]/70">
                    {quickViewProduct.rating} ({quickViewProduct.reviewsCount} customer reviews)
                  </span>
                </div>

                <p className="text-[#344E41]/80 text-sm font-light leading-relaxed mb-6">
                  {quickViewProduct.description}
                </p>

                {/* Key Features List */}
                <div className="space-y-2.5 mb-8">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#344E41]">Key Benefits:</h4>
                  {quickViewProduct.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-[#344E41]/85">
                      <div className="bg-[#588157]/15 text-[#588157] rounded-full p-0.5 mt-0.5">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price & Action */}
              <div className="flex items-center justify-between pt-6 border-t border-[#588157]/15 mt-6">
                <span className="text-3xl font-serif font-light text-[#344E41]">
                  R{quickViewProduct.price}
                </span>
                
                <button
                  onClick={() => {
                    onAddToCart(quickViewProduct);
                  }}
                  className="btn-primary px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2"
                >
                  <ShoppingBag size={14} />
                  <span>
                    {cartItems[quickViewProduct.id] ? `In Cart (${cartItems[quickViewProduct.id]})` : 'Add to Cart'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
