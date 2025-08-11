import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import './Footer.css';

const Footer = () => {
  const { isDark } = useTheme();

  return (
    <footer className={`footer ${isDark ? 'footer-dark' : 'footer-light'}`}>
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-links">
            <Link to="/about" className="footer-link">
              About
            </Link>
            <Link to="/contact" className="footer-link">
              Contact
            </Link>
            <Link to="/privacy" className="footer-link">
              Privacy Policy
            </Link>
            <Link to="/terms" className="footer-link">
              Terms of Service
            </Link>
          </div>
          <p className="footer-copyright">
            @2024 QuickCourt. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
