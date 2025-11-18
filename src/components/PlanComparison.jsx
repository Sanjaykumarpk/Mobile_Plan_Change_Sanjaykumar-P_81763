import React, { useEffect, useState, useRef } from "react";
import "./PlanComparison.css";

/**
 * PlanComparison Component
 * 
 * Props:
 *  - comparePlans: array of plan objects to compare
 *     each plan: { id, name, price, dataLimitMb, validityDays, offers }
 *  - autoOpenOnSelect: (optional) boolean - automatically open modal when 2+ plans are selected
 */

export default function PlanComparison({ comparePlans = [], autoOpenOnSelect = true }) {
  const [isOpen, setIsOpen] = useState(false);
  const prevCountRef = useRef(comparePlans.length);

  // Auto open popup when user selects 2 or more plans
  useEffect(() => {
    const prev = prevCountRef.current;
    const curr = comparePlans.length;
    if (autoOpenOnSelect && prev < 2 && curr >= 2) {
      setIsOpen(true);
    }
    prevCountRef.current = curr;
  }, [comparePlans, autoOpenOnSelect]);

  if (!comparePlans || comparePlans.length === 0) {
    return null;
  }

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <>
      {/* Floating compare button */}
      <div className="pc-compare-trigger-wrapper">
        <button
          className={`pc-compare-btn ${comparePlans.length < 2 ? "pc-disabled" : ""}`}
          onClick={openModal}
          disabled={comparePlans.length < 2}
          title={comparePlans.length < 2 ? "Select at least two plans" : `Compare ${comparePlans.length} plans`}
        >
          Compare ({comparePlans.length})
        </button>

        {comparePlans.length < 2 && (
          <p className="pc-helper">Select at least two plans to enable comparison</p>
        )}
      </div>

      {/* Modal Popup */}
      {isOpen && (
        <div className="pc-modal-overlay" role="dialog" aria-modal="true" aria-label="Plan comparison">
          <div className="pc-modal">
            <header className="pc-modal-header">
              <h3>Compare Plans</h3>
              <button className="pc-close" onClick={closeModal} aria-label="Close comparison">✕</button>
            </header>

            <div className="pc-modal-body">
              <div className="pc-table-wrap">
                <table className="pc-table" cellPadding="8" cellSpacing="0">
                  <thead>
                    <tr>
                      <th className="pc-feature-col">Feature</th>
                      {comparePlans.map((plan) => (
                        <th key={plan.id} className="pc-plan-col">{plan.name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="pc-feature">Price</td>
                      {comparePlans.map((plan) => (
                        <td key={`${plan.id}-price`} className="pc-value">₹{plan.price}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="pc-feature">Data (MB)</td>
                      {comparePlans.map((plan) => (
                        <td key={`${plan.id}-data`} className="pc-value">{plan.dataLimitMb}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="pc-feature">Validity (days)</td>
                      {comparePlans.map((plan) => (
                        <td key={`${plan.id}-validity`} className="pc-value">{plan.validityDays}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="pc-feature">Offers</td>
                      {comparePlans.map((plan) => (
                        <td key={`${plan.id}-offers`} className="pc-value">{plan.offers || "-"}</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <footer className="pc-modal-footer">
              <button className="pc-action" onClick={closeModal}>Close</button>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
