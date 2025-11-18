import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import PaymentForm from "./PaymentForm";
import "./Checkout.css";

export function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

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
      const items = response.data || [];
      setCartItems(items);
      calculateTotal(items);
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = (items) => {
    const total = (items || []).reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
    setTotalAmount(total);
  };

  const handleProceedToPayment = async () => {
    try {
      setLoading(true);
      const orderResponse = await axios.post(
        `http://localhost:8082/api/orders/create?userId=${userId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (orderResponse?.data?.success) {
        setOrderId(orderResponse.data.orderId || orderResponse.data.id || null);
        setShowPaymentForm(true);
      } else {
        // fallback if API doesn't return `success` boolean
        setOrderId(orderResponse?.data?.orderId || orderResponse?.data?.id || null);
        setShowPaymentForm(true);
      }
    } catch (error) {
      console.error("Error creating order:", error);
      alert("Error creating order: " + (error?.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="co-loading">Loading cart...</div>;
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="co-empty">
        <div className="co-empty-card">
          <div className="co-empty-emoji">🛒</div>
          <h2>No items in your cart</h2>
          <p className="muted">Add plans, addons or custom plans to checkout faster.</p>
          <div className="co-empty-actions">
            <button className="co-btn co-btn-ghost" onClick={() => navigate("/plans")}>
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="co-page">
      <div className="co-inner">
        <header className="co-top">
          <div className="co-top-left">
            <h1 className="co-title">🛒 Checkout</h1>
            <p className="co-sub">Secure payment & order confirmation</p>
          </div>
          <div className="co-top-right">
            <div className="co-badge">Items: <strong>{cartItems.length}</strong></div>
            <div className="co-total-chip">₹{totalAmount.toFixed(2)}</div>
          </div>
        </header>

        {!showPaymentForm ? (
          <div className="co-grid">
            <section className="co-left-card">
              <div className="co-card">
                <h2 className="co-card-title">Order summary</h2>

                <div className="co-table-wrap">
                  <table className="co-table">
                    <thead>
                      <tr>
                        <th>Plan</th>
                        <th className="co-center">Qty</th>
                        <th className="co-right">Price</th>
                        <th className="co-right">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item) => (
                        <tr key={item.id}>
                          <td className="co-plan-name">{item.planName || `Plan ${item.planId}`}</td>
                          <td className="co-center">{item.quantity}</td>
                          <td className="co-right">₹{(item.price || 0).toFixed(2)}</td>
                          <td className="co-right">₹{((item.price || 0) * (item.quantity || 1)).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="co-summary-box">
                  <div className="co-summary-row">
                    <span>Subtotal</span>
                    <span>₹{totalAmount.toFixed(2)}</span>
                  </div>

                  <div className="co-summary-row small muted">
                    <span>Estimated Taxes</span>
                    <span>—</span>
                  </div>

                  <div className="co-summary-row total">
                    <strong>Total</strong>
                    <strong>₹{totalAmount.toFixed(2)}</strong>
                  </div>
                </div>

                <div className="co-actions">
                  <button className="co-btn co-btn-ghost" onClick={() => navigate("/plans")}>
                    ← Continue shopping
                  </button>

                  <button
                    className="co-btn co-btn-primary"
                    onClick={handleProceedToPayment}
                    disabled={loading}
                    title="Proceed to payment"
                  >
                    {loading ? "Please wait..." : `Proceed to Payment — ₹${totalAmount.toFixed(2)}`}
                  </button>
                </div>
              </div>
            </section>

            <aside className="co-right-card">
              <div className="co-card co-mini">
                <h3 className="co-card-title small">Quick summary</h3>

                <ul className="co-mini-list">
                  {cartItems.map((it) => (
                    <li key={it.id}>
                      <div className="mi-left">
                        <div className="mi-title">{it.planName}</div>
                        <div className="mi-meta">Qty {it.quantity}</div>
                      </div>
                      <div className="mi-right">₹{((it.price || 0) * (it.quantity || 1)).toFixed(2)}</div>
                    </li>
                  ))}
                </ul>

                <div className="co-summary-line">
                  <span>Subtotal</span>
                  <strong>₹{totalAmount.toFixed(2)}</strong>
                </div>

                <div className="co-mini-cta">
                  <button className="co-btn co-btn-primary" onClick={handleProceedToPayment}>
                    Pay Now
                  </button>
                </div>
              </div>
            </aside>
          </div>
        ) : (
          <div className="co-payment">
            <PaymentForm orderId={orderId} totalAmount={totalAmount} userId={userId} token={token} />
          </div>
        )}
      </div>
    </div>
  );
}

export default Checkout;
