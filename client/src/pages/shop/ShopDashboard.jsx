import React from "react";

const ShopDashboard = ({ user }) => {
  return (
    <div className="shop-dashboard">
      <div className="dashboard-header">
        <h1>
          <i className="fas fa-store"></i> Shop Dashboard
        </h1>
        <p>Welcome back, {user?.name}!</p>
      </div>

      <div className="inventory-section">
        <h2>Current Inventory</h2>
        <div className="inventory-grid">
          <div className="inventory-card">
            <i className="fas fa-grain"></i>
            <div>
              <div className="label">Rice</div>
              <div className="value">500 kg</div>
            </div>
          </div>
          <div className="inventory-card">
            <i className="fas fa-wheat"></i>
            <div>
              <div className="label">Wheat</div>
              <div className="value">300 kg</div>
            </div>
          </div>
          <div className="inventory-card">
            <i className="fas fa-cube"></i>
            <div>
              <div className="label">Sugar</div>
              <div className="value">100 kg</div>
            </div>
          </div>
        </div>
      </div>

      <div className="verify-section">
        <h2>Verify & Distribute Ration</h2>
        <div className="verify-input">
          <input type="text" placeholder="Enter Ration Card Number" />
          <button className="btn-primary">Verify</button>
        </div>
      </div>
    </div>
  );
};

export default ShopDashboard;
