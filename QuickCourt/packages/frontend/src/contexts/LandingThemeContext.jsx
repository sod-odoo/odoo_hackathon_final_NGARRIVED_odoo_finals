import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the context
const LandingThemeContext = createContext();

// Custom hook to use the theme context
export const useLandingTheme = () => {
  const context = useContext(LandingThemeContext);
  if (!context) {
    throw new Error('useLandingTheme must be used within a LandingThemeProvider');
  }
  return context;
};

// Theme provider component
export const LandingThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  // Check for saved theme preference or default to light mode
  useEffect(() => {
    const savedTheme = localStorage.getItem('landing-theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(prefersDark);
    }
  }, []);

  // Update localStorage when theme changes
  useEffect(() => {
    localStorage.setItem('landing-theme', isDark ? 'dark' : 'light');
    
    // Apply theme class to landing page container
    const landingContainer = document.querySelector('[data-landing-page]');
    if (landingContainer) {
      if (isDark) {
        landingContainer.classList.add('dark-theme');
        landingContainer.classList.remove('light-theme');
      } else {
        landingContainer.classList.add('light-theme');
        landingContainer.classList.remove('dark-theme');
      }
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  const value = {
    isDark,
    toggleTheme,
    theme: isDark ? 'dark' : 'light'
  };

  return (
    <LandingThemeContext.Provider value={value}>
      {children}
    </LandingThemeContext.Provider>
  );
};
