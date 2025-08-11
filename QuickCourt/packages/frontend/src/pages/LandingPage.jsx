import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import { LandingThemeProvider, useLandingTheme } from '../contexts/LandingThemeContext';
import Header from '../components/landing/Header';
import Hero from '../components/landing/Hero';
import HowItWorks from '../components/landing/HowItWorks';
import FeaturedFacilities from '../components/landing/FeaturedFacilities';
import Community from '../components/landing/Community';
import CallToAction from '../components/landing/CallToAction';
import Footer from '../components/landing/Footer';

const LandingContent = () => {
  const { isDark } = useLandingTheme();

  useEffect(() => {
    // Initialize Lenis smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Animation variants for page entrance
  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.8
  };

  return (
    <motion.div 
      className={`min-h-screen w-full overflow-x-hidden transition-colors duration-500 ${
        isDark 
          ? 'bg-gray-900 text-white' 
          : 'bg-white text-gray-900'
      }`}
      data-landing-page
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
    >
      <Header />
      <main className="w-full overflow-x-hidden">
        <Hero />
        <HowItWorks />
        <FeaturedFacilities />
        <Community />
        <CallToAction />
      </main>
      <Footer />
    </motion.div>
  );
};

const LandingPage = () => {
  return (
    <LandingThemeProvider>
      <LandingContent />
    </LandingThemeProvider>
  );
};

export default LandingPage;
