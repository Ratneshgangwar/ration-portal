import React, { useState, useEffect } from "react";
import axios from "axios";

const BlockchainVerifyPage = () => {
  const [stats, setStats] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isValid, setIsValid] = useState(null);

  useEffect(() => {
    fetchBlockchainData();
  }, []);

  const fetchBlockchainData = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "http://localhost:5000/api/blockchain/stats",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (response.data.success) {
        setStats(response.data.stats);
        setTransactions(response.data.transactions);
        setIsValid(response.data.isValid);
      }
    } catch (error) {
      console.error("Failed to fetch blockchain data");
    } finally {
      setLoading(false);
    }
  };

  const verifyChain = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "http://localhost:5000/api/blockchain/verify",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (response.data.success) {
        setIsValid(response.data.isValid);
        alert(
          `Blockchain is ${response.data.isValid ? "✅ VALID" : "❌ INVALID"}`,
        );
      }
    } catch (error) {
      alert("Verification failed");
    }
  };

  if (loading)
    return <div className="loader-container">Loading blockchain data...</div>;

  return (
    <div className="blockchain-page">
      <div className="blockchain-header">
        <h1>
          <i className="fas fa-link"></i> Blockchain Verification
        </h1>
        <p>Immutable record of all ration transactions</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <i className="fas fa-cubes"></i>
          <div>
            <div className="label">Total Blocks</div>
            <div className="value">{stats?.totalBlocks || 0}</div>
          </div>
        </div>
        <div className={`stat-card ${isValid ? "highlight" : ""}`}>
          <i className="fas fa-shield-alt"></i>
          <div>
            <div className="label">Chain Status</div>
            <div className="value">{isValid ? "✓ VALID" : "✗ INVALID"}</div>
          </div>
        </div>
        <div className="stat-card">
          <i className="fas fa-microchip"></i>
          <div>
            <div className="label">Difficulty</div>
            <div className="value">{stats?.difficulty || 4}</div>
          </div>
        </div>
      </div>

      {/* Blockchain Transactions */}
      <div className="blockchain-transactions">
        <div className="section-header">
          <h2>
            <i className="fas fa-list"></i> Blockchain Ledger
          </h2>
          <button className="btn-secondary" onClick={verifyChain}>
            <i className="fas fa-check-double"></i> Verify Chain
          </button>
        </div>

        <div className="blockchain-table-container">
          <table className="blockchain-table">
            <thead>
              <tr>
                <th>Block #</th>
                <th>Transaction ID</th>
                <th>Ration Card</th>
                <th>Quantity</th>
                <th>Timestamp</th>
                <th>Block Hash</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, index) => (
                <tr key={index}>
                  <td>{tx.blockIndex}</td>
                  <td>{tx.data?.transactionId || "GENESIS"}</td>
                  <td>{tx.data?.rationCardNumber || "-"}</td>
                  <td>{tx.data?.quantity || "-"} kg</td>
                  <td>{new Date(tx.timestamp).toLocaleString()}</td>
                  <td className="hash-cell">{tx.hash?.substring(0, 16)}...</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="blockchain-info">
        <div className="info-card">
          <i className="fas fa-info-circle"></i>
          <h4>What is Blockchain?</h4>
          <p>
            Each block is cryptographically linked to previous block. Anyone can
            verify that no transaction has been tampered with.
          </p>
        </div>
        <div className="info-card">
          <i className="fas fa-check-circle"></i>
          <h4>Why Blockchain?</h4>
          <p>
            Every ration distribution is permanently recorded and cannot be
            altered, ensuring complete transparency.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BlockchainVerifyPage;
