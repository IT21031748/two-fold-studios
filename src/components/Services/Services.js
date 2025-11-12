import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, PaintBucket, Code, Palette } from 'lucide-react';
import './Services.css';
// Import card images - update with your actual filenames
import archImage from '../../assets/images/hero-architecture.jpg';
import interiorImage from '../../assets/images/interior-design.jpg';
import itImage from '../../assets/images/web-development.jpg';
import graphicImage from '../../assets/images/graphic-design.jpg';

const Services = () => {
  const services = [
    {
      icon: Building2,
      title: 'Architectural Designs',
      description: 'Creating stunning structures that blend form and function. From residential homes to commercial spaces.',
      image: archImage,
      items: ['Houses', 'Shops', 'Cabanas', 'Villas']
    },
    {
      icon: PaintBucket,
      title: 'Interior Designs',
      description: 'Crafting beautiful, functional spaces that reflect your personality and enhance daily living.',
      image: interiorImage,
      items: ['Kitchens', 'Wardrobes', 'Custom Furniture', 'Complete Interiors']
    },
    {
      icon: Code,
      title: 'IT Solutions',
      description: 'Building modern, responsive websites and applications that drive business growth.',
      image: itImage,
      items: ['Website Creation', 'Web Applications', 'Custom Software', 'Digital Solutions']
    },
    {
      icon: Palette,
      title: 'Graphic Designs',
      description: 'Creating compelling visual identities and marketing materials that capture attention.',
      image: graphicImage,
      items: ['Posters', 'Flyers', 'Brochures', 'Logos']
    }
  ];

  return (
    <section className="services-section">
      <div className="services-container">
        <div className="services-header">
          <h2 className="services-main-title">What We Offer</h2>
          <p className="services-description">
            Comprehensive design and development services tailored to bring your vision to life
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <Link
              to="/portfolio"
              key={service.title}
              className="service-card-link"
            >
              <div
                className="service-card"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Image Background */}
                <div className="service-image-container">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="service-background-image"
                  />
                  <div className="image-gradient-overlay" />
                </div>

                {/* Content Overlay */}
                <div className="service-content-overlay">
                  <div className="service-title-container">
                    <div className="service-icon-wrapper">
                      <service.icon size={24} className="service-icon" />
                    </div>
                    <h3 className="service-card-title">{service.title}</h3>
                  </div>
                  <p className="service-card-description">{service.description}</p>
                  <div className="service-items-container">
                    {service.items.map((item) => (
                      <span
                        key={item}
                        className="service-item-tag"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Optional: Add an Explore More button that links to /portfolio */}
        <div className="services-explore">
          <Link to="/portfolio" className="explore-btn">Explore More</Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
