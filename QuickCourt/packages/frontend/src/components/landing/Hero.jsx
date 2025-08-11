import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import SvgLogo from './icons/SvgLogo';
import SvgPlay from './icons/SvgPlay';
import SvgSearch from './icons/SvgSearch';
import SvgLocation from './icons/SvgLocation';

const Hero = () => {
  const { isDark } = useTheme();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  const floatingVariants = {
    floating: {
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  // Floating icon data
  const floatingIcons = [
    {
      id: 1,
      emoji: '🏸',
      position: 'top-20 left-4',
      delay: 0,
    },
    {
      id: 2,
      emoji: '⚽',
      position: 'top-32 right-4',
      delay: 1,
    },
    {
      id: 3,
      emoji: '🏀',
      position: 'bottom-32 left-8',
      delay: 2,
    },
    {
      id: 4,
      emoji: '🎾',
      position: 'bottom-20 right-4',
      delay: 1.5,
    },
  ];

  return (
    <motion.section 
      className={`relative min-h-screen w-full overflow-hidden transition-colors duration-500 ${
        isDark 
          ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
          : 'bg-gradient-to-br from-primary/10 via-white to-secondary/10'
      }`}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Background Pattern */}
      <motion.div 
        className="absolute inset-0 opacity-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ duration: 2 }}
      >
        <div className="absolute inset-0 bg-dots-pattern"></div>
      </motion.div>

      {/* Floating Icons */}
      {floatingIcons.map((icon) => (
        <motion.div
          key={icon.id}
          className={`absolute ${icon.position} text-4xl z-10 hidden lg:block pointer-events-none`}
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ 
            delay: icon.delay, 
            type: "spring", 
            stiffness: 200,
            damping: 15
          }}
        >
          <motion.div 
            className={`backdrop-blur-sm rounded-full p-4 shadow-lg transition-colors duration-300 ${
              isDark 
                ? 'bg-gray-800/80 text-white' 
                : 'bg-white/80 text-gray-900'
            }`}
            variants={floatingVariants}
            animate="floating"
            whileHover={{ 
              scale: 1.2, 
              rotate: 15,
              transition: { duration: 0.3 }
            }}
          >
            {icon.emoji}
          </motion.div>
        </motion.div>
      ))}

      {/* Hero Content */}
      <div className="relative z-20 flex items-center justify-center min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            className="max-w-4xl mx-auto"
            variants={containerVariants}
          >
            {/* Main Heading */}
            <motion.h1 
              className={`text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 transition-colors duration-300 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
              variants={itemVariants}
            >
              <motion.span
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
              >
                Book Your Perfect
              </motion.span>
              <motion.span 
                className="block text-gradient"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8, ease: "backOut" }}
              >
                Sports Court
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
              >
                In Seconds
              </motion.span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              className={`text-lg sm:text-xl lg:text-2xl mb-10 max-w-3xl mx-auto transition-colors duration-300 ${
                isDark ? 'text-gray-300' : 'text-gray-600'
              }`}
              variants={itemVariants}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              Find and book sports facilities near you with ease. From badminton courts to football fields, 
              discover your next game destination and connect with fellow players.
            </motion.p>

            {/* Action Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              variants={itemVariants}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/signup"
                  className="btn btn-primary text-lg px-8 py-4 w-full sm:w-auto"
                >
                  Start Booking Today
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/venues"
                  className={`text-lg px-8 py-4 w-full sm:w-auto inline-flex items-center justify-center rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
                    isDark 
                      ? 'bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900' 
                      : 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white'
                  }`}
                >
                  Explore Venues
                </Link>
              </motion.div>
            </motion.div>

            {/* Stats or Features */}
            <motion.div 
              className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {[
                { number: "500+", label: "Venues Available" },
                { number: "10k+", label: "Happy Players" },
                { number: "24/7", label: "Easy Booking" }
              ].map((stat, index) => (
                <motion.div 
                  key={index}
                  className="text-center"
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.1,
                    transition: { duration: 0.3 }
                  }}
                >
                  <motion.div 
                    className="text-3xl font-bold text-primary mb-2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ 
                      delay: 1.8 + index * 0.2, 
                      type: "spring", 
                      stiffness: 200 
                    }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className={`transition-colors duration-300 ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <motion.div 
          className={`w-6 h-10 border-2 rounded-full flex justify-center transition-colors duration-300 ${
            isDark ? 'border-gray-500' : 'border-gray-400'
          }`}
          animate={{ 
            y: [0, 10, 0],
            transition: { 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }
          }}
        >
          <motion.div 
            className={`w-1 h-3 rounded-full mt-2 transition-colors duration-300 ${
              isDark ? 'bg-gray-500' : 'bg-gray-400'
            }`}
            animate={{ 
              opacity: [0.4, 1, 0.4],
              transition: { 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }
            }}
          />
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
