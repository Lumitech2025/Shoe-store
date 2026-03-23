import React, { useState, useEffect } from 'react';

const slides = [
    {
    id: 2,
    name: "ULTRA BOOST 22",
    subtitle: "PERFORMANCE & COMFORT",
    img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=2074&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "CLASSIC NEW BALANCE",
    subtitle: "STREETWEAR ESSENTIALS",
    img: "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=2071&auto=format&fit=crop"
  }
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-container">
      {/* THE DYNAMIC BLURRED BACKGROUND LAYER */}
      <div 
        className="hero-bg-blur" 
        style={{ backgroundImage: `url(${slides[index].img})` }}
      ></div>

      <div className="hero-content-wrapper">
        <div className="hero-text">
          <span className="hero-tag">{slides[index].subtitle}</span>
          <h1>{slides[index].name}</h1>
          <p>Premium quality sneakers curated for the Kenyan lifestyle.</p>
          <div className="hero-actions">
            <button onClick={() => window.location.href='/shop'} className="btn-black">
              SHOP NOW
            </button>
            <button onClick={() => window.location.href='/shop'} className="btn-outline">
              VIEW COLLECTIONS
            </button>
          </div>
        </div>

        <div className="hero-main-image">
          <img 
            key={slides[index].id} 
            src={slides[index].img} 
            alt="Sneaker" 
            className="shoe-animation"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;