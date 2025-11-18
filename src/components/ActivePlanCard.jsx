// src/components/ActivePlanCard.jsx
import React, { useState } from "react";
import "./ActivePlanCard.css";

export function ActivePlanCard({
  user = null, // pass { fullName: "Sanjay" } to show welcome message
  activePlan = {
    planName: "Value Combo Pack",
    totalPrice: 549.0,
    validityDays: 28,
    dataLimitMb: 2048,
    voiceMinutes: 300,
    smsCount: 1000,
    activatedDate: "2025-11-01",
    expiryDate: "2025-11-29",
    dataUsedMb: 512,
    voiceUsedMins: 45,
    smsUsed: 150,
    badge: "Most Popular"
  },
  contact = { phone: "+91 98765 43210", email: "support@example.com" }
}) {
  const [openFaq, setOpenFaq] = useState(null);

  const today = new Date();
  const expiry = new Date(activePlan.expiryDate);
  const daysRemaining = Math.max(0, Math.ceil((expiry - today) / (1000 * 60 * 60 * 24)));

  const dataUsagePercent = Math.min(100, Math.round((activePlan.dataUsedMb / Math.max(1, activePlan.dataLimitMb)) * 100));
  const voiceUsagePercent = Math.min(100, Math.round((activePlan.voiceUsedMins / Math.max(1, activePlan.voiceMinutes)) * 100));
  const smsUsagePercent = Math.min(100, Math.round((activePlan.smsUsed / Math.max(1, activePlan.smsCount)) * 100));

  const userDisplay = user?.fullName ? user.fullName.split(" ")[0] : "User";

  const faqItems = [
    { q: "How can I renew my plan?", a: "Click 'Renew Plan' or go to the Plans tab — choose the plan and follow checkout. You can also set auto-renew in profile settings." },
    { q: "Can I change validity or data later?", a: "Yes — use the Customize Plan to pick addons or a different base plan. Some changes may require reactivation." },
    { q: "How do I contact support?", a: "Use the contact section on the right (phone / email) or open the support page for chat." }
  ];

  return (
    <section className="apc-root apc-root--large" aria-label="Active plan card">
      <div className="apc-left">
        <div className="apc-top-row">
          <div>
            <div className="apc-welcome">Welcome back, <span className="apc-welcome-name">{userDisplay}</span></div>
            {activePlan.badge && <div className="apc-badge">{activePlan.badge}</div>}
            <h2 className="apc-title">{activePlan.planName}</h2>
            <div className="apc-sub">
              <span className="apc-price">₹{Number(activePlan.totalPrice).toFixed(2)}</span>
              <span className="apc-dot">•</span>
              <span className="apc-exp">Expires in <strong>{daysRemaining} days</strong> ({activePlan.expiryDate})</span>
            </div>
          </div>

          <div className="apc-cta">
            <button className="apc-btn primary">Renew Plan</button>
            <button className="apc-btn outline">View Details</button>
          </div>
        </div>

        <div className="apc-stats-grid">
          <div className="apc-stat">
            <div className="apc-stat-label">DAILY AVG</div>
            <div className="apc-stat-value">{(activePlan.dataLimitMb / activePlan.validityDays / 1024).toFixed(2)} GB/day</div>
          </div>
          <div className="apc-stat">
            <div className="apc-stat-label">VALIDITY</div>
            <div className="apc-stat-value">{activePlan.validityDays} days</div>
          </div>
          <div className="apc-stat">
            <div className="apc-stat-label">ACTIVATED</div>
            <div className="apc-stat-value">{activePlan.activatedDate}</div>
          </div>
        </div>

        <div className="apc-faq-contact">
          <div className="apc-faq">
            <h3 className="apc-faq-title">FAQ</h3>
            <ul className="apc-faq-list">
              {faqItems.map((f, idx) => (
                <li key={idx} className={`apc-faq-item ${openFaq === idx ? "open" : ""}`}>
                  <button className="apc-faq-q" onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                    {f.q}
                    <span className="apc-faq-arrow">{openFaq === idx ? "−" : "+"}</span>
                  </button>
                  <div className="apc-faq-a">{openFaq === idx ? f.a : null}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="apc-contact">
            <h3 className="apc-contact-title">Contact Support</h3>
            <a className="apc-contact-item" href={`tel:${contact.phone.replace(/\s+/g, "")}`}>📞 {contact.phone}</a>
            <a className="apc-contact-item" href={`mailto:${contact.email}`}>✉️ {contact.email}</a>
            <div className="apc-contact-help">Support available 9am–9pm IST</div>
          </div>
        </div>
      </div>

      <div className="apc-right">
        <div className="apc-meter" style={{ "--pct": dataUsagePercent }}>
          <div className="apc-meter-ring data" />
          <div className="apc-meter-value">{dataUsagePercent}%</div>
          <div className="apc-meter-label">DATA</div>
        </div>

        <div className="apc-meter" style={{ "--pct": voiceUsagePercent }}>
          <div className="apc-meter-ring voice" />
          <div className="apc-meter-value">{voiceUsagePercent}%</div>
          <div className="apc-meter-label">VOICE</div>
        </div>

        <div className="apc-meter" style={{ "--pct": smsUsagePercent }}>
          <div className="apc-meter-ring sms" />
          <div className="apc-meter-value">{smsUsagePercent}%</div>
          <div className="apc-meter-label">SMS</div>
        </div>
      </div>
    </section>
  );
}

export default ActivePlanCard;
