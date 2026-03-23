import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Signup from "./pages/Signup"; 
import AdminLogin from "./pages/AdminLogin"; 
import Dashboard from "./pages/AdminDashboard"; 
import DiscountPopup from "./components/DiscountPopup";
import Categories from './components/Categories';
import Shop from './pages/Shop';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Home Route */}
          <Route path="/" element={
            <>
              <Nav />
              <Hero />
              <Categories />
              <main className="content"><Home /></main>
              <DiscountPopup />
              <Footer />
            </>
          } />

          {/* Signup Route */}
          <Route path="/signup" element={
            <>
              <Nav />
              <div style={{ marginTop: '180px' }}><Signup /></div>
              <Footer />
            </>
          } />

          <Route path="/shop" element={
  <>
            <Nav />
            <div className="shop-page-wrapper" style={{ marginTop: '205px' }}>
              <Shop />
            </div>
            <Footer />
          </>
        } />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;