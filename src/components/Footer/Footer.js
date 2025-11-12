import React from 'react';
import './Footer.css';
// Import logo
import logo from '../../assets/images/logo.png';

const Footer = () => {
  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigationClick = (link) => {
    const section = document.querySelector(link);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-section">
            <div 
              className="footer-brand"
              onClick={handleHomeClick}
              style={{ cursor: 'pointer' }}
            >
              <img src={logo} alt="Two Fold Studios" className="logo-img" />
              <p className="footer-description">
                Transforming visions into reality through exceptional design and innovation.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <a 
                  href="#home" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleHomeClick();
                  }}
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#portfolio" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigationClick('#portfolio');
                  }}
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a 
                  href="#faq" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigationClick('#faq');
                  }}
                >
                  FAQ
                </a>
              </li>
              <li>
                <a 
                  href="#recommendations" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigationClick('#recommendations');
                  }}
                >
                  Recommendations
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4 className="footer-title">Contact Us</h4>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <a href="mailto:twofoldstudios26@gmail.com" className="contact-link">
                  twofoldstudios26@gmail.com
                </a>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <a href="tel:+94713510256" className="contact-link">
                  071 351 0256
                </a>
              </div>
              <div className="contact-item">
                <span className="contact-icon">💬</span>
                <span className="contact-text">WhatsApp Business Available</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2025 Two Fold Studios. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;