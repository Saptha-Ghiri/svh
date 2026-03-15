import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  const stats = [
    { value: '7-14 Days', label: 'Microgreens Harvest Cycle' },
    { value: '100+', label: 'Students Trained' },
    { value: 'SDG', label: 'Aligned Mission' },
    { value: 'Triple Burden', label: 'Addressed' },
  ];

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Building Climate-Smart
            <br />
            <span className="highlight">Nutrition Solutions</span>
          </h1>
          <p className="hero-subtitle">
            Developing microgreens-based functional foods to combat the triple burden of
            malnutrition - through research, education, and community programs that promote
            climate-resilient, eco-friendly food systems.
          </p>
          <div className="hero-buttons">
            <Link to="/research" className="btn btn-primary">
              Explore Our Work
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Our Story
            </Link>
          </div>
        </div>

        <div className="hero-stats">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
