import React, { useState } from "react";
import axios from "axios";

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("beneficiary");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    console.log("Attempting login with:", { username, password, role });

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          username,
          password,
          role,
        },
      );

      console.log("Login response:", response.data);

      if (response.data.success) {
        // Store token and user data
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        localStorage.setItem("role", response.data.user.role);

        // Call the onLogin callback
        if (onLogin) {
          onLogin(response.data.user);
        }

        // Force redirect to dashboard
        window.location.href = "/dashboard";
      } else {
        setError(response.data.message || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err);
      if (err.response) {
        setError(err.response.data?.message || "Server error");
      } else if (err.request) {
        setError(
          "Cannot connect to server. Make sure backend is running on port 5000",
        );
      } else {
        setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = () => {
    if (role === "beneficiary") {
      setUsername("RC1234567890");
      setPassword("123456");
    } else if (role === "shop_keeper") {
      setUsername("FPS123");
      setPassword("shop123");
    } else if (role === "admin") {
      setUsername("ADMIN001");
      setPassword("admin123");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <i className="fas fa-id-card"></i>
          <h2>Login to Annapurna</h2>
          <p>Select your role and enter credentials</p>
        </div>

        {/* Role Selection */}
        <div className="role-selector">
          <button
            type="button"
            className={role === "beneficiary" ? "active" : ""}
            onClick={() => setRole("beneficiary")}
          >
            <i className="fas fa-user"></i> Beneficiary
          </button>
          <button
            type="button"
            className={role === "shop_keeper" ? "active" : ""}
            onClick={() => setRole("shop_keeper")}
          >
            <i className="fas fa-store"></i> Shop Keeper
          </button>
          <button
            type="button"
            className={role === "admin" ? "active" : ""}
            onClick={() => setRole("admin")}
          >
            <i className="fas fa-user-tie"></i> Admin
          </button>
        </div>

        {error && (
          <div
            className="error-message"
            style={{
              color: "red",
              marginBottom: "15px",
              padding: "10px",
              background: "#ffe0e0",
              borderRadius: "8px",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>
              {role === "beneficiary"
                ? "Ration Card Number"
                : role === "shop_keeper"
                  ? "Shop Code / Mobile Number"
                  : "Admin ID / Email"}
            </label>
            <input
              type="text"
              placeholder={`Enter ${
                role === "beneficiary"
                  ? "ration card number"
                  : role === "shop_keeper"
                    ? "shop code"
                    : "admin ID"
              }`}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? (
              <i className="fas fa-spinner fa-spin"></i>
            ) : (
              <i className="fas fa-sign-in-alt"></i>
            )}
            {loading ? " Logging in..." : " Login"}
          </button>
        </form>

        <button
          type="button"
          className="demo-btn"
          onClick={fillDemoCredentials}
        >
          <i className="fas fa-key"></i> Use Demo Credentials
        </button>

        <div className="demo-info">
          <p>
            <strong>Demo Credentials:</strong>
          </p>
          <p>👤 Beneficiary: RC1234567890 / 123456</p>
          <p>🏪 Shop Keeper: FPS123 / shop123</p>
          <p>👑 Admin: ADMIN001 / admin123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
