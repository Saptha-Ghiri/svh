import React from 'react';
import Hero from '../components/Hero';
import SectionHeader from '../components/SectionHeader';
import { IconCard, NumberCard } from '../components/Card';
import Gallery from '../components/Gallery';
import './Home.css';

const Home = () => {
  const advantages = [
    {
      icon: '🌱',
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
    <div className="home">
      <Hero />

      {/* Why Microgreens Preview */}
      <section className="section microgreens-preview">
        <div className="container">
          <SectionHeader
            tag="WHY MICROGREENS"
            title="Small Plants. Big Nutrition."
            description="Microgreens are young edible plants harvested within 7 to 14 days of growth. They are known for their high nutrient density and fast growth cycle, making them one of the most promising options for sustainable food production."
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

      {/* Gallery / Workshops in Action */}
      <Gallery />

      {/* Triple Burden Section */}
      <section className="section triple-burden bg-light">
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

      {/* Vision Section */}
      <section className="section vision-section">
        <div className="container">
          <div className="vision-content">
            <SectionHeader
              tag="VISION & MISSION"
              title="Our Vision"
            />
            <p className="vision-text">
              To create a future where nutrient-dense foods and sustainable agriculture systems
              are accessible to everyone - supporting healthier communities and a more resilient planet.
            </p>
            <h3 className="mission-title">Our Mission</h3>
            <ul className="mission-list">
              <li>Develop functional foods using microgreens to improve everyday nutrition</li>
              <li>Address the triple burden of malnutrition - undernutrition, micronutrient deficiency, and overnutrition</li>
              <li>Promote sustainable urban agriculture that is low-resource and climate-resilient</li>
              <li>Empower communities through hands-on nutrition education and training</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
