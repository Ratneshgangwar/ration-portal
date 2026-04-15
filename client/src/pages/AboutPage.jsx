import React, { useState } from "react";

const AboutPage = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const benefits = [
    {
      icon: "fas fa-mobile-alt",
      title: "Easy Access",
      desc: "Check ration status anytime from mobile",
    },
    {
      icon: "fas fa-shield-alt",
      title: "Secure System",
      desc: "2FA protection prevents fraud",
    },
    {
      icon: "fas fa-chart-line",
      title: "Live Updates",
      desc: "Real-time quota tracking",
    },
    {
      icon: "fas fa-history",
      title: "Full History",
      desc: "View all past transactions",
    },
    {
      icon: "fas fa-qrcode",
      title: "QR Collection",
      desc: "Paperless ration pickup",
    },
    {
      icon: "fas fa-headset",
      title: "24/7 Support",
      desc: "Helpline for every citizen",
    },
  ];

  const faqs = [
    {
      q: "How to register on Annapurna?",
      a: "Click on Register button, enter your ration card number, name, mobile number, and verify with OTP sent to your mobile.",
    },
    {
      q: "What is my monthly ration quota?",
      a: "BPL families get 35kg per month, Priority families get 25kg per month as per NFSA guidelines.",
    },
    {
      q: "How to collect ration using QR?",
      a: "Generate QR code from your dashboard and show it at the Fair Price Shop. Shopkeeper will scan and give you ration.",
    },
    {
      q: "What if I lose my mobile?",
      a: "Contact your nearest ration office immediately. They will issue new credentials after verification.",
    },
    {
      q: "How to file a complaint?",
      a: "Call our toll-free helpline 1800-XXX-XXXX or visit your local Fair Price Shop.",
    },
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="about-hero-content">
          <span className="about-badge">Know About Us</span>
          <h1>Annapurna Ration System</h1>
          <p>
            India's most trusted digital ration distribution platform serving
            millions of families across the nation with transparency and
            efficiency.
          </p>
        </div>
      </div>

      {/* Mission Vision */}
      <div className="mission-vision">
        <div className="mission-card">
          <div className="mission-icon">
            <i className="fas fa-bullseye"></i>
          </div>
          <h3>Our Mission</h3>
          <p>
            To ensure food security for every citizen through transparent,
            efficient, and technology-driven public distribution system.
          </p>
        </div>
        <div className="vision-card">
          <div className="mission-icon">
            <i className="fas fa-eye"></i>
          </div>
          <h3>Our Vision</h3>
          <p>
            A hunger-free India where every family gets their entitled ration
            without any hassle, delay, or corruption.
          </p>
        </div>
      </div>

      {/* Impact Numbers */}
      <div className="impact-numbers">
        <div className="impact-item">
          <div className="impact-icon">
            <i className="fas fa-users"></i>
          </div>
          <div className="impact-number">2.8M+</div>
          <div className="impact-label">Families Served</div>
        </div>
        <div className="impact-item">
          <div className="impact-icon">
            <i className="fas fa-sack-dollar"></i>
          </div>
          <div className="impact-number">18.6K+</div>
          <div className="impact-label">Tons Distributed</div>
        </div>
        <div className="impact-item">
          <div className="impact-icon">
            <i className="fas fa-store"></i>
          </div>
          <div className="impact-number">24K+</div>
          <div className="impact-label">Partner Shops</div>
        </div>
        <div className="impact-item">
          <div className="impact-icon">
            <i className="fas fa-smile"></i>
          </div>
          <div className="impact-number">98.7%</div>
          <div className="impact-label">Satisfaction Rate</div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="benefits-container">
        <h2 className="section-title">Why Choose Annapurna?</h2>
        <p className="section-subtitle">
          Making ration distribution simple, transparent & secure
        </p>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div className="benefit-item" key={index}>
              <div className="benefit-icon">
                <i className={benefit.icon}></i>
              </div>
              <h4>{benefit.title}</h4>
              <p>{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="how-it-works-container">
        <h2 className="section-title">How It Works?</h2>
        <p className="section-subtitle">Simple steps to get your ration</p>
        <div className="steps-container">
          <div className="step-item">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>Register</h4>
              <p>Enter your ration card details and verify with OTP</p>
            </div>
          </div>
          <div className="step-item">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>Login</h4>
              <p>Access your dashboard anytime</p>
            </div>
          </div>
          <div className="step-item">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>Check Quota</h4>
              <p>View your monthly entitlement and remaining balance</p>
            </div>
          </div>
          <div className="step-item">
            <div className="step-number">4</div>
            <div className="step-content">
              <h4>Collect</h4>
              <p>Use QR code or OTP at your nearest FPS</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">Got questions? We've got answers</p>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              className={`faq-item ${openFaq === index ? "active" : ""}`}
              key={index}
            >
              <div className="faq-question" onClick={() => toggleFaq(index)}>
                <span className="faq-icon">
                  <i
                    className={`fas ${openFaq === index ? "fa-minus" : "fa-plus"}`}
                  ></i>
                </span>
                <span>{faq.q}</span>
              </div>
              {openFaq === index && (
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Support Section */}
      <div className="support-container">
        <h2 className="section-title">Need Help?</h2>
        <p className="section-subtitle">We're here for you 24/7</p>
        <div className="support-grid">
          <div className="support-card">
            <i className="fas fa-phone-alt"></i>
            <h4>Toll Free Helpline</h4>
            <p className="support-number">1800-XXX-XXXX</p>
            <small>24x7 Support</small>
          </div>
          <div className="support-card">
            <i className="fas fa-envelope"></i>
            <h4>Email Support</h4>
            <p>support@annapurna.gov.in</p>
            <small>Response within 24 hours</small>
          </div>
          <div className="support-card">
            <i className="fas fa-comment-dots"></i>
            <h4>Grievance Portal</h4>
            <p>grievance.annapurna.gov.in</p>
            <small>Register your complaints</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
