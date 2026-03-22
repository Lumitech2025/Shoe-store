import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false); // To handle button feedback
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true); // Disable interaction
    
    try {
      // Connect to your Node/Express backend
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        // SUCCESS: Save credentials and clear any old state
        localStorage.setItem('token', data.token); 
        localStorage.setItem('isAdmin', 'true');
        navigate('/admin/dashboard');
      } else {
        // ERROR: Show backend-specific message (e.g., "Account not found")
        alert(data.message || "Unauthorized: Admin access only.");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("Network Error: Ensure your Backend is running on port 5000.");
    } finally {
      setIsLoading(false); // Re-enable interaction
    }
  };

  return (
    <div className="login-page">
      {/* The Blurred background is handled via CSS ::before */}
      <div className="login-card">
        <div className="login-header">
          <h2>SOLESTORE</h2>
          <p>ADMIN PORTAL</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="admin@solestore.ke" 
              autoComplete="email"
              required 
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="••••••••" 
              autoComplete="current-password"
              required 
            />
          </div>

          <button 
            type="submit" 
            className={`login-btn ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? "VERIFYING..." : "ENTER DASHBOARD"}
          </button>
        </form>

        <footer className="login-footer">
          <p>Protected by SoleStore Security</p>
          <small>Restricted Access</small>
        </footer>
      </div>
    </div>
  );
};

export default AdminLogin;