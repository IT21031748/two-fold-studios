import React from 'react';
import { Link } from 'react-router-dom';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="container contact-content">
        <h2 className="contact-title">Ready to Start Your Project?</h2>
        <p className="contact-description">
          Let's collaborate to bring your vision to life. Whether it's architecture,
          interior design, or digital solutions, we're here to help.
        </p>

       
        <Link 
          to="/contact" 
          className="contact-main-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Get in Touch →
        </Link>
      </div>
    </section>
  );
};

export default Contact;
