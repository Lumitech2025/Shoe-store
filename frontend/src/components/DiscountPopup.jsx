import React, { useState, useEffect } from 'react';

const DiscountPopup = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 60000); // 60,000ms = 1 minute

    return () => clearTimeout(timer); // Cleanup timer if they leave early
  }, []);

  if (!isVisible) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={() => setIsVisible(false)}>×</button>
        <h2>🎁 Unlock 20% Off!</h2>
        <p>Sign up now to get exclusive discounts and early access to drops.</p>
        <button className="auth-btn">Join Now</button>
      </div>
    </div>
  );
};

export default DiscountPopup;