import React from 'react';
import SectionHeader from '../components/SectionHeader';
import './Workshops.css';

const Workshops = () => {
  const workshopStats = [
    { value: '100+', label: 'Students Trained' },
    { value: '2', label: 'Grade Levels (Grade 7 & 9)' },
    { value: '7', label: 'Day Growth Cycle' },
  ];

  const workshops = [
    {
      title: 'Microgreens Workshop',
      description: [
        'How to grow and harvest microgreens step by step',
        'Health and nutritional benefits of different microgreen varieties',
        'Simple, practical recipes to include microgreens in daily meals',
      ],
    },
    {
      title: 'Urban Farming Training',
      description: [
        'Training individuals and institutions in small-scale food production systems',
        'Indoor farming setup and space planning',
        'Day-to-day cultivation management',
      ],
    },
  ];

  return (
    <div className="workshops-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-tag">WORKSHOPS & TRAINING</span>
          <h1>Science Out of the Lab, Into the World</h1>
        </div>
      </section>

      <section className="section featured-workshop">
        <div className="container">
          <div className="featured-content">
            <div className="featured-info">
              <SectionHeader
                tag="FEATURED WORKSHOP"
                title="Microgreens Workshop - The Ashok Leyland School"
              />
              <p className="featured-description">
                We took science out of the lab and into the classroom. Students from Grade 7 and
                Grade 9 planted, cultivated, observed, and harvested their own microgreens over a
                7-day growth cycle - building a real understanding of sustainable nutrition from
                seed to plate.
              </p>
              <div className="featured-stats">
                {workshopStats.map((stat, index) => (
                  <div key={index} className="stat-item">
                    <span className="stat-value">{stat.value}</span>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section workshop-types">
        <div className="container">
          <SectionHeader
            tag="OUR WORKSHOPS"
            title="Workshop Offerings"
            centered
          />
          <div className="workshops-grid">
            {workshops.map((workshop, index) => (
              <div key={index} className="workshop-card">
                <h3>{workshop.title}</h3>
                <ul>
                  {workshop.description.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section booking-section">
        <div className="container">
          <div className="booking-content">
            <h2>Book a Workshop</h2>
            <p>
              Ready to bring hands-on microgreens education to your school, college, or community?
              Our workshops are designed to inspire and educate participants of all ages.
            </p>
            <a href="/contact" className="btn btn-primary">Schedule a Workshop</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Workshops;
