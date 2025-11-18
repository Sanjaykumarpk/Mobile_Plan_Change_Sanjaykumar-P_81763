// CustomizePlan.jsx
import React from "react";
import "./CustomizePlan.css";

export default function CustomizePlan({
  plans = [],
  addons = [],
  selectedPlan,
  setSelectedPlan,
  selectedAddons,
  setSelectedAddons,
  customPrice,
  handleCustomSave
}) {
  const toggleAddon = (addon) => {
    if (!addon) return;
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  return (
    <div className="cp-container">
      <header className="cp-header">
        <h2 className="cp-title">Customize Plan</h2>
        <p className="cp-sub">Create a plan that fits you — choose a base plan and add optional add-ons.</p>
      </header>

      <section className="cp-section">
        <h4 className="cp-section-title">Pick a base plan</h4>
        <div className="cp-base-grid">
          {plans.map((plan) => {
            const isSelected = selectedPlan?.id === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                className={`cp-plan-card ${isSelected ? "selected" : ""}`}
                onClick={() => setSelectedPlan(plan)}
                aria-pressed={isSelected}
              >
                <div className="cp-plan-head">
                  <div className="cp-plan-name">{plan.name}</div>
                  <div className="cp-plan-price">₹{plan.price}</div>
                </div>

                <div className="cp-plan-meta">
                  <div className="cp-plan-category">{plan.category || ""}</div>
                  <div className="cp-plan-stats">
                    Data: {plan.dataLimitMb}MB · Voice: {plan.voiceMinutes}m · SMS: {plan.smsCount} · {plan.validityDays}d
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="cp-section">
        <h4 className="cp-section-title">Add-ons (optional)</h4>
        <div className="cp-addon-grid">
          {addons.map((addon) => {
            const checked = selectedAddons.some((a) => a.id === addon.id);
            return (
              <label key={addon.id} className={`cp-addon-card ${checked ? "checked" : ""}`}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleAddon(addon)}
                  className="cp-addon-checkbox"
                />
                <div className="cp-addon-body">
                  <div className="cp-addon-name">{addon.name}</div>
                  <div className="cp-addon-desc">{addon.description || ""}</div>
                </div>
                <div className="cp-addon-price">₹{addon.price}</div>
              </label>
            );
          })}
        </div>
      </section>

      <footer className="cp-footer">
        <div className="cp-estimated">
          <div className="cp-est-label">Estimated Price</div>
          <div className="cp-est-value">
            {customPrice !== null ? `₹${Number(customPrice).toFixed(2)}` : "Select a base plan"}
          </div>
        </div>

        <div className="cp-actions">
          <button
            className="btn cp-save"
            onClick={handleCustomSave}
            disabled={!selectedPlan}
            title={selectedPlan ? "Save custom plan" : "Pick a base plan to save"}
          >
            Save Custom Plan
          </button>

          <button
            type="button"
            className="btn cp-reset"
            onClick={() => {
              setSelectedPlan(null);
              setSelectedAddons([]);
            }}
          >
            Reset
          </button>
        </div>
      </footer>
    </div>
  );
}
