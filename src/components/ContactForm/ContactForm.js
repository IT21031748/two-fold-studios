import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="contact-form-page">
        <div className="contact-form-container">
          <div className="contact-form-success">
            <div className="success-icon">✓</div>
            <h3>Thank You!</h3>
            <p>Your message has been sent successfully. We'll get back to you within 24 hours.</p>
            <button 
              className="success-btn"
              onClick={() => setIsSubmitted(false)}
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-form-page">
      <div className="contact-form-container">
        <div className="contact-form-content">
          {/* Left Side - Enhanced with animations */}
          <div className="contact-form-left">
            <div className="left-content-wrapper">
              <h1 className="contact-form-main-title animate-fade-in">
                Get In Touch
              </h1>
              <p className="contact-form-main-description animate-fade-in-delay">
                Ready to bring your vision to life? We're here to help with all your 
                architectural, interior design, IT solutions, and graphic design needs. 
                Fill out the form and let's start creating something amazing together.
              </p>
              
              <div className="contact-form-features">
                <div className="feature-item animate-slide-in-left">
                  <div className="feature-icon">⚡</div>
                  <div className="feature-content">
                    <h3>Quick Response</h3>
                    <p>We typically respond within 24 hours</p>
                  </div>
                </div>
                
                <div className="feature-item animate-slide-in-left-delay-1">
                  <div className="feature-icon">👨‍💼</div>
                  <div className="feature-content">
                    <h3>Expert Consultation</h3>
                    <p>Free initial consultation for your project</p>
                  </div>
                </div>
                
                <div className="feature-item animate-slide-in-left-delay-2">
                  <div className="feature-icon">🎯</div>
                  <div className="feature-content">
                    <h3>Custom Solutions</h3>
                    <p>Tailored approaches for your unique needs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Side - Contact Form */}
          <div className="contact-form-right">
            <section className="contact-form-section">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                      required
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                      required
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="service" className="form-label">Service Interested In *</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="form-select"
                      required
                    >
                      <option value="">Select a service</option>
                      <option value="architectural">Architectural Design</option>
                      <option value="interior">Interior Design</option>
                      <option value="it">IT Solutions</option>
                      <option value="graphic">Graphic Design</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="message" className="form-label">Project Details *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-textarea"
                    required
                    rows="6"
                    placeholder="Tell us about your project, requirements, timeline, and budget..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="spinner"></div>
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;