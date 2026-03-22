// src/components/Nav.jsx
import React from 'react';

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
          <li>NEW ARRIVALS</li>
          <li>MEN</li>
          <li>WOMEN</li>
          <li>KIDS</li>
          <li>SALE</li>
        </ul>
      </nav>
    </header>
  );
};


export default Nav;