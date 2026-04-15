import React, { useState, useEffect } from "react";
import axios from "axios";

const OfficerDashboard = () => {
  const [stats, setStats] = useState(null);
  const [allocations, setAllocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAllocateModal, setShowAllocateModal] = useState(false);
  const [allocationData, setAllocationData] = useState({
    shopId: "",
    month: new Date().toLocaleString("default", {
      month: "long",
      year: "numeric",
    }),
    commodities: { rice: 0, wheat: 0, sugar: 0 },
    totalQuantity: 0,
  });

  useEffect(() => {
    fetchDashboard();
    fetchAllocations();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "http://localhost:5000/api/officer/dashboard",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (response.data.success) {
        setStats(response.data.stats);
      }
    } catch (error) {
      console.error("Failed to fetch dashboard");
    }
  };

  const fetchAllocations = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "http://localhost:5000/api/officer/allocations",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (response.data.success) {
        setAllocations(response.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch allocations");
    } finally {
      setLoading(false);
    }
  };

  const handleAllocate = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:5000/api/officer/allocate",
        allocationData,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (response.data.success) {
        alert("Ration allocated successfully!");
        setShowAllocateModal(false);
        fetchAllocations();
      }
    } catch (error) {
      alert(error.response?.data?.message || "Allocation failed");
    }
  };

  const updateStatus = async (allocationId, status) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        "http://localhost:5000/api/officer/allocation-status",
        { allocationId, status },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (response.data.success) {
        alert("Status updated!");
        fetchAllocations();
      }
    } catch (error) {
      alert("Update failed");
    }
  };

  if (loading)
    return <div className="loader-container">Loading dashboard...</div>;

  return (
    <div className="officer-dashboard">
      <div className="dashboard-header">
        <h1>
          <i className="fas fa-user-tie"></i> Officer Dashboard
        </h1>
        <button
          className="btn-primary"
          onClick={() => setShowAllocateModal(true)}
        >
          <i className="fas fa-plus"></i> Allocate New Ration
        </button>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <i className="fas fa-users"></i>
          <div>
            <div className="label">Total Beneficiaries</div>
            <div className="value">{stats?.totalBeneficiaries || 0}</div>
          </div>
        </div>
        <div className="stat-card">
          <i className="fas fa-store"></i>
          <div>
            <div className="label">Total Shops</div>
            <div className="value">{stats?.totalShops || 0}</div>
          </div>
        </div>
        <div className="stat-card">
          <i className="fas fa-sack-dollar"></i>
          <div>
            <div className="label">Total Allocated</div>
            <div className="value">{stats?.totalAllocated || 0} kg</div>
          </div>
        </div>
        <div className="stat-card">
          <i className="fas fa-chart-line"></i>
          <div>
            <div className="label">Total Distributions</div>
            <div className="value">{stats?.totalDistributions || 0}</div>
          </div>
        </div>
      </div>

      {/* Allocations Table */}
      <div className="allocations-section">
        <h2>
          <i className="fas fa-truck"></i> Ration Allocations Tracking
        </h2>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Allocation ID</th>
                <th>Shop Name</th>
                <th>Month</th>
                <th>Total Quantity</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {allocations.map((alloc) => (
                <tr key={alloc.allocationId}>
                  <td>{alloc.allocationId}</td>
                  <td>{alloc.shopName}</td>
                  <td>{alloc.month}</td>
                  <td>{alloc.totalQuantity} kg</td>
                  <td>
                    <span className={`status-badge ${alloc.status}`}>
                      {alloc.status === "pending"
                        ? "⏳ Pending"
                        : alloc.status === "in_transit"
                          ? "🚚 In Transit"
                          : alloc.status === "delivered"
                            ? "✅ Delivered"
                            : "✓ Completed"}
                    </span>
                  </td>
                  <td>
                    <select
                      onChange={(e) =>
                        updateStatus(alloc.allocationId, e.target.value)
                      }
                      value={alloc.status}
                    >
                      <option value="pending">Pending</option>
                      <option value="in_transit">In Transit</option>
                      <option value="delivered">Delivered</option>
                      <option value="completed">Completed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Allocation Modal */}
      {showAllocateModal && (
        <div className="modal-overlay">
          <div className="modal-content large">
            <div className="modal-header">
              <h3>Allocate Ration to Shop</h3>
              <button
                className="close-btn"
                onClick={() => setShowAllocateModal(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Shop ID</label>
                <input
                  type="text"
                  placeholder="Enter Shop ID"
                  onChange={(e) =>
                    setAllocationData({
                      ...allocationData,
                      shopId: e.target.value,
                    })
                  }
                />
              </div>
              <div className="form-group">
                <label>Month</label>
                <input type="text" value={allocationData.month} readOnly />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Rice (kg)</label>
                  <input
                    type="number"
                    placeholder="Rice quantity"
                    onChange={(e) =>
                      setAllocationData({
                        ...allocationData,
                        commodities: {
                          ...allocationData.commodities,
                          rice: parseInt(e.target.value),
                        },
                        totalQuantity:
                          parseInt(e.target.value) +
                          allocationData.commodities.wheat +
                          allocationData.commodities.sugar,
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label>Wheat (kg)</label>
                  <input
                    type="number"
                    placeholder="Wheat quantity"
                    onChange={(e) =>
                      setAllocationData({
                        ...allocationData,
                        commodities: {
                          ...allocationData.commodities,
                          wheat: parseInt(e.target.value),
                        },
                        totalQuantity:
                          allocationData.commodities.rice +
                          parseInt(e.target.value) +
                          allocationData.commodities.sugar,
                      })
                    }
                  />
                </div>
                <div className="form-group">
                  <label>Sugar (kg)</label>
                  <input
                    type="number"
                    placeholder="Sugar quantity"
                    onChange={(e) =>
                      setAllocationData({
                        ...allocationData,
                        commodities: {
                          ...allocationData.commodities,
                          sugar: parseInt(e.target.value),
                        },
                        totalQuantity:
                          allocationData.commodities.rice +
                          allocationData.commodities.wheat +
                          parseInt(e.target.value),
                      })
                    }
                  />
                </div>
              </div>
              <div className="form-group">
                <label>
                  Total Quantity:{" "}
                  <strong>{allocationData.totalQuantity} kg</strong>
                </label>
              </div>
              <button className="btn-primary" onClick={handleAllocate}>
                Allocate Ration
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OfficerDashboard;
