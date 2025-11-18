import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function ResetPassword() {
  const [step, setStep] = useState(1); // Step 1: Send OTP, Step 2: Verify OTP + Reset
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Step 1: Send OTP to email
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      await axios.post(
        `http://localhost:8080/api/auth/forgot-password?email=${email}`
      );
      setMessage("OTP sent to your email and mobile! Please check.");
      setStep(2); // Move to step 2
    } catch (err) {
      setMessage(err.response?.data || "Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Reset password with OTP
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      await axios.post(
        `http://localhost:8080/api/auth/reset-password-with-otp?email=${email}&otp=${otp}&newPassword=${newPassword}`
      );
      setMessage("Password reset successfully! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setMessage(err.response?.data || "Invalid OTP or password reset failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Reset Password</h1>
        <p className="auth-subtitle">
          {step === 1 
            ? "Enter your email to receive OTP" 
            : "Enter OTP and new password"}
        </p>

        {step === 1 ? (
          // Step 1: Send OTP Form
          <form onSubmit={handleSendOtp} className="auth-form">
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            {message && (
              <p className={message.includes("sent") ? "success-message" : "error-message"}>
                {message}
              </p>
            )}

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </form>
        ) : (
          // Step 2: Reset Password Form
          <form onSubmit={handleResetPassword} className="auth-form">
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                disabled
                style={{ backgroundColor: "#f5f5f5", cursor: "not-allowed" }}
              />
            </div>

            <div className="form-group">
              <label>OTP (6-digit code)</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter 6-digit OTP"
                maxLength="6"
                required
              />
            </div>

            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                required
              />
            </div>

            {message && (
              <p className={message.includes("success") ? "success-message" : "error-message"}>
                {message}
              </p>
            )}

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Resetting..." : "Reset Password"}
            </button>

            <button 
              type="button" 
              className="btn-secondary" 
              onClick={() => setStep(1)}
              style={{ marginTop: "10px" }}
            >
              Back to Email Entry
            </button>
          </form>
        )}

        <div className="auth-links">
          <a href="/login" className="link">Back to Login</a>
        </div>
      </div>
    </div>
  );
}
