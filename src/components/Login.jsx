import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";
 function parseJwt(token) {
  const base64Url = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const jsonPayload = decodeURIComponent(atob(base64).split('').map(c =>
    '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
  ).join(''));
  return JSON.parse(jsonPayload);
}

 
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
 
  const handleLogin = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const response = await axios.post(
      "http://localhost:8080/api/auth/login",
      { username: email, password }
    );

    const token = response.data.accessToken;
    localStorage.setItem("token", token);

    const userInfo = parseJwt(token);
    localStorage.setItem("userId", userInfo.sub); // store userId

    navigate("/dashboard");
  } catch (err) {
    setError(err.response?.data || "Invalid email or password");
  } finally {
    setLoading(false);
  }
};

 
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Welcome Back To Saku</h1>
        <p className="auth-subtitle">Login to your account</p>
       
        <form onSubmit={handleLogin} className="auth-form">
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
         
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
 
          {error && <p className="error-message">{error}</p>}
 
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
 
        <div className="auth-links">
          <Link to="/reset-password" className="link">Forgot Password?</Link>
          <span className="separator">•</span>
          <Link to="/signup" className="link">Create Account</Link>
        </div>
      </div>
    </div>
  );
}
 
 