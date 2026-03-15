import React from 'react';
import './SectionHeader.css';

const SectionHeader = ({ tag, title, description, centered = false }) => {
  return (
    <div className={`section-header ${centered ? 'centered' : ''}`}>
      {tag && <span className="section-tag">{tag}</span>}
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
};

export default SectionHeader;
