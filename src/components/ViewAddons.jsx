// ViewAddons.jsx
import React from "react";

export default function ViewAddons({ addons, addToCart }) {
  return (
    <div className="customize-container">
      <h2 style={{ textAlign: "center", marginBottom: "22px" }}>Available Addons</h2>
      <div className="addon-list">
        {addons.length === 0 ? (
          <div style={{ color: "#c53030", margin: 20 }}>No addons found.</div>
        ) : (
          addons.map((addon) => (
            <div className="plan-item" key={addon.id} style={{ position: "relative" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 600 }}>{addon.name}</span>
                <span>₹{addon.price}</span>
              </div>
              <span>
                {addon.type} +{addon.value} | Validity: {addon.validityDays}d
              </span>

              <button
                onClick={() => addToCart(addon.id, "addon")}
                style={{
                  position: "absolute",
                  bottom: 10,
                  right: 10,
                  background: "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  padding: "6px 10px",
                  cursor: "pointer"
                }}
              >
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
