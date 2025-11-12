import React from 'react';
import './Hero.css';
// Import hero background image
import heroBackground from '../../assets/images/hero-architecture.jpg';

const Hero = () => {
  return (
    <section 
      className="hero" 
      id="home"
      style={{ backgroundImage: `url(${heroBackground})` }}
    >
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">Transforming Visions Into Reality</h1>
          <p className="hero-subtitle">
            Award-winning architectural design, interior excellence, and digital innovation
          </p>
          <button className="btn-primary">Explore Our Work</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;