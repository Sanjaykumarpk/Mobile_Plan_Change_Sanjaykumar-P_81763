import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function OrderConfirmation({ 
  status, 
  paymentResponse, 
  orderId, 
  totalAmount,
  userId,
  token
}) {
  const [confirmationData, setConfirmationData] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (status === "success") {
      activatePlan();
    }
  }, [status]);

  const activatePlan = async () => {
    try {
      setLoading(true);
      const response = await axios.post(
        `http://localhost:8082/api/orders/${orderId}/activate`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setConfirmationData(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Activation error:", error);
      setLoading(false);
    }
  };

  if (status === "success") {
    return (
      <div style={{
        textAlign: "center",
        padding: "40px",
        backgroundColor: "#d4edda",
        borderRadius: "8px",
        maxWidth: "500px",
        margin: "40px auto"
      }}>
        <h1 style={{ color: "#155724", fontSize: "36px" }}>✅ Payment Successful!</h1>
        
        <div style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "8px",
          marginTop: "20px",
          textAlign: "left"
        }}>
          <div style={{ marginBottom: "15px" }}>
            <strong>Order ID:</strong> #{orderId}
          </div>
          <div style={{ marginBottom: "15px" }}>
            <strong>Amount Paid:</strong> ₹{totalAmount.toFixed(2)}
          </div>
          <div style={{ marginBottom: "15px" }}>
            <strong>Transaction ID:</strong> {paymentResponse?.transactionId || "N/A"}
          </div>
          <div style={{ marginBottom: "15px" }}>
            <strong>Status:</strong>{" "}
            {loading ? "Activating your plan..." : confirmationData?.status || "ACTIVATED"}
          </div>
        </div>

        <p style={{ marginTop: "20px", color: "#155724", fontSize: "14px" }}>
          Your plan has been activated successfully!
        </p>

        <div style={{ marginTop: "30px" }}>
          <button
            onClick={() => navigate("/dashboard")}
            style={{
              padding: "12px 30px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "4px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              marginRight: "10px"
            }}
          >
            View Dashboard
          </button>
          <button
            onClick={() => navigate("/plans")}
            style={{
              padding: "12px 30px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Browse More Plans
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      textAlign: "center",
      padding: "40px",
      backgroundColor: "#f8d7da",
      borderRadius: "8px",
      maxWidth: "500px",
      margin: "40px auto"
    }}>
      <h1 style={{ color: "#721c24", fontSize: "36px" }}>❌ Payment Failed!</h1>
      
      <div style={{
        backgroundColor: "white",
        padding: "30px",
        borderRadius: "8px",
        marginTop: "20px",
        textAlign: "left"
      }}>
        <div style={{ marginBottom: "15px" }}>
          <strong>Order ID:</strong> #{orderId}
        </div>
        <div style={{ marginBottom: "15px" }}>
          <strong>Error:</strong> {paymentResponse?.error || "Payment was declined"}
        </div>
        <div style={{ marginBottom: "15px" }}>
          <strong>Amount:</strong> ₹{totalAmount.toFixed(2)}
        </div>
      </div>

      <p style={{ marginTop: "20px", color: "#721c24", fontSize: "14px" }}>
        Please try again with a different card.
      </p>

      <div style={{ marginTop: "30px" }}>
        <button
          onClick={() => navigate("/cart")}
          style={{
            padding: "12px 30px",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "4px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Back to Checkout
        </button>
      </div>
    </div>
  );
}
