import React from "react";
import { PlanFilterSort } from "./PlanFilterSort";
import PlanComparison from "./PlanComparison";

 
export default function ViewPlans({
  plans,
  onCompareToggle,
  selectedComparePlans,
  onAddToCart
}) {
  return (
    <div className="customize-container">
      <h2 style={{ textAlign: "center", marginBottom: "22px" }}>Available Plans</h2>
 
      <PlanFilterSort
        plans={plans}
        onCompareToggle={onCompareToggle}
        selectedComparePlans={selectedComparePlans}
        onAddToCart={onAddToCart}
      />
 
      {selectedComparePlans && selectedComparePlans.length > 0 && (
        <PlanComparison comparePlans={selectedComparePlans} />
      )}
    </div>
  );
}
