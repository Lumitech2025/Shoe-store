import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../services/mockData';
import ProductCard from '../components/ProductCard';

const CollectionRow = ({ title, tag, subtitle }) => {
  const filtered = products.filter(p => p.collection === tag);

  return (
    /* We use max-w-screen-2xl to prevent the grid from touching the screen edges */
    <section className="py-24 px-6 md:px-16 lg:px-24 max-w-[1600px] mx-auto">
      
      {/* Header: Vertical Rhythm is key here */}
      <div className="flex flex-col items-center text-center mb-20">
        <span className="text-gray-400 uppercase tracking-[0.4em] text-[10px] font-bold mb-4">
          Curated Collection
        </span>
        <h2 className="text-5xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter mb-6 leading-none">
          {title}
        </h2>
        {subtitle && (
          <p className="text-gray-500 text-lg md:text-xl font-medium max-w-2xl leading-relaxed mb-8">
            {subtitle}
          </p>
        )}
        <Link 
          to="/shop" 
          className="group relative inline-block font-black text-gray-900 uppercase text-xs tracking-[0.3em] pb-2 overflow-hidden"
        >
          View Collection
          <span className="absolute bottom-0 left-0 w-full h-[2px] bg-black transform translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></span>
        </Link>
      </div>

      {/* Grid: gap-x-8 for breathing room, gap-y-16 for hierarchy */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-20">
        {filtered?.slice(0, 4).map(p => (
          <div key={p._id || p.id} className="transition-transform duration-500 hover:-translate-y-2">
             <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
};

const Home = () => {
  return (
    /* Change the background to a soft neutral for a premium feel */
    <div className="bg-[#fcfcfc] min-h-screen">
      
      {/* - We use space-y-40 (160px) to separate the sections.
         - The pt-60 clears the fixed header and gives a "Grand Entrance" feel.
      */}
      <div className="pt-60 space-y-40 pb-40">
        
        <CollectionRow 
          title="Best Sellers" 
          tag="best-seller" 
          subtitle="Top performance footwear, curated for the streets and the gym."
        />
        
        <div className="border-t border-gray-100 mx-24"></div>

        <CollectionRow 
          title="Official Selection" 
          tag="official" 
          subtitle="Precision craftsmanship meets executive style for your daily rotation."
        />

        <div className="border-t border-gray-100 mx-24"></div>
        
        <CollectionRow 
          title="Sporty Performance" 
          tag="sporty" 
          subtitle="Engineered for durability. Designed for those who never stop moving."
        />
      </div>

      {/* Call to Action Section */}
      <div className="w-full bg-white py-32 flex flex-col items-center text-center px-4 border-t border-gray-100">
         <h3 className="text-4xl md:text-5xl font-black text-gray-900 mb-12 tracking-tighter uppercase">
           Explore the full range
         </h3>
         <Link 
            to="/shop" 
            className="bg-black text-white px-16 py-6 font-bold hover:bg-gray-800 transition-all uppercase text-sm tracking-[0.2em] shadow-2xl"
         >
            Shop Full Catalog
         </Link>
      </div>
    </div>
  );
};

export default Home;