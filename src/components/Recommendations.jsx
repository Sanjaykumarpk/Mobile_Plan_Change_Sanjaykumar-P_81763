// Recommendations.jsx
import React from "react";
import "./Recommendations.css";

export default function Recommendations({ recommendations = [], addToCart }) {
  return (
    <div className="reco-container">
      <header className="reco-header">
        <h2 className="reco-title">Recommended Plans</h2>
        <p className="reco-sub">Based on your usage and preferences — handpicked for you.</p>
      </header>

      {recommendations.length === 0 ? (
        <div className="reco-empty">No recommendations found.</div>
      ) : (
        <div className="reco-grid">
          {recommendations.map((plan) => (
            <article className="reco-card" key={plan.id}>
              <div className="reco-top">
                <div className="reco-name">{plan.name}</div>
                <div className="reco-price">₹{Number(plan.price).toFixed(0)}</div>
              </div>

              <div className="reco-meta">
                <span className="reco-badge">{plan.category || "Plan"}</span>
                <span className="reco-pill">{plan.validityDays}d</span>
              </div>

              <p className="reco-stats">
                <strong>Data:</strong> {plan.dataLimitMb}MB &nbsp;|&nbsp;
                <strong>Voice:</strong> {plan.voiceMinutes} min &nbsp;|&nbsp;
                <strong>SMS:</strong> {plan.smsCount}
              </p>

              {plan.description && <p className="reco-desc">{plan.description}</p>}

              <div className="reco-actions">
                <button
                  className="btn btn-outline"
                  onClick={() => window.alert(`Details for ${plan.name}`)}
                  title="View details (placeholder)"
                >
                  Details
                </button>

                <button
                  className="btn btn-primary"
                  onClick={() => addToCart && addToCart(plan.id)}
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
