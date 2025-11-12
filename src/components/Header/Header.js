import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom'; // ADD THIS IMPORT
import './Header.css';
// Import logo
import logo from '../../assets/images/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const location = useLocation(); // ADD THIS

  const services = {
    architectural: ['Houses', 'Shops', 'Cabanas', 'Villas', 'And More'],
    interior: ['Kitchens', 'Shops', 'Wardrobes', 'Sofas', 'Beds', 'Bedside Tables'],
    it: ['Website Creation', 'Web Applications', 'E-commerce Solutions'],
    graphic: ['Posters', 'Flyers', 'Branding', 'Marketing Materials'],
  };

  // UPDATED: Changed links to use React Router paths
  const menuItems = [
    { name: 'Portfolio', link: '/portfolio' }, // CHANGED
    { name: 'Contact Us', link: '/contact' },   // CHANGED
    { name: 'FAQ', link: '/faq' },              // CHANGED
    { name: 'Recommendations', link: '/recommendations' }, // CHANGED (if you have this page)
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) &&
          triggerRef.current && !triggerRef.current.contains(event.target)) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // UPDATED: Home navigation using React Router
  const handleHomeClick = () => {
    // If we're already on home page, scroll to top
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  };

  // UPDATED: Services dropdown navigation
  const handleDropdownItemClick = (category, item) => {
    // If we're not on home page, navigate to home first
    if (location.pathname !== '/') {
      // Navigate to home and then scroll to services
      // We'll use a timeout to ensure navigation happens first
      setTimeout(() => {
        const servicesSection = document.getElementById('services');
        if (servicesSection) {
          servicesSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // We're already on home page, just scroll
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsServicesOpen(false);
    setIsMenuOpen(false);
    setIsMobileServicesOpen(false);
  };

  // UPDATED: Navigation using React Router
  const handleNavigationClick = (link) => {
    // Close mobile menu
    setIsMenuOpen(false);
    // Note: The actual navigation will be handled by React Router Link components
  };

  return (
    <header className="header">
      <div className="container">
        {/* Brand Section - Clickable Home Button */}
        <Link 
          to="/" 
          className="brand-section"
          onClick={handleHomeClick}
          style={{ cursor: 'pointer', textDecoration: 'none' }}
        >
          <h1 className="business-name">
            <span className="two-fold">Two Fold</span>
            <span className="studios">Studios</span>
          </h1>
          <img src={logo} alt="Two Fold Studios" className="logo-mark" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {/* What We Offer Dropdown */}
          <div 
            className="nav-dropdown"
            ref={dropdownRef}
          >
            <button 
              className="dropdown-trigger"
              ref={triggerRef}
              onMouseEnter={() => setIsServicesOpen(true)}
              onClick={() => setIsServicesOpen(!isServicesOpen)}
            >
              What We Offer <ChevronDown size={16} />
            </button>
            
            {isServicesOpen && (
              <div 
                className="dropdown-menu"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <div className="dropdown-grid">
                  <div className="dropdown-column">
                    <h4 className="dropdown-category">Architectural Design</h4>
                    {services.architectural.map((item, index) => (
                      <Link
                        key={index}
                        to="/"
                        className="dropdown-item"
                        onClick={(e) => {
                          e.preventDefault();
                          handleDropdownItemClick('architectural', item);
                        }}
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                  
                  <div className="dropdown-column">
                    <h4 className="dropdown-category">Interior Design</h4>
                    {services.interior.map((item, index) => (
                      <Link
                        key={index}
                        to="/"
                        className="dropdown-item"
                        onClick={(e) => {
                          e.preventDefault();
                          handleDropdownItemClick('interior', item);
                        }}
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                  
                  <div className="dropdown-column">
                    <h4 className="dropdown-category">IT Services</h4>
                    {services.it.map((item, index) => (
                      <Link
                        key={index}
                        to="/"
                        className="dropdown-item"
                        onClick={(e) => {
                          e.preventDefault();
                          handleDropdownItemClick('it', item);
                        }}
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                  
                  <div className="dropdown-column">
                    <h4 className="dropdown-category">Graphic Design</h4>
                    {services.graphic.map((item, index) => (
                      <Link
                        key={index}
                        to="/"
                        className="dropdown-item"
                        onClick={(e) => {
                          e.preventDefault();
                          handleDropdownItemClick('graphic', item);
                        }}
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Other Navigation Items */}
          <div className="nav-items">
            {menuItems.map((item, index) => (
              <Link 
                key={index} 
                to={item.link}
                className={`nav-link ${location.pathname === item.link ? 'active' : ''}`}
                onClick={() => handleNavigationClick(item.link)}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Get Started Button */}
          <Link 
            to="/contact"
            className="get-started-btn"
            onClick={() => handleNavigationClick('#contact')}
          >
            Get Started
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="mobile-nav">
            <div className="mobile-nav-content">
              {/* Mobile What We Offer Dropdown */}
              <div className="mobile-dropdown-section">
                <button 
                  className="mobile-dropdown-trigger"
                  onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                >
                  What We Offer
                  <ChevronDown size={16} className={isMobileServicesOpen ? 'rotate-180' : ''} />
                </button>
                
                {isMobileServicesOpen && (
                  <div className="mobile-dropdown-content">
                    <div className="mobile-services-grid">
                      <div className="mobile-service-category">
                        <h4 className="mobile-category-title">Architectural Design</h4>
                        {services.architectural.map((item, index) => (
                          <Link
                            key={index}
                            to="/"
                            className="mobile-service-item"
                            onClick={(e) => {
                              e.preventDefault();
                              handleDropdownItemClick('architectural', item);
                            }}
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                      
                      <div className="mobile-service-category">
                        <h4 className="mobile-category-title">Interior Design</h4>
                        {services.interior.map((item, index) => (
                          <Link
                            key={index}
                            to="/"
                            className="mobile-service-item"
                            onClick={(e) => {
                              e.preventDefault();
                              handleDropdownItemClick('interior', item);
                            }}
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                      
                      <div className="mobile-service-category">
                        <h4 className="mobile-category-title">IT Services</h4>
                        {services.it.map((item, index) => (
                          <Link
                            key={index}
                            to="/"
                            className="mobile-service-item"
                            onClick={(e) => {
                              e.preventDefault();
                              handleDropdownItemClick('it', item);
                            }}
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                      
                      <div className="mobile-service-category">
                        <h4 className="mobile-category-title">Graphic Design</h4>
                        {services.graphic.map((item, index) => (
                          <Link
                            key={index}
                            to="/"
                            className="mobile-service-item"
                            onClick={(e) => {
                              e.preventDefault();
                              handleDropdownItemClick('graphic', item);
                            }}
                          >
                            {item}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Other Mobile Navigation Items */}
              {menuItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.link}
                  className={`mobile-nav-link ${location.pathname === item.link ? 'active' : ''}`}
                  onClick={() => handleNavigationClick(item.link)}
                >
                  {item.name}
                </Link>
              ))}

              {/* Mobile Get Started Button */}
              <Link 
                to="/contact"
                className="mobile-get-started-btn"
                onClick={() => handleNavigationClick('/contact')}
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;