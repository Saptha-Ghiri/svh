import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { IconCard, NumberCard } from '../components/Card';
import './WhyMicrogreens.css';

const WhyMicrogreens = () => {
  const advantages = [
    {
      icon: '🥗',
      title: 'Nutrient Dense',
      description: 'Microgreens can contain concentrated vitamins, minerals, and antioxidants - packed into every small bite.',
    },
    {
      icon: '🌍',
      title: 'Climate-Resilient',
      description: 'They require minimal land, grow quickly in controlled environments, and are well suited to urban farming - even in small spaces.',
    },
    {
      icon: '💧',
      title: 'Low Resource Farming',
      description: 'Less water, less space, and a low carbon footprint make microgreens an efficient and eco-friendly food source.',
    },
  ];

  const challenges = [
    {
      number: '01',
      title: 'Undernutrition',
      description: 'Improving dietary diversity by making nutrient-dense microgreens accessible and easy to grow at home and in communities.',
    },
    {
      number: '02',
      title: 'Micronutrient Deficiencies',
      description: 'Targeting iron, mineral, and vitamin gaps through functional microgreens varieties selected for their specific nutrient profiles.',
    },
    {
      number: '03',
      title: 'Overnutrition',
      description: 'Promoting plant-based, low-calorie nutrition choices to support healthier diets and reduce lifestyle-related health risks.',
    },
  ];

  return (
    <div className="microgreens-page">
      <section className="page-hero">
        <div className="container">
          <span className="section-tag">WHY MICROGREENS</span>
          <h1>Small Plants. Big Nutrition.</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="intro-content">
            <p className="intro-text">
              Microgreens are young edible plants harvested within 7 to 14 days of growth. They are
              known for their high nutrient density and fast growth cycle, making them one of the most
              promising options for sustainable food production in both urban and rural settings.
            </p>
          </div>
        </div>
      </section>

      <section className="section advantages-section">
        <div className="container">
          <SectionHeader
            tag="KEY ADVANTAGES"
            title="Why Choose Microgreens?"
            centered
          />
          <div className="grid grid-3">
            {advantages.map((item, index) => (
              <IconCard
                key={index}
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section challenges-section">
        <div className="container">
          <SectionHeader
            tag="OUR FOCUS"
            title="Solving Three Nutrition Challenges - Simultaneously"
            description="Our research and programs are designed to address all three dimensions of the malnutrition challenge that communities across India face today."
          />
          <div className="grid grid-3">
            {challenges.map((item, index) => (
              <NumberCard
                key={index}
                number={item.number}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section benefits-section">
        <div className="container">
          <SectionHeader
            tag="BENEFITS"
            title="The Microgreens Advantage"
            centered
          />
          <div className="benefits-grid">
            <div className="benefit-item">
              <span className="benefit-number">7-14</span>
              <span className="benefit-label">Days to Harvest</span>
            </div>
            <div className="benefit-item">
              <span className="benefit-number">90%</span>
              <span className="benefit-label">Less Water Usage</span>
            </div>
            <div className="benefit-item">
              <span className="benefit-number">4-40x</span>
              <span className="benefit-label">More Nutrients</span>
            </div>
            <div className="benefit-item">
              <span className="benefit-number">365</span>
              <span className="benefit-label">Days Growing Season</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyMicrogreens;
