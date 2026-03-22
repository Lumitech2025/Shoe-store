import React from 'react';

const categoriesData = [
  {
    title: "MEN",
    subtitle: "Premium Oxfords & Boots",
    // Classic Brown Leather Boots/Oxfords
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070" 
  },
  {
    title: "LADIES",
    subtitle: "Elegant Heels & Flats",
    // Sophisticated Stiletto/Heel shot
    img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=2000" 
  },
  {
    title: "KIDS",
    subtitle: "Durable School & Play Shoes",
    // Bright, fun children's shoes
    img: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=2070" 
  }
];

const Categories = () => {
  return (
    <section className="mkurugenzi-categories">
      {categoriesData.map((cat, index) => (
        // Alignment Principle: Full-width grid for balanced visual weight
        <a href={cat.link} key={index} className="mkurugenzi-card">
          <div className="mkurugenzi-image-wrapper">
            <img src={cat.img} alt={cat.title} />
          </div>
          {/* Proximity Principle: Grouping text tightly with the visual choice */}
          <div className="mkurugenzi-info">
            <h2>{cat.title}</h2>
            <p>{cat.subtitle}</p>
          </div>
        </a>
      ))}
    </section>
  );
};

export default Categories;