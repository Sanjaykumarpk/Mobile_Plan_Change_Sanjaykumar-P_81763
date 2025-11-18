import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

// Existing components you already have
import { PlanFilterSort } from "./PlanFilterSort";
// import { PlanComparison } from "./PlanComparison";
import { MyCart } from "./MyCart";
// import { ActivePlanCard } from "./ActivePlanCard";
import UsageDashboard from "./UsageDashboard";
import { ActivePlanCard } from "../components/ActivePlanCard";

// New extracted tab components (created earlier)
import ViewPlans from "./ViewPlans";
import ViewAddons from "./ViewAddons";
import CustomizePlan from "./CustomizePlan";
import FreeformPlan from "./FreeformPlan";
import Recommendations from "./Recommendations";

// New extracted structural components
import Sidebar from "./Sidebar";
import ProfileModal from "./ProfileModal";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ fullName: "", mobile: "", address: "" });
  const [notifPref, setNotifPref] = useState("EMAIL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const [tab, setTab] = useState("plans");
  const [plans, setPlans] = useState([]);
  const [addons, setAddons] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [customPrice, setCustomPrice] = useState(null);
  const [freeform, setFreeform] = useState({ dataLimitMb: 0, voiceMinutes: 0, smsCount: 0, validityDays: 15 });
  const [freeformPrice, setFreeformPrice] = useState(null);
  const [comparePlans, setComparePlans] = useState([]);
  const [savedCustomPlan, setSavedCustomPlan] = useState(null);

  function toggleComparePlan(plan) {
    setComparePlans((prev) => {
      if (prev.some((p) => p.id === plan.id)) return prev.filter((p) => p.id !== plan.id);
      return [...prev, plan];
    });
  }

  useEffect(() => {
    fetchUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (tab === "plans") fetchPlans();
    else if (tab === "addons") fetchAddons();
    else if (tab === "recommendations") fetchRecommendations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const fetchUser = async () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");
    try {
      const res = await axios.get("http://localhost:8080/api/users/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data);
      setFormData({
        fullName: res.data.fullName || "",
        mobile: res.data.mobile || "",
        address: res.data.address || "",
      });
      setNotifPref(res.data.notifPref || "EMAIL");
      setLoading(false);
    } catch (err) {
      setError("Failed to load profile");
      localStorage.removeItem("token");
      setTimeout(() => navigate("/login"), 1500);
    }
  };

  const fetchPlans = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const response = await axios.get("http://localhost:8082/api/plans", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPlans(response.data || []);
    } catch (err) {
      console.error("Error fetching plans:", err);
      setPlans([]);
    }
  };

  // ✅ NOTIFICATION PREFERENCE HANDLER
  const handlePrefChange = async (e) => {
    const preference = e.target.value;
    setNotifPref(preference);
    const token = localStorage.getItem("token");
    try {
      await axios.patch(
        "http://localhost:8080/api/users/me",
        { notifPref: preference },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("✅ Preference updated!");
    } catch (err) {
      alert("❌ Failed to update preference");
    }
  };

  const fetchAddons = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const response = await axios.get("http://localhost:8082/api/addons", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAddons(response.data || []);
    } catch (err) {
      console.error("Error fetching addons:", err);
      setAddons([]);
    }
  };

  const fetchRecommendations = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const userId = user?.id || 1;
      const response = await axios.get(`http://localhost:8082/api/recommendations?userId=${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRecommendations(response.data || []);
    } catch (err) {
      console.error("Error fetching recommendations:", err);
      setRecommendations([]);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      await axios.patch("http://localhost:8080/api/users/me", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setIsEditing(false);
      fetchUser();
    } catch (err) {
      alert("Failed to update profile");
    }
  };

  useEffect(() => {
    // Show a quick local estimate immediately, then request server estimate.
    if (tab !== "customize") {
      setCustomPrice(null);
      return;
    }
    if (!selectedPlan) {
      setCustomPrice(null);
      return;
    }

    const localEstimate =
      (Number(selectedPlan.price) || 0) +
      (selectedAddons || []).reduce((sum, a) => sum + (Number(a.price) || 0), 0);
    setCustomPrice(localEstimate);

    const token = localStorage.getItem("token");
    if (!token) return;
    axios
      .post(
        "http://localhost:8082/api/customize/estimate",
        {
          basePlanId: selectedPlan.id,
          selectedAddonIds: (selectedAddons || []).map((a) => a.id ?? a),
          save: false,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        const serverTotal = res.data?.totalPrice ?? res.data?.price ?? null;
        if (serverTotal !== null && serverTotal !== undefined) setCustomPrice(serverTotal);
      })
      .catch(() => {
        // keep local estimate if server call fails
      });
  }, [selectedPlan, selectedAddons, tab]);

  useEffect(() => {
    if (tab !== "freeform") return;
    const token = localStorage.getItem("token");
    if (!token) return;
    axios
      .post("http://localhost:8082/api/customize/quote", freeform, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setFreeformPrice(res.data.price))
      .catch(() => setFreeformPrice(null));
  }, [freeform, tab]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleCustomSave = () => {
    if (!selectedPlan) {
      alert("Please select a base plan before saving.");
      return;
    }
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    axios
      .post(
        "http://localhost:8082/api/customize",
        {
          basePlanId: selectedPlan.id,
          selectedAddonIds: (selectedAddons || []).map((a) => a.id ?? a),
          totalPrice: customPrice,
          customizedDescription: `Custom: ${selectedPlan?.name ?? ""} + ${selectedAddons?.length ?? 0} addon(s)`,
          save: true,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        setSavedCustomPlan(res.data);
        setTab("my-custom-plan");
      })
      .catch((err) => {
        console.error("Failed to save custom plan:", err);
        alert("Failed to save custom plan.");
      });
  };

  // ===== FREEFORM SAVE & ADD TO CART FUNCTION =====
  const handleFreeformSaveAndAddToCart = async () => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");
    if (!token || !userId) return alert("Not authenticated");

    try {
      // STEP 1: Create Freeform CustomPlan
      const customPlanResponse = await axios.post(
        "http://localhost:8082/api/customize/freeform",
        {
          dataLimitMb: freeform.dataLimitMb,
          voiceMinutes: freeform.voiceMinutes,
          smsCount: freeform.smsCount,
          validityDays: freeform.validityDays,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const customizePlanId = customPlanResponse.data.id;

      // STEP 2: Add to Cart immediately
      await axios.post(
        "http://localhost:8082/api/cart/add",
        {
          userId: Number(userId),
          planId: null,
          addonId: null,
          customizePlanId: customizePlanId,
          quantity: 1,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("✅ Freeform Plan saved and added to cart!");

      // STEP 3: Reset form
      setFreeform({
        dataLimitMb: 1000,
        voiceMinutes: 200,
        smsCount: 200,
        validityDays: 30,
      });

      // STEP 4: Switch to cart tab
      setTab("cart");
    } catch (error) {
      const msg = error?.response?.data?.message || error.message || "Failed to save and add to cart";
      console.error("❌ Error:", error);
      alert("❌ " + msg);
    }
  };

  const addToCart = async (itemId, itemType = "plan") => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");
    if (!token || !userId) return alert("Not authenticated");

    try {
      const payload = {
        userId: Number(userId),
        quantity: 1,
      };

      if (itemType === "addon") {
        payload.addonId = itemId;
      } else if (itemType === "customizePlan") {
        payload.customizePlanId = itemId;
      } else {
        payload.planId = itemId;
      }

      const response = await axios.post("http://localhost:8082/api/cart/add", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data?.success) {
        alert("✅ " + response.data.message);
      } else {
        alert("⚠️ " + (response.data?.message || "Could not add to cart"));
      }
    } catch (error) {
      const msg = error.response?.data?.message || error.message || "Failed to add item to cart.";
      alert("❌ " + msg);
      console.error(error);
    }
  };

  const addToCartCustomPlan = async (customizePlanId) => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");
    if (!token || !userId) return alert("Not authenticated");

    try {
      await axios.post(
        "http://localhost:8082/api/cart/add",
        {
          userId: Number(userId),
          planId: null,
          addonId: null,
          customizePlanId: customizePlanId,
          quantity: 1,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("✅ Custom Plan added to cart!");
      setTab("cart");
    } catch (error) {
      console.error("Failed to add custom plan to cart:", error);
      alert("❌ Failed to add to cart");
    }
  };

  if (loading) return <div className="dashboard-container">Loading...</div>;
  if (error)
    return (
      <div className="dashboard-container" style={{ color: "red", textAlign: "center" }}>
        {error}
      </div>
    );

  // compute dynamic margin-left for the main content area (so it uses full width when sidebar closed)
  const mainStyle = { marginLeft: sidebarOpen ? "320px" : "0" };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <span
          className="menu-toggle"
          onClick={() => setSidebarOpen((s) => !s)}
          style={{ color: "white" }}
        >
          &#9776;
        </span>

        <h1>Dashboard</h1>

        {/* Header right: cart + logout (uses CSS .header-right) */}
        <div className="header-right">
          <button
            className="btn-cart"
            onClick={() => {
              setTab("cart");
              setSidebarOpen(false);
            }}
            title="Go to cart"
          >
            🛒 My Cart
          </button>

          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </div>

      {/* Sidebar (extracted) */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        user={user}
        notifPref={notifPref}
        handlePrefChange={handlePrefChange}
        setIsEditing={setIsEditing}
        tab={tab}
        setTab={setTab}
      />

      {/* Overlay when sidebar open (optional) */}
      {sidebarOpen && (
        <div
          style={{
            position: "fixed",
            left: 320,
            top: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.05)",
            zIndex: 40,
          }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Profile Modal */}
      <ProfileModal
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        formData={formData}
        setFormData={setFormData}
        handleProfileUpdate={handleProfileUpdate}
      />

      {/* Buttons row */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          margin: "30px auto",
          maxWidth: "900px",
          justifyContent: "center",
          padding: "0 20px",
        }}
      >
        <button
          onClick={() => navigate("/notifications")}
          style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "#fff",
            border: "none",
            borderRadius: "12px",
            padding: "14px 32px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
            transition: "all 0.3s ease",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            minWidth: "200px",
            justifyContent: "center",
          }}
        >
          🔔 View Notifications
        </button>

        <button
          onClick={() => navigate("/orders")}
          style={{
            background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
            color: "#fff",
            border: "none",
            borderRadius: "12px",
            padding: "14px 32px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 4px 15px rgba(245, 87, 108, 0.4)",
            transition: "all 0.3s ease",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            minWidth: "200px",
            justifyContent: "center",
          }}
        >
          📋 Order History
        </button>
      </div>

      {/* Tabs area — main content: note dynamic margin-left controls centering */}
      <main className="main-content" style={{ ...mainStyle, marginTop: 30 }}>
        {tab === "plans" && (
          <ViewPlans
            plans={plans}
            onCompareToggle={toggleComparePlan}
            selectedComparePlans={comparePlans}
            onAddToCart={addToCart}
          />
        )}

        {tab === "addons" && <ViewAddons addons={addons} addToCart={addToCart} />}

        {tab === "customize" && (
          <CustomizePlan
            plans={plans}
            addons={addons}
            selectedPlan={selectedPlan}
            setSelectedPlan={setSelectedPlan}
            selectedAddons={selectedAddons}
            setSelectedAddons={setSelectedAddons}
            customPrice={customPrice}
            handleCustomSave={handleCustomSave}
          />
        )}

        {tab === "my-custom-plan" && savedCustomPlan && (
          <div className="customize-container">
            <h2>My Custom Plan</h2>
            <p>
              <strong>Description:</strong> {savedCustomPlan.customizedDescription}
            </p>
            <p>
              <strong>Total Price:</strong> ₹{Number(savedCustomPlan.totalPrice).toFixed(2)}
            </p>

            <button
              onClick={() => addToCartCustomPlan(savedCustomPlan.id)}
              style={{
                marginTop: 20,
                background: "#28a745",
                color: "white",
                border: "none",
                borderRadius: 8,
                padding: "10px 20px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        )}

        {tab === "freeform" && (
          <FreeformPlan
            freeform={freeform}
            setFreeform={setFreeform}
            freeformPrice={freeformPrice}
            handleFreeformSaveAndAddToCart={handleFreeformSaveAndAddToCart}
          />
        )}

        {tab === "recommendations" && (
          <Recommendations recommendations={recommendations} addToCart={addToCart} />
        )}

        {tab === "cart" && <MyCart />}
        {tab === "activePlan" && (
          <ActivePlanCard
            user={user}
            activePlan={{
              planName: "Value Combo Pack",
              totalPrice: 549,
              validityDays: 28,
              dataLimitMb: 2048,
              voiceMinutes: 300,
              smsCount: 1000,
              activatedDate: "2025-11-01",
              expiryDate: "2025-11-29",
              dataUsedMb: 512,
              voiceUsedMins: 45,
              smsUsed: 150,
              badge: "Most Popular",
            }}
            contact={{
              phone: "+91 98765 43210",
              email: "help@yourdomain.com",
            }}
          />
        )}
      </main>
    </div>
  );
}