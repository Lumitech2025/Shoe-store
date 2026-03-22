import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Signup from "./pages/Signup"; 
import AdminLogin from "./pages/AdminLogin"; // Create this file next
import Dashboard from "./pages/AdminDashboard"; // Create this file next
import DiscountPopup from "./components/DiscountPopup";
import Categories from './components/Categories';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* 🏠 THE CUSTOMER STOREFRONT (Shows Nav, Hero, Footer) */}
          <Route path="/" element={
            <>
              <Nav />
              <Hero />
              <Categories />
              <main className="content">
                <Home />
              </main>
              <DiscountPopup />
              <Footer />
            </>
          } />

          {/* 👤 THE SIGNUP PAGE */}
          <Route path="/signup" element={
            <>
              <Nav />
              <div style={{ marginTop: '180px' }}><Signup /></div>
              <Footer />
            </>
          } />

          {/* 🔐 THE ADMIN PORTAL (Clean - No Nav/Hero/Footer) */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          
        </Routes>
      </div>
    </Router>
  );
}

export default App;