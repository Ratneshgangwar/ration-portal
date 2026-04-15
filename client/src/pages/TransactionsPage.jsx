import React, { useState } from "react";

const TransactionsPage = ({ user }) => {
  const [transactions] = useState([
    {
      id: "TXN1001",
      date: "2024-04-05 10:30 AM",
      quantity: 20,
      method: "QR",
      shop: "FPS-01",
      status: "Completed",
    },
    {
      id: "TXN1002",
      date: "2024-03-05 09:15 AM",
      quantity: 15,
      method: "OTP",
      shop: "FPS-01",
      status: "Completed",
    },
    {
      id: "TXN1003",
      date: "2024-02-10 11:45 AM",
      quantity: 35,
      method: "QR",
      shop: "FPS-01",
      status: "Completed",
    },
    {
      id: "TXN1004",
      date: "2024-01-08 02:30 PM",
      quantity: 35,
      method: "OTP",
      shop: "FPS-01",
      status: "Completed",
    },
  ]);

  return (
    <div className="page-container">
      <div className="transactions-section">
        <h2>
          <i className="fas fa-history"></i> Complete Transaction History
        </h2>
        <div className="transactions-summary">
          <div className="summary-card">
            <i className="fas fa-chart-line"></i>
            <div>
              <div className="label">Total Transactions</div>
              <div className="value">{transactions.length}</div>
            </div>
          </div>
          <div className="summary-card">
            <i className="fas fa-sack-dollar"></i>
            <div>
              <div className="label">Total Quantity</div>
              <div className="value">
                {transactions.reduce((sum, t) => sum + t.quantity, 0)} kg
              </div>
            </div>
          </div>
          <div className="summary-card">
            <i className="fas fa-qrcode"></i>
            <div>
              <div className="label">QR Transactions</div>
              <div className="value">
                {transactions.filter((t) => t.method === "QR").length}
              </div>
            </div>
          </div>
        </div>

        <div className="transactions-table-container">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Date & Time</th>
                <th>Quantity (kg)</th>
                <th>Verification Method</th>
                <th>Shop ID</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id}>
                  <td>{txn.id}</td>
                  <td>{txn.date}</td>
                  <td>
                    <strong>{txn.quantity} kg</strong>
                  </td>
                  <td>
                    <span className="method-badge">{txn.method}</span>
                  </td>
                  <td>{txn.shop}</td>
                  <td>
                    <span className="status-badge completed">{txn.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TransactionsPage;
