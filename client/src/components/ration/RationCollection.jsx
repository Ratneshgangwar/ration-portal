import React, { useState } from "react";
import axios from "axios";

const RationCollection = ({ user, stats, isOtpVerified }) => {
  const [isCollecting, setIsCollecting] = useState(false);
  const [collectionStatus, setCollectionStatus] = useState(null);

  const collectRation = async (method) => {
    setIsCollecting(true);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:5000/api/ration/collect",
        {
          rationCardNumber: user?.rationCardNumber,
          method: method,
          quantity: stats?.remaining || 15,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (response.data.success) {
        setCollectionStatus({
          success: true,
          message: `Successfully collected ${stats?.remaining || 15} kg of ration via ${method}!`,
          quantity: stats?.remaining || 15,
        });

        // Refresh dashboard after 2 seconds
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      }
    } catch (error) {
      setCollectionStatus({
        success: false,
        message:
          error.response?.data?.message ||
          "Collection failed. Please try again.",
      });
    } finally {
      setIsCollecting(false);
    }
  };

  return (
    <div className="ration-collection">
      <h3>
        <i className="fas fa-truck"></i> Collect Ration
      </h3>

      {collectionStatus && (
        <div
          className={`collection-alert ${collectionStatus.success ? "success" : "error"}`}
        >
          <i
            className={`fas fa-${collectionStatus.success ? "check-circle" : "exclamation-circle"}`}
          ></i>
          {collectionStatus.message}
        </div>
      )}

      <div className="collection-options">
        <div className="collection-card">
          <i className="fas fa-key"></i>
          <h4>Collect via OTP</h4>
          <p>Use OTP verification at FPS</p>
          <button
            className="btn-primary"
            onClick={() => collectRation("OTP")}
            disabled={!isOtpVerified || isCollecting || stats?.remaining === 0}
          >
            {isCollecting ? "Processing..." : "Collect Now"}
          </button>
          {!isOtpVerified && <small>Please verify OTP first</small>}
        </div>

        <div className="collection-card">
          <i className="fas fa-qrcode"></i>
          <h4>Collect via QR</h4>
          <p>Scan QR code at the shop</p>
          <button
            className="btn-primary"
            onClick={() => collectRation("QR")}
            disabled={isCollecting || stats?.remaining === 0}
          >
            {isCollecting ? "Processing..." : "Show QR to Shop"}
          </button>
        </div>
      </div>

      {stats?.remaining === 0 && (
        <div className="quota-exhausted">
          <i className="fas fa-check-circle"></i>
          You have received your full monthly quota!
        </div>
      )}
    </div>
  );
};

export default RationCollection;
