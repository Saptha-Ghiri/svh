import React from 'react';
import './Card.css';

export const Card = ({ children, className = '', hover = true }) => {
  return (
    <div className={`card ${hover ? 'card-hover' : ''} ${className}`}>
      {children}
    </div>
  );
};

export const IconCard = ({ icon, title, description }) => {
  return (
    <div className="icon-card">
      <div className="icon-wrapper">{icon}</div>
      <h3 className="icon-card-title">{title}</h3>
      <p className="icon-card-description">{description}</p>
    </div>
  );
};

export const NumberCard = ({ number, title, description }) => {
  return (
    <div className="number-card">
      <span className="number-badge">{number}</span>
      <h3 className="number-card-title">{title}</h3>
      <p className="number-card-description">{description}</p>
    </div>
  );
};

export const StatCard = ({ value, label }) => {
  return (
    <div className="stat-card-mini">
      <span className="stat-value-mini">{value}</span>
      <span className="stat-label-mini">{label}</span>
    </div>
  );
};

export const ProgramCard = ({ title, items }) => {
  return (
    <div className="program-card">
      <h3 className="program-card-title">{title}</h3>
      <ul className="program-card-list">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};
