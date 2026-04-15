import React from "react";

const AdminDashboard = ({ user }) => {
  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>
          <i className="fas fa-user-tie"></i> Admin Dashboard
        </h1>
        <p>Welcome back, {user?.name}!</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <i className="fas fa-users"></i>
          <div>
            <div className="label">Total Beneficiaries</div>
            <div className="value">2,845</div>
          </div>
        </div>
        <div className="stat-card">
          <i className="fas fa-store"></i>
          <div>
            <div className="label">Total Shops</div>
            <div className="value">24</div>
          </div>
        </div>
        <div className="stat-card">
          <i className="fas fa-chart-line"></i>
          <div>
            <div className="label">Total Distributions</div>
            <div className="value">18,670 kg</div>
          </div>
        </div>
      </div>

      <div className="action-bar">
        <button className="btn-primary">Create New User</button>
      </div>
    </div>
  );
};

export default AdminDashboard;
