import React from 'react';
import SectionHeader from '../components/SectionHeader';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: '📚',
      title: 'Nutrition Education Programs',
      description: 'For schools, colleges, and community groups',
    },
    {
      icon: '🌱',
      title: 'Sustainable Agriculture Training',
      description: 'Hands-on microgreens cultivation guidance',
    },
    {
      icon: '🏠',
      title: 'Urban Farming Setup Support',
      description: 'For institutions and individuals',
    },
    {
      icon: '🔬',
      title: 'Research Collaboration Support',
      description: 'For functional food and microgreens innovation',
    },
    {
      icon: '🎓',
      title: 'Educational Workshops',
      description: 'Tailored to your audience and goals',
    },
  ];

  return (
    <div className="services-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-tag">SERVICES</span>
          <h1>What We Offer</h1>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <SectionHeader
            tag="OUR SERVICES"
            title="Comprehensive Solutions for Sustainable Nutrition"
            description="We provide end-to-end support for organizations and individuals looking to embrace microgreens and sustainable agriculture."
            centered
          />
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <SectionHeader
            tag="HOW WE WORK"
            title="Our Process"
            centered
          />
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Consultation</h3>
              <p>We understand your needs and objectives</p>
            </div>
            <div className="process-connector"></div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Planning</h3>
              <p>We design a customized program or solution</p>
            </div>
            <div className="process-connector"></div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Implementation</h3>
              <p>We execute with hands-on support</p>
            </div>
            <div className="process-connector"></div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Follow-up</h3>
              <p>We ensure lasting impact and success</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>
              Let us help you bring sustainable nutrition to your organization or community.
              Contact us today to discuss your needs.
            </p>
            <a href="/contact" className="btn btn-primary">Contact Us</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
