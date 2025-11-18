import React, { useState, useEffect } from 'react';
import axios from 'axios';

function UsageDashboard({ userId }) {
  const [usage, setUsage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    axios.get(`/api/usage/current?userId=${userId}`)
      .then(response => setUsage(response.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (error || !usage) return <div>Error loading usage info</div>;

  // Render the plan card with dynamic API values:
  return (
    <div className="plan-card">
      <h2>{usage.planName}</h2>
      <p>₹{usage.price} | Expires in {usage.daysLeft} days ({usage.expiryDate})</p>
      <div className="plan-stats">
        <div>
          <strong>{usage.dataLeft} MB / {usage.dataTotal} MB</strong>
          <div>{((usage.dataLeft/usage.dataTotal)*100).toFixed(1)}% left</div>
        </div>
        <div>
          <strong>{usage.voiceLeft} / {usage.voiceTotal} mins</strong>
          <div>{((usage.voiceLeft/usage.voiceTotal)*100).toFixed(1)}% left</div>
        </div>
        <div>
          <strong>{usage.smsLeft} / {usage.smsTotal}</strong>
          <div>{((usage.smsLeft/usage.smsTotal)*100).toFixed(1)}% left</div>
        </div>
      </div>
      <p>Activated: {usage.activatedDate} | Validity: {usage.validityDays} days</p>
      <button>Renew Plan</button>
    </div>
  );
}

export default UsageDashboard;
