import React from 'react';
import { 
  LayoutDashboard, ShoppingBag, Users, ShieldCheck, 
  Settings, Package, ListOrdered, Archive, LogOut,
  Search, Bell, ChevronDown, Calendar, TrendingUp 
} from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './AdminDashboard.css';

// --- HELPER COMPONENTS ---
const StatCard = ({ title, value, trend, color }) => (
  <div className="stat-card">
    <div className="card-top">
      <span className="card-label">{title}</span>
      <div className="card-trend">
        <TrendingUp size={14} />
        <span>{trend}%</span>
      </div>
    </div>
    <h2 className="card-value">{value}</h2>
    <div className="sparkline-box">
      <div style={{ 
        height: '30%', 
        width: '100%', 
        background: `linear-gradient(to top, transparent, ${color}20)`, 
        borderBottom: `2px solid ${color}`, 
        borderRadius: '2px' 
      }}></div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, active: true },
    { label: 'Orders', icon: ListOrdered },
    { label: 'Products', icon: ShoppingBag },
    { label: 'Inventory', icon: Archive },
    { label: 'Customer', icon: Users },
    { label: 'Manage User', icon: ShieldCheck },
    { label: 'Settings', icon: Settings },
  ];

  const contacts = [
    { name: 'Abir Mahmud', count: 2, img: 'https://i.pravatar.cc/150?u=abir' },
    { name: 'Jessia Pio', count: null, img: 'https://i.pravatar.cc/150?u=jessia' },
    { name: 'Handal Kawa', count: 1, img: 'https://i.pravatar.cc/150?u=handal' },
    { name: 'Levrino', count: null, img: 'https://i.pravatar.cc/150?u=lev' },
  ];

  const salesData = [
    { name: 'Jan', sales: 400, earnings: 240 },
    { name: 'Mar', sales: 600, earnings: 300 },
    { name: 'Jun', sales: 900, earnings: 700 },
    { name: 'Sep', sales: 500, earnings: 400 },
    { name: 'Dec', sales: 700, earnings: 550 },
  ];

  return (
    <div className="admin-layout-wrapper" style={{ display: 'flex', minHeight: '100vh', background: '#f8f9fa' }}>
      
      {/* 1. SIDEBAR */}
      <aside className="bazar-sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo-box" style={{ background: '#2563eb', padding: '6px', borderRadius: '8px' }}>
             <ShoppingBag size={18} color="#ffffff" />
          </div>
          <span className="brand-name">Bazar</span>
        </div>

        <p className="sidebar-label">Menu</p>
        <nav className="menu-list">
          {menuItems.map((item, i) => (
            <button key={i} className={`menu-item ${item.active ? 'active' : ''}`}>
              <item.icon size={18} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <p className="sidebar-label">Message</p>
        <div className="contact-list" style={{ flex: 1 }}>
          {contacts.map((contact, i) => (
            <div key={i} className="contact-item">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src={contact.img} alt="" className="contact-avatar" />
                <span className="contact-name">{contact.name}</span>
              </div>
              {contact.count && <span className="msg-count">{contact.count}</span>}
            </div>
          ))}
          <button className="view-all-btn">View All Contacts</button>
        </div>

        <div className="logout-section">
          <button className="logout-btn">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* 2. MAIN AREA */}
      <main className="main-content" style={{ flex: 1, padding: '24px 40px' }}>
        
        {/* HEADER TIER 1 */}
        <header className="top-header">
          <div className="search-container">
            <Search size={18} className="search-icon-inside" />
            <input type="text" placeholder="Search Anythings..." />
          </div>

          <div className="header-right">
            <div className="notification-bell">
              <Bell size={20} color="#6b7280" />
              <span className="bell-dot"></span>
            </div>
            <div className="balance-widget">
              <span className="balance-label">Your Balance</span>
              <span className="balance-amount">$1,365</span>
            </div>
            <div className="profile-pill">
              <img src="https://i.pravatar.cc/150?u=collins" alt="User" className="profile-img" />
              <span className="profile-name">Collins Admin</span>
              <ChevronDown size={16} className="chevron-down" />
            </div>
          </div>
        </header>

        {/* DASHBOARD CONTENT */}
        <div className="dashboard-content">
          
          {/* TIER 2: SUBHEADER */}
          <div className="dashboard-subheader">
            <div className="title-group">
              <h1>Dashboard</h1>
              <p>Here is the summary of overall data</p>
            </div>
            <button className="date-pill">
              <Calendar size={18} className="date-icon" />
              <span>August 2024</span>
            </button>
          </div>

          {/* TIER 3: STATS CARDS */}
          <div className="stats-grid">
            <StatCard title="Total Visitor" value="$45,987" trend="12.87" color="#2563eb" />
            <StatCard title="Total Products" value="$632,235" trend="85.23" color="#06b6d4" />
            <StatCard title="Total Product Views" value="$25,987" trend="90.89" color="#10b981" />
            <StatCard title="Average Orders" value="$19,214" trend="21.12" color="#db2777" />
          </div>

          {/* TIER 4: ANALYTICAL ROW */}
          <div className="analytical-grid">
            <div className="chart-card">
              <div className="showcase-header">
                <h3 className="font-bold text-lg">Product Sales</h3>
                <select className="text-sm bg-gray-50 border-none rounded-md px-2 py-1 outline-none">
                  <option>All Category</option>
                </select>
              </div>
              <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={salesData}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
                    <Tooltip />
                    <Area type="monotone" dataKey="sales" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                    <Area type="monotone" dataKey="earnings" stroke="#f59e0b" strokeWidth={3} fill="transparent" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="product-showcase-card">
              <div className="showcase-header">
                <h3 className="font-bold text-lg">Traffic Source</h3>
                <div className="msg-count">Live</div>
              </div>
              
              <div className="traffic-list" style={{ width: '100%', marginTop: '10px' }}>
                {[
                  { label: 'WhatsApp', value: '38%', color: '#25D366' },
                  { label: 'Facebook', value: '22%', color: '#1877F2' },
                  { label: 'Instagram', value: '18%', color: '#E4405F' },
                  { label: 'TikTok', value: '12%', color: '#000000' },
                ].map((source, i) => (
                  <div key={i} className="traffic-item" style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: source.color }}></div>
                      <span className="text-sm text-gray-600">{source.label}</span>
                    </div>
                    <span className="text-sm font-bold">{source.value}</span>
                  </div>
                ))}
              </div>

              {/* Minimal Circle Progress Placeholder */}
              <div style={{ marginTop: '20px', width: '100px', height: '100px', borderRadius: '50%', border: '10px solid #f3f4f6', borderTopColor: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="text-xs font-bold">75%</span>
              </div>
            </div>
          </div>

          {/* TIER 5: TOP SELLING TABLE & SHOE FOCUS */}
          <div className="final-grid">
            <div className="table-card">
              <div className="showcase-header">
                <h3 className="font-bold text-lg">Product Performance</h3>
                <button className="text-sm text-blue-600 font-semibold">View Reports</button>
              </div>
              <table className="bazar-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Quantity</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Vigo Kicks', price: '$76.89', cat: 'Men Shoes', qty: 128, amt: '$9,841' },
                    { name: 'Air Max Pro', price: '$89.00', cat: 'Sports', qty: 89, amt: '$7,921' },
                    { name: 'Slider Z', price: '$36.00', cat: 'Casual', qty: 214, amt: '$7,704' },
                  ].map((item, i) => (
                    <tr key={i}>
                      <td className="product-cell"><div className="table-img"></div>{item.name}</td>
                      <td>{item.price}</td>
                      <td>{item.cat}</td>
                      <td>{item.qty}</td>
                      <td className="font-bold">{item.amt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="product-showcase-card" style={{ background: '#f0f9ff' }}>
               <h3 className="font-bold text-lg self-start">Top Product</h3>
               <div className="shoe-circle-bg" style={{ background: '#ffffff', width: '160px', height: '160px' }}>
                  <img src="https://pngimg.com/uploads/running_shoes/running_shoes_PNG5823.png" alt="Nike" className="shoe-image-main" style={{ width: '200px' }} />
               </div>
               <div className="shoe-info">
                  <h3>Nike Air Max</h3>
                  <p className="text-blue-600">$120.00</p>
               </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;