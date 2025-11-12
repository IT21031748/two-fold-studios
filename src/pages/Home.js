import React from 'react';
import ImageSlider from '../components/ImageSlider/ImageSlider';
import Services from '../components/Services/Services';
import Contact from '../components/Contact/Contact';
import '../assets/styles/Home.css';

const Home = () => {
  return (
    <div className="home">
      <ImageSlider /> 
      <Services />    
      <Contact />     
    </div>
  );
};

export default Home;