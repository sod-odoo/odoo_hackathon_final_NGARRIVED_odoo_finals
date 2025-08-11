import React from 'react';
import { motion } from 'framer-motion';
import { useLandingTheme } from '../../contexts/LandingThemeContext';
import useCounter from './useCounter';

const Community = () => {
  const { isDark } = useLandingTheme();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2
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

  // Community stats data
  const stats = [
    {
      id: 1,
      value: 2500,
      label: 'Active Players',
      suffix: '+',
    },
    {
      id: 2,
      value: 15000,
      label: 'Matches Played',
      suffix: '+',
    },
    {
      id: 3,
      value: 150,
      label: 'Venues Listed',
      suffix: '+',
    },
  ];

  // Use counter hook for each stat
  const counter1 = useCounter(stats[0].value, 2500);
  const counter2 = useCounter(stats[1].value, 3000);
  const counter3 = useCounter(stats[2].value, 2000);

  const counters = [counter1, counter2, counter3];

  return (
    <motion.section 
      id="community" 
      className={`py-20 w-full overflow-x-hidden transition-colors duration-500 ${
        isDark ? 'bg-gray-800 text-white' : 'bg-gray-900 text-white'
      }`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Community Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl h-96 flex items-center justify-center overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-dots-white-pattern"></div>
              </div>

              {/* Community Icon */}
              <div className="relative z-10 text-center">
                <div className="text-8xl mb-4">🏃‍♂️</div>
                <p className="text-xl font-medium">Active Community</p>
              </div>

              {/* Floating Elements */}
              <div className="absolute top-10 left-10 bg-white/20 backdrop-blur-sm rounded-full p-3 animate-float">
                <span className="text-2xl">🏸</span>
              </div>
              <div className="absolute bottom-10 right-10 bg-white/20 backdrop-blur-sm rounded-full p-3 animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-2xl">⚽</span>
              </div>
              <div className="absolute top-20 right-16 bg-white/20 backdrop-blur-sm rounded-full p-3 animate-float" style={{ animationDelay: '2s' }}>
                <span className="text-2xl">🏀</span>
              </div>
            </div>
          </div>

          {/* Community Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Join Our Growing
              <span className="block text-gradient">
                Community
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed">
              Connect with local players, join matches, and build lasting friendships through sports. 
              Our platform brings together athletes of all skill levels to create an amazing sports community.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {stats.map((stat, index) => {
                const counter = counters[index];
                return (
                  <div key={stat.id} className="text-center" ref={counter.ref}>
                    <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                      {counter.count.toLocaleString()}{stat.suffix}
                    </div>
                    <p className="text-sm text-gray-400">{stat.label}</p>
                  </div>
                );
              })}
            </div>

            {/* Community Features */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-300">Find players with similar skill levels</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-300">Join tournaments and competitions</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-300">Share experiences and tips</span>
              </div>
            </div>

            {/* Join Community Button */}
            <button className="btn btn-primary text-lg px-8 py-3">
              Join Community
            </button>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Community;
