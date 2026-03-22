const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        
        {/* BRAND & NEWSLETTER (The 'Lull' Principle) */}
        <div className="footer-section brand-info">
          <h2 className="footer-logo">SOLESTORE</h2>
          <p>Sign up to get the latest on sales, new releases and more.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Email Address" />
            <button>JOIN</button>
          </div>
        </div>

        {/* SHOP LINKS (Proximity) */}
        <div className="footer-section">
          <h3>SHOP</h3>
          <ul>
            <li>New Arrivals</li>
            <li>Men's Sneakers</li>
            <li>Women's Sneakers</li>
            <li>Sale</li>
          </ul>
        </div>

        {/* SUPPORT LINKS (Alignment) */}
        <div className="footer-section">
          <h3>SUPPORT</h3>
          <ul>
            <li>Order Status</li>
            <li>Shipping Policy</li>
            <li>Returns & Exchanges</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* CONTACT & TRUST (Local Identity) */}
        <div className="footer-section">
          <h3>CONNECT</h3>
          <p>Nairobi, Kenya</p>
          <p>+254 700 000 000</p>
          <div className="social-icons">
            <span></span> <span></span> <span></span>
          </div>
          <div className="payment-methods">
            <span className="mpesa-tag">M-PESA ACCEPTED</span>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 SoleStore Kenya. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;