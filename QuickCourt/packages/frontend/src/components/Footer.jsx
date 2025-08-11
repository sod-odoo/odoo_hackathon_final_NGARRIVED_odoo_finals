import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import './Footer.css';

const Footer = () => {
  const { isDark } = useTheme();

  return (
    <footer className={`footer ${isDark ? 'footer-dark' : 'footer-light'}`}>
      <div className="footer-container">
        <div className="footer-content">
          <p className="footer-copyright">
            @2024 QuickCourt. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
