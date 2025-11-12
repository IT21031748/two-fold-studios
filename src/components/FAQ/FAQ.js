import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MessageCircle, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import './FAQ.css';

const FAQ = () => {
  const [openItems, setOpenItems] = useState(new Set());

  const faqItems = [
    {
      question: "How long does a typical architectural project take?",
      answer: "The timeline varies based on project complexity. Residential projects typically take 3-6 months from concept to completion, while commercial projects can take 6-12 months. We provide detailed timelines during our initial consultation."
    },
    {
      question: "Do you work with international clients?",
      answer: "Yes! We work with clients worldwide. For international projects, we use virtual meetings, 3D modeling, and detailed documentation to ensure seamless collaboration regardless of location."
    },
    {
      question: "What's included in your interior design package?",
      answer: "Our comprehensive interior design package includes space planning, 3D visualizations, material selection, furniture sourcing, lighting design, and project management. We tailor packages to meet specific client needs and budgets."
    },
    {
      question: "How much does a custom website cost?",
      answer: "Website costs range from $1,500 for basic sites to $10,000+ for complex web applications. We provide detailed quotes after understanding your specific requirements, features, and timeline."
    },
    {
      question: "Do you provide 3D renderings for architectural projects?",
      answer: "Absolutely! We provide photorealistic 3D renderings, virtual tours, and animations for all architectural projects. This helps you visualize the final result before construction begins."
    },
    {
      question: "What's your revision policy?",
      answer: "We include 3 rounds of revisions in all our packages. Additional revisions are available at a reasonable hourly rate. We work closely with you to ensure the final result exceeds expectations."
    },
    {
      question: "Do you handle construction and implementation?",
      answer: "While we focus on design and planning, we collaborate with trusted construction partners and provide project oversight. For digital projects, we handle full implementation from development to deployment."
    },
    {
      question: "How do I get started with my project?",
      answer: "Simply contact us through our form, email, or WhatsApp. We'll schedule a free consultation to discuss your project, requirements, and timeline, then provide a detailed proposal."
    }
  ];

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <div className="faq-page">
      <div className="faq-container">
        {/* Header Section */}
        <div className="faq-header">
          <h1 className="faq-main-title animate-fade-in">
            Frequently Asked Questions
          </h1>
          <p className="faq-main-subtitle animate-fade-in-delay">
            Find answers to common questions about our services, process, and pricing. 
            Everything you need to know before starting your project with us.
          </p>
        </div>

        {/* FAQ Grid */}
        <div className="faq-content">
          <div className="faq-grid">
            {faqItems.map((item, index) => (
              <div 
                key={index} 
                className={`faq-item ${openItems.has(index) ? 'active' : ''} animate-fade-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <button 
                  className="faq-question"
                  onClick={() => toggleItem(index)}
                >
                  <span className="question-text">{item.question}</span>
                  <div className="faq-icon">
                    {openItems.has(index) ? 
                      <ChevronUp size={20} className="icon-open" /> : 
                      <ChevronDown size={20} className="icon-closed" />
                    }
                  </div>
                </button>
                
                <div className="faq-answer">
                  <div className="answer-content">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced CTA Section */}
        <div className="faq-cta-section">
          <div className="cta-content">
            <div className="cta-text">
              <h2 className="cta-title">Still Have Questions?</h2>
              <p className="cta-description">
                Can't find what you're looking for? Our team is here to help you 
                with any questions about our services, pricing, or process.
              </p>
            </div>
            
            <div className="cta-features">
              <div className="cta-feature">
                <div className="feature-icon">💬</div>
                <div className="feature-info">
                  <h4>Quick Responses</h4>
                  <p>Get answers within 24 hours</p>
                </div>
              </div>
              
              <div className="cta-feature">
                <div className="feature-icon">👨‍💼</div>
                <div className="feature-info">
                  <h4>Expert Advice</h4>
                  <p>Professional guidance for your project</p>
                </div>
              </div>
              
              <div className="cta-feature">
                <div className="feature-icon">🎯</div>
                <div className="feature-info">
                  <h4>Custom Solutions</h4>
                  <p>Tailored to your specific needs</p>
                </div>
              </div>
            </div>

            <div className="cta-buttons">
              <Link to="/contact" className="cta-btn primary">
                <Mail size={18} />
                Contact Us
              </Link>
              <button 
                className="cta-btn secondary"
                onClick={() => window.open('https://wa.me/94713510256', '_blank')}
              >
                <MessageCircle size={18} />
                WhatsApp Chat
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;