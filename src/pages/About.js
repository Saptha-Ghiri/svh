import React from 'react';
import SectionHeader from '../components/SectionHeader';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-tag">WHO WE ARE</span>
          <h1>Built on Science, Driven by Purpose</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <p className="lead-text">
                Sivsankri Vita Health Pvt Ltd is a Tamil Nadu-based company dedicated to developing
                microgreens as functional foods that address real nutrition challenges.
              </p>
              <p>
                Incorporated under the Companies Act, 2013, we operate at the intersection of food science,
                sustainable agriculture, and community education. Our work is guided by one core belief:
                that the most powerful nutrition solutions are the ones that are also the most sustainable.
              </p>
              <p>
                Microgreens - young, fast-growing edible plants harvested within 7 to 14 days - sit at the
                heart of everything we do. From school workshops to research collaborations with colleges
                and universities, we translate science into impact - empowering students, families, and
                communities to grow and eat better.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section vision-mission-section">
        <div className="container">
          <div className="vm-grid">
            <div className="vm-card vision-card">
              <span className="vm-tag">VISION</span>
              <h2>Our Vision</h2>
              <p>
                To create a future where nutrient-dense foods and sustainable agriculture systems are
                accessible to everyone - supporting healthier communities and a more resilient planet.
              </p>
            </div>
            <div className="vm-card mission-card">
              <span className="vm-tag">MISSION</span>
              <h2>Our Mission</h2>
              <ul>
                <li>Develop functional foods using microgreens to improve everyday nutrition</li>
                <li>Address the triple burden of malnutrition - undernutrition, micronutrient deficiency, and overnutrition</li>
                <li>Promote sustainable urban agriculture that is low-resource and climate-resilient</li>
                <li>Empower communities through hands-on nutrition education and training</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <SectionHeader
            tag="OUR VALUES"
            title="What Drives Us"
            centered
          />
          <div className="values-grid">
            <div className="value-item">
              <div className="value-icon">🔬</div>
              <h3>Science-Based</h3>
              <p>Every solution grounded in research and evidence</p>
            </div>
            <div className="value-item">
              <div className="value-icon">🌿</div>
              <h3>Sustainable</h3>
              <p>Environment-friendly approaches at our core</p>
            </div>
            <div className="value-item">
              <div className="value-icon">🤝</div>
              <h3>Community-Focused</h3>
              <p>Empowering people through education and access</p>
            </div>
            <div className="value-item">
              <div className="value-icon">💡</div>
              <h3>Innovative</h3>
              <p>Constantly exploring new possibilities</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
