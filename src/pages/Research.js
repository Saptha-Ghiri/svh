import React from 'react';
import SectionHeader from '../components/SectionHeader';
import './Research.css';

const Research = () => {
  const researchAreas = [
    'Urban agriculture systems and indoor farming techniques',
    'Water-efficient and low-space growing systems',
    'Small-space food production models for homes and institutions',
    'Resilient microgreen varieties suited for Indian climate conditions',
  ];

  const innovationGoals = [
    'Climate-resilient food systems tailored for urban settings',
    'Nutrient-dense functional foods derived from microgreens',
    'Sustainable urban agriculture models replicable at community scale',
    'Community nutrition programs that drive measurable health outcomes',
  ];

  return (
    <div className="research-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-tag">RESEARCH & INNOVATION</span>
          <h1>Climate-Resilient Agriculture Research</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="research-intro">
            <p className="intro-text">
              Climate change demands new food production systems that use fewer resources and deliver
              more nutrition. Our research explores how microgreens can be grown and scaled in ways
              that are practical for urban communities, schools, and institutions.
            </p>
          </div>
        </div>
      </section>

      <section className="section research-areas-section">
        <div className="container">
          <SectionHeader
            tag="FOCUS AREAS"
            title="Our Research Focus"
          />
          <div className="research-areas-grid">
            {researchAreas.map((area, index) => (
              <div key={index} className="research-area-item">
                <span className="area-icon">🔬</span>
                <p>{area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section innovation-lab-section">
        <div className="container">
          <div className="lab-content">
            <div className="lab-info">
              <SectionHeader
                tag="INNOVATION"
                title="Nutrition Innovation Lab"
              />
              <p className="lab-description">
                Our Nutrition Innovation Lab is a dedicated space for experimentation and product
                development. Activities include testing new microgreens-based food concepts, conducting
                student research experiments, developing functional food prototypes, and performing
                nutrition analysis.
              </p>
              <p className="lab-description">
                The lab bridges research discoveries with real-world nutrition solutions.
              </p>
            </div>
            <div className="lab-visual">
              <div className="lab-icon-wrapper">
                <span className="lab-icon">🧪</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section goals-section">
        <div className="container">
          <SectionHeader
            tag="GOALS"
            title="Innovation Goals"
            centered
          />
          <div className="goals-grid">
            {innovationGoals.map((goal, index) => (
              <div key={index} className="goal-card">
                <span className="goal-number">{String(index + 1).padStart(2, '0')}</span>
                <p>{goal}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Research;
