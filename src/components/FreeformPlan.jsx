// FreeformPlan.jsx
import React from "react";
import "./FreeformPlan.css";

export default function FreeformPlan({
  freeform,
  setFreeform,
  freeformPrice,
  handleFreeformSaveAndAddToCart
}) {
  const update = (key, value) => setFreeform({ ...freeform, [key]: Number(value) || 0 });

  return (
    <div className="ffp-container">
      <header className="ffp-header">
        <h2 className="ffp-title">Freeform Plan</h2>
        <p className="ffp-sub">Build a custom plan — choose data, voice, SMS and validity. We’ll quote a price automatically.</p>
      </header>

      <form
        className="ffp-form"
        onSubmit={(e) => {
          e.preventDefault();
          handleFreeformSaveAndAddToCart();
        }}
      >
        <div className="ffp-row">
          <label className="ffp-field">
            <div className="ffp-label">Data (MB)</div>
            <input
              type="number"
              min="0"
              value={freeform.dataLimitMb}
              onChange={(e) => update("dataLimitMb", e.target.value)}
              className="ffp-input"
            />
          </label>

          <label className="ffp-field">
            <div className="ffp-label">Voice (minutes)</div>
            <input
              type="number"
              min="0"
              value={freeform.voiceMinutes}
              onChange={(e) => update("voiceMinutes", e.target.value)}
              className="ffp-input"
            />
          </label>
        </div>

        <div className="ffp-row">
          <label className="ffp-field">
            <div className="ffp-label">SMS Count</div>
            <input
              type="number"
              min="0"
              value={freeform.smsCount}
              onChange={(e) => update("smsCount", e.target.value)}
              className="ffp-input"
            />
          </label>

          <label className="ffp-field">
            <div className="ffp-label">Validity (days)</div>
            <input
              type="number"
              min="1"
              value={freeform.validityDays}
              onChange={(e) => update("validityDays", e.target.value)}
              className="ffp-input"
            />
          </label>
        </div>

        <div className="ffp-summary">
          <div className="ffp-quote">
            <div className="ffp-quote-label">Estimated Price</div>
            <div className="ffp-quote-value">
              {freeformPrice !== null && freeformPrice !== undefined
                ? `₹${Number(freeformPrice).toFixed(2)}`
                : "Calculating..."}
            </div>
          </div>

          <div className="ffp-actions">
            <button
              type="button"
              className="btn ffp-reset"
              onClick={() =>
                setFreeform({ dataLimitMb: 0, voiceMinutes: 0, smsCount: 0, validityDays: 15 })
              }
            >
              Reset
            </button>

            <button
              type="submit"
              className="btn ffp-primary"
              title="Save freeform plan and add to cart"
            >
              Save & Add to Cart
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
