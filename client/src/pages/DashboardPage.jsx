import React from "react";

const DashboardPage = ({ user }) => {
  return (
    <div className="dashboard-page">
      <div className="welcome-card">
        <h2>Welcome back, {user?.name || "Beneficiary"}! 👋</h2>
        <p>Your ration card is active. Here's your monthly summary.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <i className="fas fa-id-card"></i>
          <div>
            <div className="label">Ration Card No.</div>
            <div className="value">
              {user?.rationCardNumber || "RC1234567890"}
            </div>
          </div>
        </div>
        <div className="stat-card">
          <i className="fas fa-users"></i>
          <div>
            <div className="label">Family Members</div>
            <div className="value">4</div>
          </div>
        </div>
        <div className="stat-card">
          <i className="fas fa-sack-dollar"></i>
          <div>
            <div className="label">Monthly Entitlement</div>
            <div className="value">35 kg</div>
          </div>
        </div>
        <div className="stat-card highlight">
          <i className="fas fa-hourglass-half"></i>
          <div>
            <div className="label">Remaining Quota</div>
            <div className="value">15 kg</div>
          </div>
        </div>
      </div>

      <div className="twofa-section">
        <h2>
          <i className="fas fa-shield-alt"></i> Two-Factor Authentication
        </h2>
        <div className="twofa-grid">
          <div className="otp-generator">
            <i className="fas fa-key"></i>
            <h3>OTP Verification</h3>
            <button className="btn-primary">Generate OTP</button>
          </div>
          <div className="qr-generator">
            <i className="fas fa-qrcode"></i>
            <h3>QR Code</h3>
            <div className="qr-container">
              <i
                className="fas fa-qrcode"
                style={{ fontSize: "100px", color: "#e67e22" }}
              ></i>
            </div>
          </div>
        </div>
      </div>

      <div className="recent-transactions">
        <h3>Recent Transactions</h3>
        <div className="transaction-list">
          <div className="transaction-item">
            <div>05 Apr 2024 - 20 kg collected</div>
            <div className="txn-status completed">Completed</div>
          </div>
          <div className="transaction-item">
            <div>05 Mar 2024 - 15 kg collected</div>
            <div className="txn-status completed">Completed</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
