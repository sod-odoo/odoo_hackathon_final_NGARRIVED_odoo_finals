import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLandingTheme } from '../../contexts/LandingThemeContext';
import SvgLogo from './icons/SvgLogo';
import { SvgTwitter, SvgFacebook, SvgInstagram, SvgLinkedIn } from './icons/SvgSocial';

const Footer = () => {
  const { isDark } = useLandingTheme();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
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

  // Quick links data
  const quickLinks = [
    { label: 'Find Venues', href: '/venues' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Community', href: '#community' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Support', href: '/support' },
  ];

  // Sports links data
  const sportsLinks = [
    { label: 'Badminton', href: '/venues?sport=badminton' },
    { label: 'Football', href: '/venues?sport=football' },
    { label: 'Tennis', href: '/venues?sport=tennis' },
    { label: 'Table Tennis', href: '/venues?sport=tabletennis' },
    { label: 'Basketball', href: '/venues?sport=basketball' },
  ];

  // Legal links data
  const legalLinks = [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Contact', href: '/contact' },
  ];

  // Social media links data
  const socialLinks = [
    { 
      label: 'Twitter', 
      href: 'https://twitter.com/quickcourt', 
      icon: SvgTwitter,
      hoverColor: 'hover:text-blue-400'
    },
    { 
      label: 'Facebook', 
      href: 'https://facebook.com/quickcourt', 
      icon: SvgFacebook,
      hoverColor: 'hover:text-blue-600'
    },
    { 
      label: 'Instagram', 
      href: 'https://instagram.com/quickcourt', 
      icon: SvgInstagram,
      hoverColor: 'hover:text-pink-500'
    },
    { 
      label: 'LinkedIn', 
      href: 'https://linkedin.com/company/quickcourt', 
      icon: SvgLinkedIn,
      hoverColor: 'hover:text-blue-700'
    },
  ];

  return (
    <motion.footer 
      className={`py-16 w-full overflow-x-hidden transition-colors duration-500 ${
        isDark ? 'bg-gray-800 text-white' : 'bg-gray-900 text-white'
      }`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <SvgLogo className="w-8 h-8 text-primary" />
              <span className="text-2xl font-bold font-lexend">QuickCourt</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              Making sports accessible to everyone by connecting players with the best local venues. 
              Book, play, and connect with your community through our easy-to-use platform.
            </p>
            
            {/* Social Media Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center transition-colors duration-200 ${social.hoverColor}`}
                    aria-label={social.label}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 font-lexend">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('#') ? (
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-primary transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-primary transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Sports */}
          <div>
            <h3 className="text-lg font-semibold mb-4 font-lexend">Sports</h3>
            <ul className="space-y-3">
              {sportsLinks.map((sport) => (
                <li key={sport.label}>
                  <Link
                    to={sport.href}
                    className="text-gray-400 hover:text-primary transition-colors duration-200"
                  >
                    {sport.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
              <p className="text-gray-400">Get the latest updates on new venues and features.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button className="btn btn-primary px-6 py-3 whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row md:items-center md:justify-between">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 QuickCourt. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6 text-sm">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-gray-400 hover:text-primary transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Attribution */}
        <div className="mt-8 pt-6 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-xs">
            Made with ❤️ by the QuickCourt team
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
