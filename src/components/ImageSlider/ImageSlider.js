import React, { useState, useEffect } from 'react';
import './ImageSlider.css';
// Import slideshow images - removed 4th, added interior
import slide1 from '../../assets/images/arch-slide-1.jpg';
import slide2 from '../../assets/images/arch-slide-2.jpg';
import slide3 from '../../assets/images/arch-slide-3.jpg';
import interiorImage from '../../assets/images/interior-design.jpg'; // New interior image

const ImageSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: slide1,
      title: 'Modern Architectural Designs',
      description: 'Innovative and sustainable architectural solutions'
    },
    {
      image: slide2,
      title: 'Luxury Villas & A Frame Designs', 
      description: 'Custom designed homes for modern living'
    },
    {
      image: slide3,
      title: 'Commercial Spaces',
      description: 'Functional and aesthetic commercial architecture'
    },
    {
      image: interiorImage,
      title: 'Interior Design Excellence',
      description: 'Beautiful spaces that inspire and function perfectly'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="image-slider-section">
      <div className="image-slider">
        <div className="slider-container">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="slide-overlay"></div>
              <div className="slide-content">
                <h2 className="slide-title">{slide.title}</h2>
                <p className="slide-description">{slide.description}</p>
                <button className="btn-primary">Explore More</button> {/* Changed text */}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button className="slider-arrow prev" onClick={prevSlide}>
          ‹
        </button>
        <button className="slider-arrow next" onClick={nextSlide}>
          ›
        </button>

        {/* Loading Dots */}
        <div className="slider-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageSlider;