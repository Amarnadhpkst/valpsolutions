import React from 'react';
import { Layout } from 'antd';
import { Link } from 'react-router-dom';

const { Footer } = Layout;

const FooterComponent = () => {
  return (
    <Footer>
      <div className="footer-content">
        <div className="footer-section">
          <h3>Valp Solutions</h3>
          <p>Creating innovative web-based software solutions for businesses worldwide.</p>
          <div className="social-links">
            <a href="https://twitter.com/valpsolutions" target="_blank" rel="noopener noreferrer">
              Twitter
            </a>
            <a href="https://github.com/valpsolutions" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com/company/valpsolutions" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li><Link to="/services">Web Development</Link></li>
            <li><Link to="/services">API Development</Link></li>
            <li><Link to="/services">Cloud Solutions</Link></li>
            <li><Link to="/services">DevOps & CI/CD</Link></li>
            <li><Link to="/services">AI & Machine Learning</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: business@valpsolutions.com</p>
          <p>Phone: +1 (555) 123-4567</p>
          <p>Address: 123 Tech Street, Innovation City, IC 12345</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Valp Solutions. All rights reserved.</p>
      </div>
    </Footer>
  );
};

export default FooterComponent;