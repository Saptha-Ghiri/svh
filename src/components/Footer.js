import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/why-microgreens', label: 'Why Microgreens' },
    { path: '/workshops', label: 'Workshops & Training' },
    { path: '/services', label: 'Services' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="footer-logo">Sivsankri Vita Health Pvt Ltd</h3>
            <p className="footer-description">
              Microgreens cultivation, nutrition education, and sustainable urban agriculture
              for schools, institutions, and communities across Tamil Nadu.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact Us</h4>
            <div className="contact-info">
              <p>
                <strong>Email:</strong>
                <br />
                <a href="mailto:contact@sivsankrivitahealth.com">
                  contact@sivsankrivitahealth.com
                </a>
              </p>
              <p>
                <strong>Location:</strong>
                <br />
                Tamil Nadu, India
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Sivsankri Vita Health Private Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
