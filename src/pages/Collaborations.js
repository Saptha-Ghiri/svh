import React from 'react';
import SectionHeader from '../components/SectionHeader';
import './Collaborations.css';

const Collaborations = () => {
  const partners = [
    {
      icon: '🏫',
      title: 'Schools',
      description: 'Nutrition education and microgreens workshops',
    },
    {
      icon: '🎓',
      title: 'Colleges & Universities',
      description: 'Research projects and student internships',
    },
    {
      icon: '🤝',
      title: 'NGOs',
      description: 'Community outreach and sustainable living programs',
    },
    {
      icon: '🔬',
      title: 'Nutrition Researchers',
      description: 'Collaborative studies and publications',
    },
    {
      icon: '🌾',
      title: 'Agriculture Innovators',
      description: 'Technology and farming systems development',
    },
  ];

  return (
    <div className="collaborations-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-tag">COLLABORATIONS</span>
          <h1>Growing Together</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="intro-content">
            <p className="intro-text">
              We partner with schools, colleges and universities, NGOs, nutrition researchers,
              and agriculture innovators. These partnerships help expand our reach across
              research, education, and community impact.
            </p>
          </div>
        </div>
      </section>

      <section className="section partners-section">
        <div className="container">
          <SectionHeader
            tag="OUR PARTNERS"
            title="Who We Work With"
            centered
          />
          <div className="partners-grid">
            {partners.map((partner, index) => (
              <div key={index} className="partner-card">
                <div className="partner-icon">{partner.icon}</div>
                <h3>{partner.title}</h3>
                <p>{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section collaboration-benefits">
        <div className="container">
          <SectionHeader
            tag="BENEFITS"
            title="Why Partner With Us"
          />
          <div className="benefits-list">
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <div>
                <h4>Access to Expertise</h4>
                <p>Leverage our research and knowledge in microgreens and sustainable nutrition</p>
              </div>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <div>
                <h4>Hands-on Programs</h4>
                <p>Practical workshops and training for your community or institution</p>
              </div>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <div>
                <h4>Research Opportunities</h4>
                <p>Collaborate on innovative projects in food science and agriculture</p>
              </div>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">✓</span>
              <div>
                <h4>Community Impact</h4>
                <p>Make a real difference in nutrition and sustainability outcomes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Become a Partner</h2>
            <p>
              Interested in collaborating with us? We're always looking for partners who
              share our vision for sustainable nutrition and community impact.
            </p>
            <a href="/contact" className="btn btn-primary">Start a Conversation</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Collaborations;
