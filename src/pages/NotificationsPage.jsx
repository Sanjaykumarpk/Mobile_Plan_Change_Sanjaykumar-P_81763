import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('userId');
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) {
      navigate('/login');
      return;
    }
    fetchNotifications();
  }, [userId, token, navigate]);

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8082/api/notifications/user/${userId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNotifications(response.data || []);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching notifications:', err);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        Loading notifications...
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: 900,
        margin: '40px auto',
        padding: 30,
        fontFamily: 'Arial, sans-serif'
      }}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h1 style={{ fontSize: 32, margin: 0 }}>🔔 Your Notifications</h1>

        {/* 🟢 Back to Dashboard button */}
        <button
          onClick={() => navigate('/dashboard')}
          style={{
            backgroundColor: '#6d468f',
            color: 'white',
            border: 'none',
            padding: '10px 18px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600',
            boxShadow: '0 3px 6px rgba(0,0,0,0.15)',
            transition: 'all 0.2s ease-in-out'
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = '#7d56e0')}
          onMouseOut={(e) => (e.target.style.backgroundColor = '#6d468f')}
        >
          ← Back to Dashboard
        </button>
      </div>

      {notifications.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '40px',
            background: '#f0f0f0',
            borderRadius: 8
          }}
        >
          <p style={{ fontSize: 18, color: '#666' }}>No notifications yet.</p>
        </div>
      ) : (
        <div>
          {notifications.map((notif, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor:
                  notif.type === 'EMAIL'
                    ? '#e3f2fd'
                    : notif.type === 'SMS'
                      ? '#fff3cd'
                      : '#f0f4c3',
                padding: '20px',
                marginBottom: '15px',
                borderRadius: '8px',
                borderLeft:
                  '5px solid ' +
                  (notif.type === 'EMAIL'
                    ? '#2196f3'
                    : notif.type === 'SMS'
                      ? '#ff9800'
                      : '#8bc34a'),
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'start'
                }}
              >
                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      margin: '0 0 8px 0',
                      color: '#333',
                      fontSize: '18px'
                    }}
                  >
                    {notif.title}
                  </h3>
                  <p
                    style={{
                      margin: '0 0 10px 0',
                      color: '#555',
                      fontSize: '15px',
                      lineHeight: '1.5'
                    }}
                  >
                    {notif.message}
                  </p>
                  <small
                    style={{
                      color: '#888',
                      fontSize: '12px'
                    }}
                  >
                    {notif.type} • {new Date(notif.timestamp).toLocaleString()}
                  </small>
                </div>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    backgroundColor:
                      notif.type === 'EMAIL'
                        ? '#2196f3'
                        : notif.type === 'SMS'
                          ? '#ff9800'
                          : '#8bc34a',
                    color: 'white',
                    marginLeft: '15px',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {notif.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
