import React, { useState, useEffect } from 'react';
import { products } from '../services/mockData';
import ProductCard from '../components/ProductCard';
import { ChevronRight, LayoutGrid, Square, Grid3X3 } from 'lucide-react';

const Shop = () => {
  const [category, setCategory] = useState('All');
  const [filteredProducts, setFilteredProducts] = useState(products);
  
  // Toolbar States
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [viewColumns, setViewColumns] = useState(3); // 2, 3, or 4 columns

  const categories = ['All', 'Sandals', 'Heels', 'Boots', 'Flats', 'Sneakers', 'Official'];

  useEffect(() => {
    let filtered = products;
    if (category !== 'All') {
      filtered = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }
    setFilteredProducts(filtered);
    window.scrollTo(0, 0);
  }, [category]);

  return (
    <div className="bg-white min-h-screen">
      {/* 1. Header Banner */}
      <div className="shop-header-banner pt-60 pb-20 border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-[10%]">
          <div className="flex items-center gap-3 text-gray-700 text-sm font-bold uppercase tracking-[0.2em] mb-12">
            <span>Home</span> <ChevronRight size={14} strokeWidth={3} className="text-gray-400" /> <span>Shop</span>
            {category !== 'All' && (
              <> <ChevronRight size={14} strokeWidth={3} className="text-gray-400" /> <span className="text-black border-b-2 border-black">{category}</span></>
            )}
          </div>

          <div className="flex flex-col items-center text-center">
            <h1 className="text-6xl md:text-7xl font-black text-gray-900 uppercase tracking-tighter leading-tight">
              {category === 'All' ? 'Our Collection' : category}
            </h1>
            <div className="w-24 h-1 bg-black mt-8 mb-6"></div>
          </div>
        </div>
      </div>

      {/* 2. MAIN TOOLBAR */}
<div className="border-b border-gray-200 bg-white sticky top-[170px] z-30 py-6"> {/* Increased padding */}
  <div className="max-w-[1400px] mx-auto px-[10%] flex flex-wrap justify-between items-center gap-6">
    
    {/* Larger results text */}
    <div className="text-gray-900 font-extrabold uppercase text-sm tracking-[0.1em]">
      Showing 1–{Math.min(itemsPerPage, filteredProducts.length)} of {filteredProducts.length} results
    </div>

    <div className="flex items-center gap-10">
      {/* Show Count Selector - Bolder and larger */}
      <div className="flex items-center gap-4">
        <span className="text-xs font-black uppercase text-gray-400">Show:</span>
        {[12, 24, 36].map(num => (
          <button 
            key={num}
            onClick={() => setItemsPerPage(num)}
            className={`text-lg font-black transition-all ${
              itemsPerPage === num ? 'text-black border-b-2 border-black scale-110' : 'text-gray-300 hover:text-gray-500'
            }`}
          >
            {num}
          </button>
        ))}
      </div>

      {/* Column Switcher - Increased icon size */}
      <div className="hidden lg:flex items-center gap-5 border-l-2 pl-10 border-gray-100">
        <span className="text-xs font-black uppercase text-gray-400">View:</span>
        <button onClick={() => setViewColumns(2)} className={viewColumns === 2 ? 'text-black' : 'text-gray-300 hover:text-black'}>
          <Square size={24} strokeWidth={3} />
        </button>
        <button onClick={() => setViewColumns(3)} className={viewColumns === 3 ? 'text-black' : 'text-gray-300 hover:text-black'}>
          <LayoutGrid size={24} strokeWidth={3} />
        </button>
        <button onClick={() => setViewColumns(4)} className={viewColumns === 4 ? 'text-black' : 'text-gray-300 hover:text-black'}>
          <Grid3X3 size={24} strokeWidth={3} />
        </button>
      </div>
    </div>
  </div>
</div>

      {/* 3. Main Content */}
      <div className="max-w-[1400px] mx-auto px-[10%] py-16 flex flex-col md:flex-row gap-16">
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="sticky top-60">
            <h3 className="text-xl font-black uppercase border-b-4 border-black pb-2 mb-8 tracking-widest text-black">Categories</h3>
            <ul className="flex flex-col gap-5">
              {categories.map(cat => (
                <li 
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`cursor-pointer text-lg uppercase tracking-wide transition-all hover:pl-2 ${category === cat ? 'font-black text-black' : 'font-medium text-gray-400'}`}
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <main className="flex-1">
          {/* Dynamic Grid Columns based on viewColumns state */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${viewColumns} gap-x-8 gap-y-16`}>
            {filteredProducts.slice(0, itemsPerPage).map(product => (
              <ProductCard key={product._id || product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Shop;