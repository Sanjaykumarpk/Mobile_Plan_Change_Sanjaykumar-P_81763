// PlanFilterSort.jsx
import React, { useState, useMemo } from "react";
import "./PlanFilterSort.css";

export function PlanFilterSort({ plans = [], onCompareToggle, selectedComparePlans = [], onAddToCart }) {
  const [filterMinPrice, setFilterMinPrice] = useState("");
  const [filterMaxPrice, setFilterMaxPrice] = useState("");
  const [filterMinData, setFilterMinData] = useState("");
  const [sortBy, setSortBy] = useState("price");
  const [sortDirection, setSortDirection] = useState("asc");

  const filteredSortedPlans = useMemo(() => {
    let filtered = (plans || []).filter((plan) => {
      return (
        (!filterMinPrice || plan.price >= Number(filterMinPrice)) &&
        (!filterMaxPrice || plan.price <= Number(filterMaxPrice)) &&
        (!filterMinData || plan.dataLimitMb >= Number(filterMinData))
      );
    });

    // Create a shallow copy so we don't mutate original array
    const copy = [...filtered];
    copy.sort((a, b) => {
      const dir = sortDirection === "asc" ? 1 : -1;
      if (sortBy === "price") return dir * (a.price - b.price);
      if (sortBy === "dataLimitMb") return dir * (a.dataLimitMb - b.dataLimitMb);
      if (sortBy === "validityDays") return dir * (a.validityDays - b.validityDays);
      return 0;
    });
    return copy;
  }, [plans, filterMinPrice, filterMaxPrice, filterMinData, sortBy, sortDirection]);

  const handleReset = () => {
    setFilterMinPrice("");
    setFilterMaxPrice("");
    setFilterMinData("");
    setSortBy("price");
    setSortDirection("asc");
  };

  return (
    <section className="pfs-root" aria-label="Plan filters and sorting">
      <div className="pfs-bar">
        <div className="pfs-inputs">
          <div className="pfs-field">
            <label className="pfs-label">Min Price</label>
            <div className="pfs-input-wrap">
              <span className="pfs-prefix">₹</span>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                placeholder="0"
                value={filterMinPrice}
                onChange={(e) => setFilterMinPrice(e.target.value)}
                className="pfs-input"
                aria-label="Minimum price"
              />
            </div>
          </div>

          <div className="pfs-field">
            <label className="pfs-label">Max Price</label>
            <div className="pfs-input-wrap">
              <span className="pfs-prefix">₹</span>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                placeholder="9999"
                value={filterMaxPrice}
                onChange={(e) => setFilterMaxPrice(e.target.value)}
                className="pfs-input"
                aria-label="Maximum price"
              />
            </div>
          </div>

          <div className="pfs-field">
            <label className="pfs-label">Min Data (MB)</label>
            <div className="pfs-input-wrap">
              <span className="pfs-prefix">📶</span>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                placeholder="0"
                value={filterMinData}
                onChange={(e) => setFilterMinData(e.target.value)}
                className="pfs-input"
                aria-label="Minimum data in MB"
              />
            </div>
          </div>
        </div>

        <div className="pfs-controls">
          <div className="pfs-selects">
            <label className="pfs-label small">Sort by</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="pfs-select" aria-label="Sort by">
              <option value="price">Price</option>
              <option value="dataLimitMb">Data</option>
              <option value="validityDays">Validity</option>
            </select>

            <label className="pfs-label small">Order</label>
            <select value={sortDirection} onChange={(e) => setSortDirection(e.target.value)} className="pfs-select" aria-label="Sort direction">
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>

          <div className="pfs-actions">
            <button className="pfs-btn pfs-btn-ghost" onClick={handleReset} type="button">Reset</button>
            <button
              className="pfs-btn pfs-btn-primary"
              onClick={() => {
                /* small UX: scroll to results on apply */
                const el = document.querySelector(".pfs-results");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              type="button"
            >
              Apply
            </button>
          </div>
        </div>
      </div>

      <div className="pfs-results">
        {filteredSortedPlans.length === 0 ? (
          <div className="pfs-empty">No plans match your criteria</div>
        ) : (
          filteredSortedPlans.map((plan) => (
            <article key={plan.id} className="pfs-card">
              <div className="pfs-card-head">
                <div>
                  <div className="pfs-name">{plan.name}</div>
                  <div className="pfs-category">{plan.category ? `- ${plan.category}` : ""}</div>
                </div>

                <div className="pfs-right">
                  <div className="pfs-price">₹{plan.price}</div>
                  <label className="pfs-compare">
                    <input
                      type="checkbox"
                      checked={selectedComparePlans.some((p) => p.id === plan.id)}
                      onChange={() => onCompareToggle && onCompareToggle(plan)}
                    />
                    Compare
                  </label>
                </div>
              </div>

              <div className="pfs-meta">
                Data: {plan.dataLimitMb}MB | Voice: {plan.voiceMinutes} min | SMS: {plan.smsCount} | Validity: {plan.validityDays}d
              </div>

              {plan.description && <div className="pfs-desc">{plan.description}</div>}

              <div className="pfs-card-footer">
                <div className="pfs-offer">{plan.offers?.trim() ? `Offers: ${plan.offers}` : "No Offers"}</div>
                <div className="pfs-footer-actions">
                  <button className="pfs-add" onClick={() => onAddToCart && onAddToCart(plan.id)}>Add to Cart</button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
