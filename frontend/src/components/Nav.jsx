// src/components/Nav.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Nav = () => {
  return (
    <header className="main-header">
      {/* TIER 1: Announcement Bar (Repetition & Contrast) */}
      <div className="announcement-bar">
        <p>Free Delivery for Orders above Ksh 5,000 </p>
      </div>

      {/* TIER 2: Utility Bar (Alignment & Proximity) */}
      <div className="utility-bar">
        <div className="logo">SOLESTORE</div>
        <div className="search-container">
          <input type="text" placeholder="Search for your favorite kicks..." />
          <button className="search-btn"></button>
        </div>
        <div className="header-icons">
          <span className="icon"></span>
          <span className="icon cart-icon">
            <span className="badge"></span>
          </span>
        </div>
      </div>

      {/* TIER 3: Navigation Links (Balance) */}
      <nav className="bottom-nav">
        <ul>
          <li><Link to="/shop?filter=new" style={{ color: 'inherit', textDecoration: 'none' }}>NEW ARRIVALS</Link></li>
          <li><Link to="/shop?filter=men" style={{ color: 'inherit', textDecoration: 'none' }}>MEN</Link></li>
          <li><Link to="/shop?filter=women" style={{ color: 'inherit', textDecoration: 'none' }}>WOMEN</Link></li>
          <li><Link to="/shop" style={{ color: 'inherit', textDecoration: 'none' }}>SHOP</Link></li>
        </ul>
      </nav>
    </header>
  );
};


export default Nav;