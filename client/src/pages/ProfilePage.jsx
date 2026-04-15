import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [aadhaarData, setAadhaarData] = useState({
    aadhaarNumber: "",
    otp: "",
    step: "input",
  });
  const [showAadhaarModal, setShowAadhaarModal] = useState(false);
  const [showRationModal, setShowRationModal] = useState(false);
  const [familyMembers, setFamilyMembers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchProfile();
    fetchFamilyMembers();
    fetchTransactions();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "http://localhost:5000/api/user/profile",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (response.data.success) {
        setProfile(response.data.data);
        setFormData(response.data.data);
      }
    } catch (error) {
      console.error("Failed to load profile");
      // Demo data if API fails
      setProfile({
        rationCardNumber: "RC1234567890",
        name: "Aarav Sharma",
        headName: "Aarav Sharma",
        mobileNumber: "9876543210",
        email: "aarav.sharma@example.com",
        address: "Sector 12, Main Road, New Delhi - 110001",
        familyMembers: 4,
        monthlyEntitlement: 35,
        distributedThisMonth: 20,
        remainingQuota: 15,
        cardType: "BPL",
        validUpto: "2025-12-31",
        isVerified: true,
        isAadhaarVerified: true,
        aadhaarNumber: "XXXX-XXXX-1234",
        profilePhoto: null,
        lastDistributionDate: "2024-04-05",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchFamilyMembers = async () => {
    // Demo family members data
    setFamilyMembers([
      {
        id: "M1",
        name: "Aarav Sharma",
        relation: "Self",
        age: 45,
        aadhaar: "XXXX-XXXX-1111",
        isActive: true,
      },
      {
        id: "M2",
        name: "Priya Sharma",
        relation: "Spouse",
        age: 42,
        aadhaar: "XXXX-XXXX-2222",
        isActive: true,
      },
      {
        id: "M3",
        name: "Rohan Sharma",
        relation: "Son",
        age: 18,
        aadhaar: "XXXX-XXXX-3333",
        isActive: true,
      },
      {
        id: "M4",
        name: "Sneha Sharma",
        relation: "Daughter",
        age: 15,
        aadhaar: "XXXX-XXXX-4444",
        isActive: true,
      },
    ]);
  };

  const fetchTransactions = async () => {
    // Demo transaction history
    setTransactions([
      {
        id: "TXN001",
        date: "2024-04-05",
        quantity: 20,
        method: "QR",
        shop: "FPS-01",
        status: "Completed",
      },
      {
        id: "TXN002",
        date: "2024-03-05",
        quantity: 15,
        method: "OTP",
        shop: "FPS-01",
        status: "Completed",
      },
      {
        id: "TXN003",
        date: "2024-02-10",
        quantity: 35,
        method: "QR",
        shop: "FPS-01",
        status: "Completed",
      },
    ]);
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Photo size should be less than 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.put(
          "http://localhost:5000/api/user/profile-photo",
          { profilePhoto: reader.result },
          { headers: { Authorization: `Bearer ${token}` } },
        );
        if (response.data.success) {
          setProfile({ ...profile, profilePhoto: reader.result });
          alert("Profile photo updated successfully!");
        }
      } catch (error) {
        alert("Failed to update photo");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSendAadhaarOTP = async () => {
    if (!aadhaarData.aadhaarNumber || aadhaarData.aadhaarNumber.length !== 12) {
      alert("Please enter valid 12-digit Aadhaar number");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:5000/api/aadhaar/generate-otp",
        { aadhaarNumber: aadhaarData.aadhaarNumber },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (response.data.success) {
        alert(`OTP sent! Demo OTP: ${response.data.demoOtp}`);
        setAadhaarData({ ...aadhaarData, step: "verify" });
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to send OTP");
    }
  };

  const handleVerifyAadhaarOTP = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:5000/api/aadhaar/verify-otp",
        { aadhaarNumber: aadhaarData.aadhaarNumber, otp: aadhaarData.otp },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (response.data.success) {
        alert("Aadhaar verified successfully!");
        setProfile({
          ...profile,
          isAadhaarVerified: true,
          aadhaarNumber: aadhaarData.aadhaarNumber,
        });
        setShowAadhaarModal(false);
        setAadhaarData({ aadhaarNumber: "", otp: "", step: "input" });
      }
    } catch (error) {
      alert(error.response?.data?.message || "Verification failed");
    }
  };

  const handleUpdateProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        "http://localhost:5000/api/user/profile",
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (response.data.success) {
        setProfile(response.data.data);
        setIsEditing(false);
        alert("Profile updated successfully");
      }
    } catch (error) {
      alert("Update failed");
    }
  };

  const downloadRationCard = () => {
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
            <html>
            <head>
                <title>E-Ration Card - ${profile?.rationCardNumber}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 40px; background: #f5f5f5; }
                    .card { max-width: 800px; margin: 0 auto; background: white; border-radius: 16px; padding: 30px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
                    .header { text-align: center; border-bottom: 2px solid #e67e22; padding-bottom: 20px; margin-bottom: 20px; }
                    .header h1 { color: #e67e22; margin: 0; }
                    .header p { margin: 5px 0; color: #666; }
                    .details { margin: 20px 0; }
                    .row { display: flex; margin: 10px 0; padding: 8px; border-bottom: 1px solid #eee; }
                    .label { font-weight: bold; width: 180px; color: #555; }
                    .value { flex: 1; color: #333; }
                    .family-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                    .family-table th, .family-table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    .family-table th { background: #f5f5f5; }
                    .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #666; }
                    .qr-code { text-align: center; margin: 20px 0; }
                </style>
            </head>
            <body>
                <div class="card">
                    <div class="header">
                        <h1>Annapurna Ration Card</h1>
                        <p>Government of India - Ministry of Consumer Affairs</p>
                        <p><strong>Ration Card No: ${profile?.rationCardNumber}</strong></p>
                    </div>
                    <div class="details">
                        <div class="row"><div class="label">Head of Family:</div><div class="value">${profile?.name}</div></div>
                        <div class="row"><div class="label">Address:</div><div class="value">${profile?.address}</div></div>
                        <div class="row"><div class="label">Card Type:</div><div class="value">${profile?.cardType}</div></div>
                        <div class="row"><div class="label">Total Family Members:</div><div class="value">${profile?.familyMembers}</div></div>
                        <div class="row"><div class="label">Monthly Entitlement:</div><div class="value">${profile?.monthlyEntitlement} kg</div></div>
                        <div class="row"><div class="label">Valid Upto:</div><div class="value">${new Date(profile?.validUpto).toLocaleDateString()}</div></div>
                    </div>
                    <h3>Family Members</h3>
                    <table class="family-table">
                        <thead><tr><th>Name</th><th>Relation</th><th>Age</th></tr></thead>
                        <tbody>
                            ${familyMembers.map((m) => `<tr><td>${m.name}</td><td>${m.relation}</td><td>${m.age}</td></tr>`).join("")}
                        </tbody>
                    </table>
                    <div class="footer">
                        <p>This is a digitally generated document. Valid with QR code verification at Fair Price Shops.</p>
                        <p>Generated on: ${new Date().toLocaleString()}</p>
                    </div>
                </div>
            </body>
            </html>
        `);
    printWindow.document.close();
    printWindow.print();
  };

  if (loading)
    return <div className="loader-container">Loading profile...</div>;

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1>
          <i className="fas fa-id-card"></i> My Ration Profile
        </h1>
        <button
          className="btn-outline"
          onClick={() => setIsEditing(!isEditing)}
        >
          <i className="fas fa-edit"></i>{" "}
          {isEditing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      {/* Main Profile Card */}
      <div className="profile-main-card">
        {/* Left Side - Photo & Basic Info */}
        <div className="profile-left">
          <div className="profile-photo-container">
            {profile?.profilePhoto ? (
              <img
                src={profile.profilePhoto}
                alt="Profile"
                className="profile-photo"
              />
            ) : (
              <div className="profile-photo-placeholder">
                <i className="fas fa-user-circle"></i>
              </div>
            )}
            <button
              className="upload-photo-btn"
              onClick={() => fileInputRef.current.click()}
            >
              <i className="fas fa-camera"></i>
            </button>
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: "none" }}
              accept="image/*"
              onChange={handlePhotoUpload}
            />
          </div>
          <h2>{profile?.name}</h2>
          <p className="ration-card-no">
            <i className="fas fa-id-card"></i> {profile?.rationCardNumber}
          </p>
          <div
            className={`verification-badge ${profile?.isVerified ? "verified" : "pending"}`}
          >
            <i
              className={`fas ${profile?.isVerified ? "fa-check-circle" : "fa-clock"}`}
            ></i>
            {profile?.isVerified ? "Verified Account" : "Pending Verification"}
          </div>
        </div>

        {/* Right Side - Ration Details */}
        <div className="profile-right">
          <div className="ration-stats-grid">
            <div className="ration-stat">
              <div className="stat-icon">
                <i className="fas fa-users"></i>
              </div>
              <div className="stat-info">
                <div className="stat-label">Family Members</div>
                <div className="stat-value">{profile?.familyMembers}</div>
              </div>
            </div>
            <div className="ration-stat">
              <div className="stat-icon">
                <i className="fas fa-sack-dollar"></i>
              </div>
              <div className="stat-info">
                <div className="stat-label">Monthly Quota</div>
                <div className="stat-value">
                  {profile?.monthlyEntitlement} kg
                </div>
              </div>
            </div>
            <div className="ration-stat highlight">
              <div className="stat-icon">
                <i className="fas fa-hourglass-half"></i>
              </div>
              <div className="stat-info">
                <div className="stat-label">Remaining This Month</div>
                <div className="stat-value">
                  {profile?.remainingQuota ||
                    profile?.monthlyEntitlement -
                      profile?.distributedThisMonth}{" "}
                  kg
                </div>
              </div>
            </div>
            <div className="ration-stat">
              <div className="stat-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="stat-info">
                <div className="stat-label">This Month Collected</div>
                <div className="stat-value">
                  {profile?.distributedThisMonth || 0} kg
                </div>
              </div>
            </div>
            <div className="ration-stat">
              <div className="stat-icon">
                <i className="fas fa-calendar-alt"></i>
              </div>
              <div className="stat-info">
                <div className="stat-label">Last Distribution</div>
                <div className="stat-value">
                  {profile?.lastDistributionDate
                    ? new Date(
                        profile.lastDistributionDate,
                      ).toLocaleDateString()
                    : "Not yet"}
                </div>
              </div>
            </div>
            <div className="ration-stat">
              <div className="stat-icon">
                <i className="fas fa-tag"></i>
              </div>
              <div className="stat-info">
                <div className="stat-label">Card Type</div>
                <div className="stat-value">{profile?.cardType}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Aadhaar Status Card */}
      <div className="aadhaar-status-card">
        <div className="status-header">
          <i className="fas fa-id-card"></i>
          <h4>Aadhaar Verification Status</h4>
        </div>
        {profile?.isAadhaarVerified ? (
          <div className="status-verified">
            <i className="fas fa-check-circle"></i>
            <div>
              <span>✅ Aadhaar Verified</span>
              <small>Aadhaar Number: {profile?.aadhaarNumber}</small>
            </div>
          </div>
        ) : (
          <div className="status-pending">
            <i className="fas fa-exclamation-triangle"></i>
            <div>
              <span>⚠️ Aadhaar Not Verified</span>
              <small>Please verify your Aadhaar to continue</small>
              <button
                className="btn-primary"
                onClick={() => setShowAadhaarModal(true)}
              >
                <i className="fas fa-id-card"></i> Verify Aadhaar Now
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Family Members Section */}
      <div className="family-section">
        <div className="section-header">
          <h3>
            <i className="fas fa-users"></i> Family Members
          </h3>
          <button
            className="btn-secondary"
            onClick={() => alert("Add family member feature coming soon")}
          >
            <i className="fas fa-plus"></i> Add Member
          </button>
        </div>
        <div className="family-table-container">
          <table className="family-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Relation</th>
                <th>Age</th>
                <th>Aadhaar Number</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {familyMembers.map((member) => (
                <tr key={member.id}>
                  <td>
                    <i className="fas fa-user-circle"></i> {member.name}
                  </td>
                  <td>{member.relation}</td>
                  <td>{member.age} years</td>
                  <td>{member.aadhaar}</td>
                  <td>
                    <span className="status-badge active">Active</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="transactions-section">
        <h3>
          <i className="fas fa-history"></i> Recent Ration Collections
        </h3>
        <div className="transaction-list">
          {transactions.map((txn) => (
            <div className="transaction-item" key={txn.id}>
              <div className="txn-left">
                <div className="txn-date">{txn.date}</div>
                <div className="txn-shop">
                  <i className="fas fa-store"></i> {txn.shop}
                </div>
              </div>
              <div className="txn-center">
                <div className="txn-quantity">{txn.quantity} kg</div>
                <div className="txn-method">
                  <span className="method-badge">{txn.method}</span>
                </div>
              </div>
              <div className="txn-right">
                <div className="txn-status completed">{txn.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Profile Details Edit Section */}
      <div className="profile-details-card">
        <h3>
          <i className="fas fa-info-circle"></i> Personal Information
        </h3>
        {isEditing ? (
          <div className="edit-form">
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label>Mobile Number</label>
                <input
                  value={formData.mobileNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, mobileNumber: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
              <div className="form-group">
                <label>Address</label>
                <textarea
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="form-buttons">
              <button className="btn-primary" onClick={handleUpdateProfile}>
                Save Changes
              </button>
              <button
                className="btn-secondary"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="info-grid">
            <div className="info-row">
              <span className="info-label">Ration Card Number:</span>
              <span className="info-value">{profile?.rationCardNumber}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Full Name:</span>
              <span className="info-value">{profile?.name}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Mobile Number:</span>
              <span className="info-value">{profile?.mobileNumber}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Email:</span>
              <span className="info-value">
                {profile?.email || "Not provided"}
              </span>
            </div>
            <div className="info-row">
              <span className="info-label">Address:</span>
              <span className="info-value">{profile?.address}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Card Type:</span>
              <span className="info-value">{profile?.cardType}</span>
            </div>
            <div className="info-row">
              <span className="info-label">Valid Upto:</span>
              <span className="info-value">
                {new Date(profile?.validUpto).toLocaleDateString()}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="profile-action-buttons">
        <button className="btn-primary" onClick={downloadRationCard}>
          <i className="fas fa-download"></i> Download E-Ration Card
        </button>
        <button
          className="btn-secondary"
          onClick={() => alert("Change password feature coming soon")}
        >
          <i className="fas fa-key"></i> Change Password
        </button>
      </div>

      {/* Aadhaar Verification Modal */}
      {showAadhaarModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>
                <i className="fas fa-id-card"></i> Verify Aadhaar Number
              </h3>
              <button
                className="close-btn"
                onClick={() => setShowAadhaarModal(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              {aadhaarData.step === "input" ? (
                <>
                  <div className="input-group">
                    <label>Enter 12-digit Aadhaar Number</label>
                    <input
                      type="text"
                      maxLength="12"
                      placeholder="1234 5678 9012"
                      value={aadhaarData.aadhaarNumber}
                      onChange={(e) =>
                        setAadhaarData({
                          ...aadhaarData,
                          aadhaarNumber: e.target.value.replace(/\D/g, ""),
                        })
                      }
                    />
                  </div>
                  <button
                    className="btn-primary"
                    onClick={handleSendAadhaarOTP}
                  >
                    <i className="fas fa-paper-plane"></i> Send OTP
                  </button>
                </>
              ) : (
                <>
                  <div className="input-group">
                    <label>Enter OTP sent to your registered mobile</label>
                    <input
                      type="text"
                      maxLength="6"
                      placeholder="Enter 6-digit OTP"
                      value={aadhaarData.otp}
                      onChange={(e) =>
                        setAadhaarData({ ...aadhaarData, otp: e.target.value })
                      }
                    />
                    <small>Demo OTP: 123456</small>
                  </div>
                  <button
                    className="btn-primary"
                    onClick={handleVerifyAadhaarOTP}
                  >
                    <i className="fas fa-check-circle"></i> Verify OTP
                  </button>
                  <button
                    className="btn-secondary"
                    onClick={() =>
                      setAadhaarData({ ...aadhaarData, step: "input" })
                    }
                  >
                    Back
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
