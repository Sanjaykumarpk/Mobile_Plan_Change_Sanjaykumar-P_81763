// Sidebar.jsx
import React from "react";
import "./Sidebar.css"; // adjust path if needed

export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  user,
  notifPref,
  handlePrefChange,
  setIsEditing,
  tab,
  setTab,
}) {
  const menuItems = [
    { key: "plans", label: "📦 View Plans" },
    { key: "addons", label: "➕ Addons" },
    { key: "customize", label: "🎨 Customize Plan" },
    { key: "freeform", label: "🧩 Freeform Plan" },
    { key: "recommendations", label: "💡 Recommendations" },
    { key: "activePlan", label: "🏆 My Active Plan" },
    { key: "cart", label: "🛒 My Cart" },
  ];

  return (
    <div
      className="sidebar"
      style={{ left: sidebarOpen ? "0" : "-320px" }} // keep animation
      aria-hidden={!sidebarOpen}
    >
      {/* Inner scrollable area */}
      <div className="sidebar-inner">
        <div className="sidebar-top">
          <div className="avatar">{user?.fullName?.charAt(0)?.toUpperCase() || "U"}</div>
          <h2 className="sidebar-name">{user?.fullName || "Welcome to your dashboard"}</h2>
          {user?.email && <p className="sidebar-email">{user.email}</p>}
        </div>

        <div className="sidebar-controls">
          <button
            className="btn-primary"
            onClick={() => {
              setIsEditing(true);
              setSidebarOpen(false);
            }}
          >
            ✏️ Edit Profile
          </button>
        </div>

        <div className="menu-title">Menu</div>

        <nav className="menu-list" aria-label="Sidebar menu">
          {menuItems.map((item) => (
            <div
              key={item.key}
              className={`menu-item ${tab === item.key ? "active" : ""}`}
              onClick={() => {
                setTab(item.key);
                setSidebarOpen(false);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && (setTab(item.key), setSidebarOpen(false))}
            >
              {item.label}
            </div>
          ))}
        </nav>

        <div className="pref-block">
          <div className="pref-title">🔔 Notification Pref</div>
          <label className="pref-row">
            <input type="radio" value="EMAIL" checked={notifPref === "EMAIL"} onChange={handlePrefChange} />
            <span>Email</span>
          </label>
          <label className="pref-row">
            <input type="radio" value="SMS" checked={notifPref === "SMS"} onChange={handlePrefChange} />
            <span>SMS</span>
          </label>
        </div>

        <div className="sidebar-footer">
          <div className="contact-small">Need help? <strong>+91 98765 43210</strong></div>
          <div className="contact-small">help@yourdomain.com</div>
        </div>
      </div>
    </div>
  );
}
