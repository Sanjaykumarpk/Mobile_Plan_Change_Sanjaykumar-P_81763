import React, { useState } from "react";
import axios from "axios";
import OrderConfirmation from "./OrderConfirmation";
import "./PaymentForm.css";

export default function PaymentForm({ orderId, totalAmount, userId, token }) {
  const [formData, setFormData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardHolderName: "",
  });

  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [paymentResponse, setPaymentResponse] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const formatCardNumber = (value) => {
    return value.replace(/\s/g, "").replace(/(\d{4})/g, "$1 ").trim();
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData({ ...formData, cardNumber: formatted });
  };

  // ✅ Activate plan after successful payment
  const activatePlan = async () => {
    try {
      const activateResponse = await axios.post(
        `http://localhost:8082/api/orders/${orderId}/activate`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return activateResponse.data;
    } catch (error) {
      console.error("❌ Error activating plan:", error);
      throw error;
    }
  };

  const handleCardPaymentSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const cleanCardNumber = formData.cardNumber.replace(/\s/g, "");

      const response = await axios.post(
        `http://localhost:8082/api/orders/${orderId}/payment`,
        {
          cardNumber: cleanCardNumber,
          expiryDate: formData.expiryDate,
          cvv: formData.cvv,
          cardHolderName: formData.cardHolderName,
          transactionId: `TXN_${Date.now()}`,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        await activatePlan();
      }

      setPaymentResponse(response.data);
      setPaymentStatus(response.data.success ? "success" : "failure");
    } catch (error) {
      setPaymentStatus("error");
      setPaymentResponse({
        success: false,
        error: error.response?.data?.error || "Payment processing failed",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUpiPayment = async (methodName) => {
    setLoading(true);
    try {
      const response = await axios.post(
        `http://localhost:8082/api/orders/${orderId}/payment`,
        {
          upiMethod: methodName,
          transactionId: `UPI_TXN_${Date.now()}`,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        await activatePlan();
      }

      setPaymentResponse(response.data);
      setPaymentStatus(response.data.success ? "success" : "failure");
    } catch (error) {
      setPaymentStatus("error");
      setPaymentResponse({
        success: false,
        error: error.response?.data?.error || "UPI payment failed",
      });
    }
    setLoading(false);
  };

  if (paymentStatus) {
    return (
      <OrderConfirmation
        status={paymentStatus}
        paymentResponse={paymentResponse}
        orderId={orderId}
        totalAmount={totalAmount}
        userId={userId}
        token={token}
      />
    );
  }

  return (
    <div className="pay-wrapper">
      <div className="pay-card">
        <h2 className="pay-title">💳 Secure Payment</h2>
        <p className="pay-sub">Complete your payment of <strong>₹{totalAmount.toFixed(2)}</strong></p>

        <form onSubmit={handleCardPaymentSubmit} className="pay-form">
          <div className="form-group">
            <label>Cardholder Name</label>
            <input
              type="text"
              name="cardHolderName"
              value={formData.cardHolderName}
              onChange={handleChange}
              required
              placeholder="John Doe"
            />
          </div>

          <div className="form-group">
            <label>Card Number</label>
            <input
              type="text"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleCardNumberChange}
              maxLength="19"
              placeholder="1234 5678 9012 3456"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group small">
              <label>Expiry Date</label>
              <input
                type="text"
                name="expiryDate"
                placeholder="MM/YY"
                value={formData.expiryDate}
                onChange={handleChange}
                maxLength="5"
                required
              />
            </div>
            <div className="form-group small">
              <label>CVV</label>
              <input
                type="password"
                name="cvv"
                value={formData.cvv}
                onChange={handleChange}
                maxLength="4"
                placeholder="•••"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-pay" disabled={loading}>
            {loading ? <span className="loader"></span> : `Pay ₹${totalAmount.toFixed(2)}`}
          </button>
        </form>

        <div className="divider">
          <span>or pay using</span>
        </div>

        <div className="upi-buttons">
          <button className="upi google" onClick={() => handleUpiPayment("Google Pay")}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png" alt="GPay" />
            Google Pay
          </button>
          <button className="upi phonepe" onClick={() => handleUpiPayment("PhonePe")}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/f/f2/PhonePe_Logo.svg" alt="PhonePe" />
            PhonePe
          </button>
          <button className="upi paytm" onClick={() => handleUpiPayment("Paytm")}>
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Paytm_logo.png" alt="Paytm" />
            Paytm
          </button>
        </div>
      </div>
    </div>
  );
}
