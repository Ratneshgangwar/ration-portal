import React, { useState } from "react";
import axios from "axios";

const OtpGenerator = ({ rationCardNumber, mobileNumber, onOtpVerified }) => {
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [timer, setTimer] = useState(0);

  const generateAndSendOTP = async () => {
    setIsLoading(true);
    try {
      // Generate random 6-digit OTP
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(otp);

      // Send OTP to backend
      const response = await axios.post(
        "http://localhost:5000/api/ration/send-otp",
        {
          rationCardNumber,
          mobileNumber,
          otp,
        },
      );

      if (response.data.success) {
        setOtpSent(true);
        setTimer(300); // 5 minutes timer
        startTimer();
        alert(`OTP sent to ${mobileNumber}\nDemo OTP: ${otp}`);
      }
    } catch (error) {
      console.error("OTP Send Error:", error);
      alert("Failed to send OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const startTimer = () => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setOtpSent(false);
          setGeneratedOtp("");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const verifyOTP = async () => {
    if (enteredOtp === generatedOtp) {
      try {
        const response = await axios.post(
          "http://localhost:5000/api/ration/verify-otp",
          {
            rationCardNumber,
            otp: enteredOtp,
          },
        );

        if (response.data.success) {
          alert("OTP Verified Successfully!");
          onOtpVerified(true);
        }
      } catch (error) {
        alert("Verification failed. Please try again.");
      }
    } else {
      alert("Invalid OTP. Please try again.");
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="otp-generator">
      <h3>
        <i className="fas fa-key"></i> OTP Verification
      </h3>
      <p>Generate OTP for secure ration collection</p>

      {!otpSent ? (
        <button
          className="btn-primary"
          onClick={generateAndSendOTP}
          disabled={isLoading}
        >
          <i className="fas fa-envelope"></i>
          {isLoading ? "Sending..." : "Generate & Send OTP"}
        </button>
      ) : (
        <div className="otp-verification">
          <div className="otp-timer">
            <i className="fas fa-hourglass-half"></i>
            Valid for: {formatTime(timer)}
          </div>

          <div className="input-group">
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              maxLength="6"
              value={enteredOtp}
              onChange={(e) => setEnteredOtp(e.target.value)}
              className="otp-input"
            />
          </div>

          <button className="btn-primary" onClick={verifyOTP}>
            <i className="fas fa-check-circle"></i> Verify OTP
          </button>

          <button
            className="btn-secondary"
            onClick={generateAndSendOTP}
            style={{ marginTop: "10px" }}
          >
            <i className="fas fa-redo-alt"></i> Resend OTP
          </button>
        </div>
      )}

      <div className="otp-info">
        <small>
          <i className="fas fa-info-circle"></i>
          OTP will be sent to your registered mobile number
        </small>
      </div>
    </div>
  );
};

export default OtpGenerator;
