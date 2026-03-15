import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { ProgramCard } from '../components/Card';
import './AcademicPrograms.css';

const AcademicPrograms = () => {
  const programs = [
    {
      title: 'School Programs',
      items: [
        'Plant biology and growth cycles',
        'Nutrition science basics',
        'Hands-on sustainable agriculture',
      ],
    },
    {
      title: 'College Programs',
      items: [
        'Research projects in plant nutrient analysis and functional food development',
        'Internship opportunities in microgreens cultivation and sustainable farming',
        'Sustainability workshops and collaborative innovation labs',
      ],
    },
    {
      title: 'Community Programs',
      items: [
        'Growing nutrient-dense foods at home',
        'Healthy cooking with microgreens',
        'Sustainable living and low-resource farming practices',
      ],
    },
  ];

  return (
    <div className="academic-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-tag">ACADEMIC PROGRAMS</span>
          <h1>Learning That Grows with You</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="intro-content">
            <p className="intro-text">
              We collaborate with colleges and universities to promote learning and innovation in
              sustainable food systems. Our academic partnerships give students hands-on exposure to
              microgreens cultivation, nutrition research, and sustainable agriculture.
            </p>
          </div>
        </div>
      </section>

      <section className="section programs-section">
        <div className="container">
          <SectionHeader
            tag="OUR PROGRAMS"
            title="Programs for Every Learner"
            centered
          />
          <div className="programs-grid">
            {programs.map((program, index) => (
              <ProgramCard
                key={index}
                title={program.title}
                items={program.items}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Partner With Us</h2>
            <p>
              Interested in bringing microgreens education to your institution?
              We work with schools, colleges, and community organizations to develop
              custom programs that fit your needs.
            </p>
            <a href="/contact" className="btn btn-primary">Get in Touch</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AcademicPrograms;
