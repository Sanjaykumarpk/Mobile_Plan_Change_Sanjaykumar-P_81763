import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import './App.css';
import Signup from "./components/Signup";
import VerifyOtp from "./components/VerifyOtp";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import ResetPassword from "./components/ResetPassword";
import PrivateRoute from "./components/PrivateRoute";
import { CheckoutPage } from "./pages/CheckoutPage";
import { PlansPage } from "./pages/PlansPage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { OrderHistoryPage } from "./pages/OrderHistoryPage";








function App() {
  return (
    <Router>
      <Routes>
        {/* Default route redirects to login */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        
        <Route path="/checkout" element={<CheckoutPage />} />

        <Route path="/reset-password" element={<ResetPassword />} />
         <Route path="/plans" element={<PlansPage />} />
         <Route path="/notifications" element={<PrivateRoute><NotificationsPage /></PrivateRoute>} />
<Route path="/orders" element={<PrivateRoute><OrderHistoryPage /></PrivateRoute>} />
    
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
