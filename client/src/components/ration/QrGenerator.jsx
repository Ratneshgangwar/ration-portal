import React, { useState, useEffect, useRef } from "react";
import QRCode from "qrcode";

const QrGenerator = ({ rationCardNumber, onQRScanned }) => {
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const canvasRef = useRef(null);

  const generateQRCode = async () => {
    setIsLoading(true);
    try {
      const qrData = JSON.stringify({
        rationCardNumber: rationCardNumber,
        timestamp: Date.now(),
        type: "ration_collection",
      });

      const url = await QRCode.toDataURL(qrData, {
        width: 200,
        margin: 2,
        color: {
          dark: "#d97706",
          light: "#ffffff",
        },
      });
      setQrCodeUrl(url);

      // Save to localStorage for persistence
      localStorage.setItem(`qr_${rationCardNumber}`, url);
    } catch (error) {
      console.error("QR Generation Error:", error);
      alert("Failed to generate QR code");
    } finally {
      setIsLoading(false);
    }
  };

  const downloadQR = () => {
    if (qrCodeUrl) {
      const link = document.createElement("a");
      link.download = `ration_qr_${rationCardNumber}.png`;
      link.href = qrCodeUrl;
      link.click();
    }
  };

  useEffect(() => {
    if (rationCardNumber) {
      // Check if QR exists in localStorage
      const savedQR = localStorage.getItem(`qr_${rationCardNumber}`);
      if (savedQR) {
        setQrCodeUrl(savedQR);
      } else {
        generateQRCode();
      }
    }
  }, [rationCardNumber]);

  return (
    <div className="qr-generator">
      <h3>
        <i className="fas fa-qrcode"></i> QR Code for Distribution
      </h3>
      <p>Show this QR code at your nearest Fair Price Shop</p>

      <div className="qr-container">
        {isLoading ? (
          <div className="loader">Generating QR Code...</div>
        ) : qrCodeUrl ? (
          <img
            src={qrCodeUrl}
            alt="Ration QR Code"
            className="qr-image"
            ref={canvasRef}
          />
        ) : (
          <div className="qr-placeholder">
            <i className="fas fa-qrcode"></i>
            <p>Click to generate QR</p>
          </div>
        )}
      </div>

      <div className="qr-actions">
        <button
          className="btn-secondary"
          onClick={generateQRCode}
          disabled={isLoading}
        >
          <i className="fas fa-sync-alt"></i> Refresh QR
        </button>
        <button
          className="btn-secondary"
          onClick={downloadQR}
          disabled={!qrCodeUrl}
        >
          <i className="fas fa-download"></i> Download QR
        </button>
      </div>

      <div className="qr-info">
        <small>
          <i className="fas fa-info-circle"></i>
          QR code is unique to your ration card. Scan at FPS for instant
          verification.
        </small>
      </div>
    </div>
  );
};

export default QrGenerator;
