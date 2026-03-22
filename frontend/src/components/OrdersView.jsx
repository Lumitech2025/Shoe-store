import React from 'react';
import { Search, Eye, Truck, CheckCircle, Clock, XCircle } from 'lucide-react';

const OrdersView = () => {
  const orderStats = [
    { label: 'Total Orders', value: '3,200', color: '#2563eb', percent: 75 },
    { label: 'Pending Orders', value: '49', color: '#ef4444', percent: 40 },
    { label: 'Completed Orders', value: '1,050', color: '#10b981', percent: 60 },
  ];

  const orders = [
    { id: '#12345', customer: 'John Doe', pickup: 'Nairobi', delivery: 'Mombasa', status: 'In-Transit', amount: '$150.00', eta: '3 hrs' },
    { id: '#12346', customer: 'Jane Smith', pickup: 'Nairobi', delivery: 'Kisumu', status: 'Delivered', amount: '$200.00', eta: 'Done' },
    { id: '#12347', customer: 'Robert P.', pickup: 'Thika', delivery: 'Nairobi', status: 'Pending', amount: '$300.00', eta: '-' },
  ];

  return (
    <div className="orders-container">
      {/* TIER 1: ORDER STATS */}
      <div className="orders-stats-grid">
        {orderStats.map((stat, i) => (
          <div key={i} className="order-stat-card" style={{ borderBottomColor: stat.color }}>
            <span className="card-label" style={{ color: stat.color }}>{stat.label}</span>
            <h2 className="card-value" style={{ margin: '10px 0' }}>{stat.value}</h2>
            <div className="progress-container">
              <div className="progress-fill" style={{ width: `${stat.percent}%`, background: stat.color }}></div>
            </div>
            <p className="target-text">{stat.percent}% of target achieved</p>
          </div>
        ))}
      </div>

      {/* TIER 3: TABLE */}
      <div className="table-card">
        <div className="showcase-header">
          <h3 className="font-bold text-lg">Order History</h3>
          <div className="search-container" style={{ width: '300px' }}>
            <Search size={16} className="search-icon-inside" />
            <input type="text" placeholder="Search Order ID..." style={{ padding: '8px 12px 8px 40px' }} />
          </div>
        </div>

        <table className="bazar-table">
          <thead style={{ background: '#f9fafb' }}>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Pickup</th>
              <th>Delivery</th>
              <th>Status</th>
              <th>ETA</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, i) => (
              <tr key={i}>
                <td className="font-bold text-blue-600">{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.pickup}</td>
                <td>{order.delivery}</td>
                <td>
                  <span className={`status-badge status-${order.status.toLowerCase().replace(' ', '-')}`}>
                    {order.status === 'In-Transit' && <Truck size={12} />}
                    {order.status === 'Delivered' && <CheckCircle size={12} />}
                    {order.status === 'Pending' && <Clock size={12} />}
                    {order.status}
                  </span>
                </td>
                <td>{order.eta}</td>
                <td className="font-bold">{order.amount}</td>
                <td>
                  <button className="flex items-center gap-1 text-blue-600 font-bold hover:underline">
                    <Eye size={14} /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersView;