import React from "react";

const HomePage = ({ setCurrentPage }) => {
  const features = [
    {
      icon: "fas fa-fingerprint",
      title: "2FA Security",
      desc: "OTP + QR verification for safe ration collection",
    },
    {
      icon: "fas fa-mobile-alt",
      title: "Easy Access",
      desc: "Check your ration status from anywhere",
    },
    {
      icon: "fas fa-chart-line",
      title: "Live Updates",
      desc: "Real-time tracking of your monthly quota",
    },
    {
      icon: "fas fa-history",
      title: "Full History",
      desc: "View all past ration transactions",
    },
  ];

  const steps = [
    { num: "01", title: "Register", desc: "Enter your ration card details" },
    { num: "02", title: "Verify", desc: "Get OTP on your mobile" },
    { num: "03", title: "Check", desc: "View your monthly quota" },
    { num: "04", title: "Collect", desc: "Use QR or OTP at shop" },
  ];

  const quickLinks = [
    {
      icon: "fas fa-phone-alt",
      title: "Helpline Numbers",
      action: "Helpline: 1800-XXX-XXXX",
    },
    {
      icon: "fas fa-map-marker-alt",
      title: "Find FPS Shop",
      action: "Nearest FPS: Sector 12",
    },
    {
      icon: "fas fa-calendar-alt",
      title: "Distribution Schedule",
      action: "Schedule: 1st-10th every month",
    },
    {
      icon: "fas fa-comment-dots",
      title: "File Complaint",
      action: "Grievance Portal",
    },
  ];

  const handleQuickLink = (message) => {
    alert(message);
  };

  return (
    <div className="homepage">
      {/* Hero Section */}
      <div className="hero">
        <div className="hero-content">
          <span className="hero-badge">Welcome to Annapurna</span>
          <h1>
            Get Your Ration
            <br />
            Digitally, Easily & Securely
          </h1>
          <p>
            India's most trusted digital ration distribution platform. Check
            your quota, track distribution, and collect ration using QR code or
            OTP.
          </p>
          <div className="hero-buttons">
            <button
              className="btn-primary"
              onClick={() => setCurrentPage("login")}
            >
              <i className="fas fa-id-card"></i> Access Your Ration
            </button>
            <button
              className="btn-outline"
              onClick={() => setCurrentPage("about")}
            >
              <i className="fas fa-info-circle"></i> Learn More
            </button>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <div className="number">2.8M+</div>
            <div className="label">Happy Families</div>
          </div>
          <div className="stat">
            <div className="number">18.6K+</div>
            <div className="label">Tons Distributed</div>
          </div>
          <div className="stat">
            <div className="number">24K+</div>
            <div className="label">Partner Shops</div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="how-it-works">
        <h2>How It Works?</h2>
        <p className="section-subtitle">Simple 4 steps to get your ration</p>
        <div className="steps">
          {steps.map((step, i) => (
            <div className="step-card" key={i}>
              <div className="step-number">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="features">
        <h2>Why Choose Annapurna?</h2>
        <p className="section-subtitle">
          Making ration distribution simple, transparent & secure
        </p>
        <div className="features-grid">
          {features.map((feature, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="quick-links">
        <h2>Quick Resources</h2>
        <div className="links-grid">
          {quickLinks.map((link, i) => (
            <div
              className="link-item"
              key={i}
              onClick={() => handleQuickLink(link.action)}
            >
              <i className={link.icon}></i>
              <span>{link.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
