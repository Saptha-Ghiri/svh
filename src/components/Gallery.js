import React from 'react';
import './Gallery.css';

import workshop1 from '../photos/workshop1.jpeg';
import workshop2 from '../photos/workshop2.jpeg';
import workshop3 from '../photos/workshop3.jpeg';
import workshop4 from '../photos/workshop4.jpeg';
import workshop5 from '../photos/workshop5.jpeg';

const Gallery = () => {
  const galleryItems = [
    {
      image: workshop1,
      title: 'Interactive Workshop Session',
      description: 'Students engaged in learning about microgreens nutrition',
    },
    {
      image: workshop2,
      title: 'Hands-on Learning',
      description: 'Students planting and observing microgreens growth',
    },
    {
      image: workshop3,
      title: 'Practical Experience',
      description: 'Close-up learning with microgreens cultivation kits',
    },
    {
      image: workshop4,
      title: 'Engaging Presentations',
      description: 'Interactive sessions at Vidya Mandir Microgreens Program',
    },
    {
      image: workshop5,
      title: 'Harvesting Success',
      description: 'Students examining their grown microgreens',
    },
  ];

  return (
    <section className="gallery-section">
      <div className="container">
        <div className="gallery-header">
          <span className="section-tag">OUR WORKSHOPS IN ACTION</span>
          <h2 className="section-title">Making an Impact</h2>
          <p className="section-description">
            See how we're empowering students across Tamil Nadu with hands-on
            microgreens education and sustainable agriculture training.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <div key={index} className={`gallery-item item-${index + 1}`}>
              <div className="gallery-image">
                <img src={item.image} alt={item.title} />
                <div className="gallery-overlay">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="gallery-stats">
          <div className="gallery-stat">
            <span className="stat-number">100+</span>
            <span className="stat-label">Students Trained</span>
          </div>
          <div className="gallery-stat">
            <span className="stat-number">5+</span>
            <span className="stat-label">Schools Reached</span>
          </div>
          <div className="gallery-stat">
            <span className="stat-number">7</span>
            <span className="stat-label">Day Programs</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
