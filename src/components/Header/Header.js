import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <a href="/" className="logo-link">
              <span className="logo-text">Reader's Hub</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="nav-desktop">
            <ul className="nav-list">
              <li className="nav-item">
                <a href="/our-story" className="nav-link">Our story</a>
              </li>
              <li className="nav-item">
                <a href="/membership" className="nav-link">Membership</a>
              </li>
              <li className="nav-item">
                <a href="/write" className="nav-link">Write</a>
              </li>
              <li className="nav-item">
                <a href="/sign-in" className="nav-link">Sign in</a>
              </li>
              <li className="nav-item">
                <a href="/get-started" className="btn btn-dark">Get started</a>
              </li>
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          {/* Mobile Navigation */}
          <nav className={`nav-mobile ${isMenuOpen ? 'open' : ''}`}>
            <ul className="nav-list-mobile">
              <li className="nav-item-mobile">
                <a href="/our-story" className="nav-link-mobile">Our story</a>
              </li>
              <li className="nav-item-mobile">
                <a href="/membership" className="nav-link-mobile">Membership</a>
              </li>
              <li className="nav-item-mobile">
                <a href="/write" className="nav-link-mobile">Write</a>
              </li>
              <li className="nav-item-mobile">
                <a href="/sign-in" className="nav-link-mobile">Sign in</a>
              </li>
              <li className="nav-item-mobile">
                <a href="/get-started" className="nav-link-mobile btn btn-dark">Get started</a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
