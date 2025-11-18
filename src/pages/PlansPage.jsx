import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function PlansPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const response = await axios.get("http://localhost:8082/api/plans");
      setPlans(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching plans:", error);
      setLoading(false);
    }
  };

  const handleAddToCart = async (planId, planName) => {
    try {
      if (!userId || !token) {
        alert("Please login first!");
        navigate("/login");
        return;
      }

      const response = await axios.post(
        `http://localhost:8082/api/cart/add?userId=${userId}&planId=${planId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // ✅ Handle response based on success/error
      if (response.data.success) {
        setMessage(`✅ ${planName} added to cart successfully!`);
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage(`⚠️ ${response.data.message}`);
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (error) {
      if (error.response && error.response.data) {
        setMessage(`⚠️ ${error.response.data.message}`);
      } else {
        setMessage("❌ Error adding to cart");
      }
      setTimeout(() => setMessage(""), 3000);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        Loading plans...
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1>📱 Available Plans</h1>

      {/* Success/Error Message Alert */}
      {message && (
        <div
          style={{
            padding: "15px",
            marginBottom: "20px",
            backgroundColor: message.includes("✅") ? "#d4edda" : "#fff3cd",
            color: message.includes("✅") ? "#155724" : "#856404",
            borderRadius: "4px",
            border: `1px solid ${
              message.includes("✅") ? "#c3e6cb" : "#ffeeba"
            }`,
            fontWeight: "bold",
          }}
        >
          {message}
        </div>
      )}

      {plans.length === 0 ? (
        <div style={{ textAlign: "center", padding: "50px" }}>
          <p>No plans available</p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {plans.map((plan) => (
            <div
              key={plan.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "20px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                backgroundColor: "#fff",
              }}
            >
              {/* Plan Name */}
              <h2
                style={{
                  margin: "0 0 10px 0",
                  color: "#333",
                  fontSize: "20px",
                }}
              >
                {plan.name}
              </h2>

              {/* Plan Description */}
              <p
                style={{
                  color: "#666",
                  fontSize: "14px",
                  marginBottom: "15px",
                  minHeight: "40px",
                }}
              >
                {plan.description || "High-quality mobile plan"}
              </p>

              {/* Plan Details */}
              <div
                style={{
                  backgroundColor: "#f9f9f9",
                  padding: "12px",
                  borderRadius: "4px",
                  marginBottom: "15px",
                  fontSize: "14px",
                }}
              >
                {plan.dataLimitMb && (
                  <div style={{ marginBottom: "8px" }}>
                    📊 <strong>Data:</strong> {plan.dataLimitMb} MB
                  </div>
                )}
                {plan.voiceMinutes && (
                  <div style={{ marginBottom: "8px" }}>
                    ☎️ <strong>Voice:</strong> {plan.voiceMinutes} minutes
                  </div>
                )}
                {plan.smsCount && (
                  <div style={{ marginBottom: "8px" }}>
                    💬 <strong>SMS:</strong> {plan.smsCount} messages
                  </div>
                )}
                {plan.validity && (
                  <div style={{ marginBottom: "8px" }}>
                    📅 <strong>Validity:</strong> {plan.validity} days
                  </div>
                )}
              </div>

              {/* Price */}
              <div
                style={{
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: "#28a745",
                  marginBottom: "15px",
                }}
              >
                ₹{plan.price?.toFixed(2) || "0.00"}
              </div>

              {/* Buttons */}
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => handleAddToCart(plan.id, plan.name)}
                  style={{
                    flex: 1,
                    padding: "10px",
                    backgroundColor: "#28a745",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    fontSize: "14px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  🛒 Add to Cart
                </button>

                <button
                  onClick={() => navigate("/cart")}
                  style={{
                    flex: 1,
                    padding: "10px",
                    backgroundColor: "#007bff",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    fontSize: "14px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  View Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
