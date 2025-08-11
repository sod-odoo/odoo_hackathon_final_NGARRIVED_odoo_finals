import React from 'react';
import { motion } from 'framer-motion';
import { useLandingTheme } from '../../contexts/LandingThemeContext';
import SvgSearch from './icons/SvgSearch';
import SvgCalendar from './icons/SvgCalendar';
import SvgPlay from './icons/SvgPlay';
import SvgConnect from './icons/SvgConnect';

const HowItWorks = () => {
  const { isDark } = useLandingTheme();
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 10
      }
    }
  };

  // Steps data
  const steps = [
    {
      id: 1,
      icon: SvgSearch,
      title: 'Search',
      description: 'Find nearby facilities that match your sport and schedule preferences.',
      color: 'bg-blue-500',
      delay: '0s',
    },
    {
      id: 2,
      icon: SvgCalendar,
      title: 'Book',
      description: 'Reserve your slot instantly with secure payment and confirmation.',
      color: 'bg-green-500',
      delay: '0.2s',
    },
    {
      id: 3,
      icon: SvgPlay,
      title: 'Play',
      description: 'Show up and enjoy your game at the booked venue and time.',
      color: 'bg-purple-500',
      delay: '0.4s',
    },
    {
      id: 4,
      icon: SvgConnect,
      title: 'Connect',
      description: 'Meet other players and build your local sports community.',
      color: 'bg-orange-500',
      delay: '0.6s',
    },
  ];

  return (
    <motion.section 
      id="how-it-works" 
      className={`py-20 w-full overflow-x-hidden transition-colors duration-500 ${
        isDark ? 'bg-gray-800' : 'bg-gray-50'
      }`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          variants={itemVariants}
        >
          <motion.h2 
            className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            How It Works
          </motion.h2>
          <motion.p 
            className={`text-lg sm:text-xl max-w-2xl mx-auto transition-colors duration-300 ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Get started in just a few simple steps and start playing your favorite sports today
          </motion.p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
        >
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={step.id}
                className="text-center group relative"
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
              >
                {/* Step Number */}
                <div className="relative mb-6">
                  <motion.div 
                    className={`w-20 h-20 ${step.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg relative z-10`}
                    variants={iconVariants}
                    whileHover={{ 
                      scale: 1.1,
                      rotate: 5,
                      transition: { duration: 0.3 }
                    }}
                  >
                    <IconComponent className="w-10 h-10 text-white" />
                  </motion.div>
                  <motion.div 
                    className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold z-20"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      delay: 0.3 + index * 0.1, 
                      type: "spring", 
                      stiffness: 300 
                    }}
                  >
                    {step.id}
                  </motion.div>
                </div>

                {/* Step Content */}
                <motion.h3 
                  className={`text-xl font-bold mb-3 transition-colors duration-300 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  {step.title}
                </motion.h3>
                <motion.p 
                  className={`leading-relaxed transition-colors duration-300 ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  {step.description}
                </motion.p>

                {/* Connection Line (except for last item) */}
                {index < steps.length - 1 && (
                  <motion.div 
                    className={`hidden lg:block absolute top-10 left-1/2 h-0.5 transform -translate-y-1/2 transition-colors duration-300 ${
                      isDark ? 'bg-gray-600' : 'bg-gray-200'
                    }`}
                    style={{ 
                      width: 'calc(100% - 2rem)',
                      transform: 'translateY(-50%) translateX(1rem)'
                    }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + index * 0.2, duration: 0.8 }}
                  >
                    <motion.div 
                      className={`absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-t-2 border-b-2 border-t-transparent border-b-transparent transition-colors duration-300 ${
                        isDark ? 'border-l-gray-600' : 'border-l-gray-200'
                      }`}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1 + index * 0.2 }}
                    />
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <motion.p 
            className={`mb-6 transition-colors duration-300 ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
          >
            Ready to get started? Join thousands of players already using QuickCourt
          </motion.p>
          <motion.button 
            className="btn btn-primary text-lg px-8 py-3"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default HowItWorks;
