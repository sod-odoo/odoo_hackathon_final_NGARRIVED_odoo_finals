import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import StarRating from './StarRating';
import SvgStar from './icons/SvgStar';
import SvgLocation from './icons/SvgLocation';

const FeaturedFacilities = () => {
  const { isDark } = useTheme();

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

  // Featured facilities data
  const facilities = [
    {
      id: 1,
      name: 'Elite Badminton Center',
      location: 'Downtown Sports Complex',
      rating: 4.9,
      reviews: 127,
      price: 300,
      currency: '₹',
      sport: 'Badminton',
      image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-green-400 to-teal-400',
      amenities: ['AC', 'Parking', 'Changing Room'],
    },
    {
      id: 2,
      name: 'Prime Football Turf',
      location: 'Riverside Sports Arena',
      rating: 4.7,
      reviews: 89,
      price: 800,
      currency: '₹',
      sport: 'Football',
      image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-blue-400 to-indigo-400',
      amenities: ['Floodlights', 'Parking', 'Refreshments'],
    },
    {
      id: 3,
      name: 'Champions Table Tennis',
      location: 'Metro Sports Hub',
      rating: 4.8,
      reviews: 156,
      price: 200,
      currency: '₹',
      sport: 'Table Tennis',
      image: 'https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      gradient: 'from-purple-400 to-pink-400',
      amenities: ['AC', 'Equipment', 'Coaching'],
    },
  ];

  return (
    <motion.section 
      id="facilities" 
      className={`py-20 w-full overflow-x-hidden transition-colors duration-500 ${
        isDark ? 'bg-gray-900' : 'bg-white'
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
            Featured Facilities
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
            Discover top-rated venues in your area with excellent facilities and great reviews
          </motion.p>
        </motion.div>

        {/* Facilities Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.id}
              className={`rounded-2xl shadow-lg overflow-hidden card-hover group transition-colors duration-300 ${
                isDark ? 'bg-gray-800' : 'bg-white'
              }`}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              {/* Facility Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={facility.image}
                  alt={facility.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${facility.gradient} opacity-20`}></div>
                
                {/* Sport Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-800">
                    {facility.sport}
                  </span>
                </div>

                {/* Featured Badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </span>
                </div>
              </div>

              {/* Facility Content */}
              <div className="p-6">
                {/* Name and Location */}
                <div className="mb-4">
                  <h3 className={`text-xl font-bold mb-2 group-hover:text-primary transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {facility.name}
                  </h3>
                  <div className={`flex items-center transition-colors duration-300 ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    <SvgLocation className="w-4 h-4 mr-1" />
                    <span className="text-sm">{facility.location}</span>
                  </div>
                </div>

                {/* Rating */}
                <div className="mb-4">
                  <div className="flex items-center justify-between">
                    <StarRating rating={facility.rating} />
                    <span className={`text-sm transition-colors duration-300 ${
                      isDark ? 'text-gray-500' : 'text-gray-500'
                    }`}>
                      ({facility.reviews} reviews)
                    </span>
                  </div>
                </div>

                {/* Amenities */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {facility.amenities.map((amenity, idx) => (
                      <span
                        key={idx}
                        className={`px-2 py-1 rounded text-xs transition-colors duration-300 ${
                          isDark 
                            ? 'bg-gray-700 text-gray-300' 
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price and Book Button */}
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <span className="text-2xl font-bold text-primary">
                      {facility.currency}{facility.price}
                    </span>
                    <span className={`text-sm transition-colors duration-300 ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>/hour</span>
                  </div>
                  <button className="btn btn-primary px-6 py-2">
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <motion.button 
            className="btn btn-secondary text-lg px-8 py-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Facilities
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default FeaturedFacilities;
