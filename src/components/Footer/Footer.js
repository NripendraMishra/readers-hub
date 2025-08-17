import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-links">
            <a href="/about">About</a>
            <a href="/help">Help</a>
            <a href="/terms">Terms</a>
            <a href="/privacy">Privacy</a>
          </div>
          <div className="footer-logo">
            <span className="footer-logo-text">Reader's Hub</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
