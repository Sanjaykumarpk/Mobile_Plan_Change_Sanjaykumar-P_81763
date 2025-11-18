import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export function OrderHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');
  const navigate = useNavigate();
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    if (!userId) {
      navigate('/login');
      return;
    }

    fetchOrders();

    // REFRESH ORDERS EVERY 5 SECONDS (cleaned up on unmount)
    const interval = setInterval(() => {
      fetchOrders();
    }, 5000);

    return () => {
      mountedRef.current = false;
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, token, navigate]);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8082/api/orders/user/${userId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!mountedRef.current) return;
      // accept response.data.orders or response.data
      setOrders(response.data?.orders || response.data || []);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching orders:', err);
      if (!mountedRef.current) return;
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    setLoading(true);
    fetchOrders();
  };

  const exportCSV = () => {
    if (!orders || orders.length === 0) {
      alert('No orders to export');
      return;
    }
    const headers = ['Plan Name', 'Order Date', 'Status', 'Amount', 'Transaction ID'];
    const rows = orders.map(o => [
      o.planName || 'Custom Plan',
      o.createdAt ? new Date(o.createdAt).toLocaleString() : '',
      o.status || o.orderStatus || 'PENDING',
      (o.totalAmount != null) ? Number(o.totalAmount).toFixed(2) : '0.00',
      o.paymentTransactionId || o.transactionId || 'N/A'
    ]);
    const csvContent =
      [headers, ...rows]
        .map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
        .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const filename = `orders_${new Date().toISOString().slice(0,19).replace(/[:T]/g, '-')}.csv`;
    a.setAttribute('download', filename);
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        Loading order history...
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: 1100,
      margin: '40px auto',
      padding: 0, // sticky header handles padding
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* Inline CSS for sticky header */}
      <style>{`
        .oh-sticky-header {
          position: sticky;
          top: 12px;
          z-index: 90;
          backdrop-filter: blur(3px);
          -webkit-backdrop-filter: blur(3px);
        }
        @media (max-width: 600px) {
          .oh-title { font-size: 20px; }
          .oh-actions { gap: 8px; }
          .oh-btn { padding: 8px 10px; font-size: 13px; }
        }
      `}</style>

      {/* Sticky header */}
      <div
        className="oh-sticky-header"
        style={{
          marginBottom: 18,
          background: 'linear-gradient(180deg, rgba(255,255,255,0.94), rgba(250,250,250,0.88))',
          borderRadius: 10,
          padding: '16px',
          boxShadow: '0 6px 20px rgba(12, 10, 30, 0.06)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px'
        }}
      >
        <h1 className="oh-title" style={{ fontSize: 28, margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
          📋 Order History & Tracking
        </h1>

        <div className="oh-actions" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {/* Back to Dashboard */}
          <button
            className="oh-btn"
            onClick={() => navigate('/dashboard')}
            style={{
              backgroundColor: '#6d468f',
              color: 'white',
              border: 'none',
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              boxShadow: '0 3px 6px rgba(0,0,0,0.12)'
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#7d56e0')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#6d468f')}
            aria-label="Back to Dashboard"
          >
            ← Back to Dashboard
          </button>

          {/* Manual Refresh */}
          <button
            className="oh-btn"
            onClick={handleRefresh}
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #ddd',
              padding: '10px 14px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
            aria-label="Refresh orders"
          >
            🔁 Refresh
          </button>

          {/* Export CSV */}
          <button
            className="oh-btn"
            onClick={exportCSV}
            style={{
              backgroundColor: '#f7f4fb',
              border: '1px solid rgba(125,86,224,0.12)',
              padding: '10px 14px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
            aria-label="Export orders to CSV"
          >
            ⤓ Export CSV
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: 18 }}>
        {orders.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            background: '#f0f0f0',
            borderRadius: 8
          }}>
            <p style={{ fontSize: 18, color: '#666' }}>No orders yet.</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              borderRadius: '8px',
              overflow: 'hidden'
            }}>
              <thead>
                <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
                  <th style={{ padding: '15px', textAlign: 'left', fontWeight: 'bold', color: '#333' }}>Plan Name</th>
                  <th style={{ padding: '15px', textAlign: 'left', fontWeight: 'bold', color: '#333' }}>Order Date</th>
                  <th style={{ padding: '15px', textAlign: 'center', fontWeight: 'bold', color: '#333' }}>Status</th>
                  <th style={{ padding: '15px', textAlign: 'right', fontWeight: 'bold', color: '#333' }}>Amount</th>
                  <th style={{ padding: '15px', textAlign: 'left', fontWeight: 'bold', color: '#333' }}>Transaction ID</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, idx) => (
                  <tr
                    key={idx}
                    style={{
                      borderBottom: '1px solid #eee',
                      backgroundColor: idx % 2 === 0 ? '#fafafa' : 'white'
                    }}
                  >
                    <td style={{ padding: '15px', color: '#333' }}>{order.planName || 'Custom Plan'}</td>
                    <td style={{ padding: '15px', color: '#555' }}>
                      {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : (order.orderDate ? new Date(order.orderDate).toLocaleDateString() : '')}
                    </td>
                    <td style={{ padding: '15px', textAlign: 'center' }}>
                      <span style={{
                        display: 'inline-block',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        backgroundColor: (order.status || order.orderStatus) === 'ACTIVATED'
                          ? '#d4edda'
                          : (order.status || order.orderStatus) === 'FAILED'
                            ? '#f8d7da'
                            : (order.status || order.orderStatus) === 'COMPLETED'
                              ? '#cfe2ff'
                              : '#fff3cd',
                        color: (order.status || order.orderStatus) === 'ACTIVATED'
                          ? '#155724'
                          : (order.status || order.orderStatus) === 'FAILED'
                            ? '#721c24'
                            : (order.status || order.orderStatus) === 'COMPLETED'
                              ? '#084298'
                              : '#856404'
                      }}>
                        {order.status || order.orderStatus || 'PENDING'}
                      </span>
                    </td>
                    <td style={{ padding: '15px', textAlign: 'right', fontWeight: 'bold', color: '#28a745' }}>
                      ₹{(order.totalAmount != null) ? Number(order.totalAmount).toFixed(2) : '0.00'}
                    </td>
                    <td style={{ padding: '15px', color: '#666', fontSize: '12px' }}>{order.paymentTransactionId || order.transactionId || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
