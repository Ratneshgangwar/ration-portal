import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>
          <i className="fas fa-copyright"></i> 2024 Annapurna Smart Ration
          System | Empowering Digital India
        </p>
        <div className="footer-links">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              alert("Privacy Policy");
            }}
          >
            Privacy Policy
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              alert("Terms of Service");
            }}
          >
            Terms of Service
          </a>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              alert("Contact: support@annapurna.gov.in");
            }}
          >
            Contact Us
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
