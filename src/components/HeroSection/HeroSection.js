import React, { useState } from 'react';
import './HeroSection.css';


const HeroSection = ({ onSearch }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSearch, setModalSearch] = useState("");

  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (modalSearch.trim()) {
      if (onSearch) {
        onSearch(modalSearch.trim());
      }
      setModalOpen(false);
      // Scroll to search results
      setTimeout(() => {
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
          mainContent.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">Human stories & ideas</h1>
              <p className="hero-subtitle">
                A place to read, write, and deepen your understanding
              </p>
              <div className="hero-cta">
                <button
                  type="button"
                  className="btn btn-dark btn-large"
                  onClick={() => setModalOpen(true)}
                >
                  Start reading
                </button>
              </div>
            </div>
            <div className="hero-illustration">
              {/* This would typically contain an SVG illustration like Medium's */}
              <div className="hero-placeholder">
                <div className="hero-shapes">
                  <div className="shape shape-1"></div>
                  <div className="shape shape-2"></div>
                  <div className="shape shape-3"></div>
                  <div className="shape shape-4"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-box">
            <button className="modal-close" onClick={() => setModalOpen(false)}>&times;</button>
            <form onSubmit={handleModalSubmit} className="modal-form">
              <input
                type="text"
                className="modal-search-input"
                placeholder="Search stories, topics, or authors..."
                value={modalSearch}
                onChange={e => setModalSearch(e.target.value)}
                autoFocus
              />
              <button type="submit" className="btn btn-dark modal-submit">Submit</button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroSection;
