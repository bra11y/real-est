import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about page-container fade-in">
      <div className="container">
        <header className="about-header text-center">
          <h1 className="page-title fade-in" style={{animationDelay: '0.1s'}}>Redefining luxury real estate.</h1>
          <p className="page-subtitle fade-in" style={{animationDelay: '0.2s'}}>
            Aura Estates is built on a simple premise: finding a home should be an intuitive, beautiful experience. 
            We meticulously curate the most exceptional properties around the world.
          </p>
        </header>
        
        <div className="about-image fade-in" style={{animationDelay: '0.3s'}}>
          <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1600" alt="Modern Architecture" />
        </div>

        <section className="about-story">
          <div className="story-block fade-in" style={{animationDelay: '0.4s'}}>
            <h2>Our Philosophy</h2>
            <p>
              We believe in minimalism, clarity, and uncompromising quality. Our platform is designed to strip away the noise of traditional real estate, focusing entirely on the architectural integrity and lifestyle potential of each property. 
            </p>
          </div>
          <div className="story-block fade-in" style={{animationDelay: '0.5s'}}>
            <h2>The Experience</h2>
            <p>
              From the moment you browse our curated selection to the day you receive the keys, every interaction with Aura is designed to be frictionless, transparent, and refined. We aren't just selling homes; we are curating lifestyles.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
