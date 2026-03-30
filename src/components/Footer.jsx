import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-content">
          <p className="footer-text">
            Copyright © {new Date().getFullYear()} Aura Estates Inc. All rights reserved.
          </p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <span className="divider">|</span>
            <a href="#">Terms of Use</a>
            <span className="divider">|</span>
            <a href="#">Legal</a>
            <span className="divider">|</span>
            <a href="#">Site Map</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
