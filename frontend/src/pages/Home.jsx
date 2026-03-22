import React from 'react';
import { products } from '../services/mockData';
import ProductCard from '../components/ProductCard';


const CollectionRow = ({ title, tag }) => {
  const filtered = products.filter(p => p.collection === tag);
  return (
    <div className="collection-row">
      <div className="collection-header">
        <h2>{title}</h2>
        <button className="view-all-btn">View All</button>
      </div>
      <div className="product-grid">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
};

const Home = () => {
  return (
    <div className="home-wrapper">
      <CollectionRow title=" Best Sellers" tag="best-seller" />
      <CollectionRow title=" Official Collection" tag="official" />
      <CollectionRow title=" Sporty Performance" tag="sporty" />
      {/* Add more tags as your database grows: Men, Ladies, Kids */}
    </div>
  );
};

export default Home;