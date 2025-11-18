// ProfileModal.jsx
import React from "react";
 
export default function ProfileModal({
  isEditing,
  setIsEditing,
  formData,
  setFormData,
  handleProfileUpdate,
}) {
  if (!isEditing) return null;
 
  return (
    <div className="profile-modal" style={{ zIndex: 100 }}>
      <form
        onSubmit={handleProfileUpdate}
        className="profile-form"
        style={{ background: "white", padding: 28, borderRadius: 16, maxWidth: 400, margin: "70px auto" }}
      >
        <h3>Update Profile</h3>
 
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          />
        </div>
 
        <div className="form-group">
          <label>Mobile</label>
          <input
            type="tel"
            value={formData.mobile}
            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
          />
        </div>
 
        <div className="form-group">
          <label>Address</label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
        </div>
 
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Save Changes
          </button>
          <button type="button" onClick={() => setIsEditing(false)} className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
 