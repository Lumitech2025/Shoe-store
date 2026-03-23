import React from 'react';
import { ShoppingCart, Heart } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="group relative flex flex-col bg-white product-card">
      {/* Image Container: Clean & Sharp */}
      <div className="relative aspect-square overflow-hidden bg-[#f9f9f9]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Wishlist Icon */}
        <button className="absolute top-4 right-4 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white">
          <Heart size={18} className="text-gray-900" />
        </button>

        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
           <button className="w-full bg-black text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-800">
             Add to Cart
           </button>
        </div>
      </div>

      {/* Product Info: Balanced Typography */}
      <div className="flex flex-col py-6">
        <h3 className="text-[10px] text-gray-400 uppercase tracking-[0.3em] font-bold mb-2">
          {product.category}
        </h3>
        <h2 className="text-lg font-black text-gray-900 uppercase tracking-tighter mb-2 leading-tight">
          {product.name}
        </h2>
        
        <p className="text-xl font-black text-gray-900 price">
          KSh {product.price?.toLocaleString()}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;