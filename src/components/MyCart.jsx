// src/components/MyCart.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./MyCart.css"; // make sure this file exists (paste the CSS I provided earlier)

export function MyCart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    fetchCartItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchCartItems = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8082/api/cart/user/${userId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCartItems(response.data || []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching cart:", error);
      setCartItems([]);
      setLoading(false);
    }
  };

  const handleRemoveItem = async (cartItemId) => {
    try {
      await axios.delete(`http://localhost:8082/api/cart/${cartItemId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
    } catch (error) {
      console.error("Error removing item:", error);
      alert("Failed to remove item");
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0), 0);
  };

  if (loading) {
    return (
      <div style={{ padding: "60px 20px", textAlign: "center" }}>
        <div className="mc-placeholder">Loading cart…</div>
      </div>
    );
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <div style={{ padding: "60px 20px", textAlign: "center" }}>
        <div className="mc-placeholder">
          <h2>Your cart is empty!</h2>
          <p className="small">Looks like you haven't added anything yet.</p>
          <div style={{ marginTop: 18 }}>
            <button
              className="mc-btn mc-btn-primary"
              onClick={() => navigate("/plans")}
              style={{ padding: "10px 18px" }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mc-wrapper" role="region" aria-label="My cart">
      <div className="mc-header">
        <div className="mc-icon">🛒</div>
        <h1 className="mc-title">My Cart</h1>
      </div>

      <div className="mc-grid">
        {/* Items */}
        <div className="mc-items" aria-live="polite">
          <table className="mc-table" role="table" aria-label="Cart items">
            <thead>
              <tr>
                <th className="mc-th left">Plan</th>
                <th className="mc-th center">Quantity</th>
                <th className="mc-th right">Price</th>
                <th className="mc-th right">Total</th>
                <th className="mc-th center">Action</th>
              </tr>
            </thead>

            <tbody>
              {cartItems.map((item) => {
                const price = Number(item.price) || 0;
                const qty = Number(item.quantity) || 0;
                return (
                  <tr className="mc-row" key={item.id}>
                    <td className="mc-td left">
                      <div className="mc-plan">
                        <div className="mc-plan-name">{item.planName || `Plan ${item.planId}`}</div>
                        <div className="mc-plan-meta small">
                          {item.description ? item.description : `${item.dataLimitMb || 0}MB • ${item.voiceMinutes || 0} min`}
                        </div>
                      </div>
                    </td>

                    <td className="mc-td center">{qty}</td>

                    <td className="mc-td right">
                      <div className="mc-price">₹{price.toFixed(2)}</div>
                    </td>

                    <td className="mc-td right">
                      <div className="mc-price">₹{(price * qty).toFixed(2)}</div>
                    </td>

                    <td className="mc-td center">
                      <button
                        className="mc-remove-btn"
                        onClick={() => {
                          if (window.confirm("Remove this item from cart?")) handleRemoveItem(item.id);
                        }}
                        aria-label={`Remove ${item.planName || item.id}`}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <aside className="mc-summary" aria-label="Cart summary">
          <div className="mc-summary-card">
            <h3>Cart Summary</h3>

            <div className="mc-summary-line">
              <span className="small">Items</span>
              <span className="small">{cartItems.length}</span>
            </div>

            <div className="mc-summary-line">
              <span className="small">Subtotal</span>
              <span className="small">₹{calculateTotal().toFixed(2)}</span>
            </div>

            {/* You can add tax/shipping rows here if needed */}
            <div className="mc-total" style={{ marginTop: 6 }}>
              <div className="mc-total-label">Total</div>
              <div className="mc-total-amount">₹{calculateTotal().toFixed(2)}</div>
            </div>

            <div className="mc-note">Secure checkout · 30-day plan returns</div>

            <div className="mc-summary-actions">
              <button
                className="mc-btn mc-btn-ghost"
                onClick={() => navigate("/plans")}
                aria-label="Continue shopping"
              >
                Continue Shopping
              </button>

              <button
                className="mc-btn mc-btn-primary"
                onClick={() => navigate("/checkout")}
                aria-label="Proceed to checkout"
              >
                Proceed to Checkout →
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
