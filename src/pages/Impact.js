import React from 'react';
import SectionHeader from '../components/SectionHeader';
import './Impact.css';

const Impact = () => {
  const roadmapGoals = [
    {
      icon: '📍',
      goal: 'Expand nutrition education programs to more schools and communities across Tamil Nadu',
    },
    {
      icon: '🥗',
      goal: 'Develop and launch functional food innovations using microgreens',
    },
    {
      icon: '🏢',
      goal: 'Build replicable sustainable food system models for urban institutions',
    },
    {
      icon: '🤝',
      goal: 'Strengthen and scale research collaborations with academic and government bodies',
    },
    {
      icon: '💚',
      goal: 'Contribute to healthier communities and more resilient local food systems',
    },
  ];

  return (
    <div className="impact-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-tag">IMPACT & ROADMAP</span>
          <h1>Where We Are Headed</h1>
        </div>
      </section>

      <section className="section impact-stats">
        <div className="container">
          <SectionHeader
            tag="OUR IMPACT"
            title="Making a Difference"
            centered
          />
          <div className="stats-grid">
            <div className="impact-stat">
              <span className="stat-number">100+</span>
              <span className="stat-text">Students Trained</span>
            </div>
            <div className="impact-stat">
              <span className="stat-number">7-14</span>
              <span className="stat-text">Days Harvest Cycle</span>
            </div>
            <div className="impact-stat">
              <span className="stat-number">SDG</span>
              <span className="stat-text">Aligned Mission</span>
            </div>
            <div className="impact-stat">
              <span className="stat-number">3</span>
              <span className="stat-text">Nutrition Challenges Addressed</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section roadmap-section">
        <div className="container">
          <SectionHeader
            tag="ROADMAP"
            title="Our Goals"
            description="We have ambitious plans to expand our impact and reach more communities with sustainable nutrition solutions."
          />
          <div className="roadmap-timeline">
            {roadmapGoals.map((item, index) => (
              <div key={index} className="roadmap-item">
                <div className="roadmap-marker">
                  <span className="marker-icon">{item.icon}</span>
                </div>
                <div className="roadmap-content">
                  <p>{item.goal}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section vision-section">
        <div className="container">
          <div className="vision-card">
            <h2>Our Vision for the Future</h2>
            <p>
              To create a future where nutrient-dense foods and sustainable agriculture systems
              are accessible to everyone - supporting healthier communities and a more resilient planet.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;
