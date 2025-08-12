import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { Moon, Sun, ArrowRight, Star, Users, MapPin, Clock, Shield } from 'lucide-react';
import anime from 'animejs';

const LandingPage = () => {
  const { isDark, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();
  const heroRef = useRef(null);
  const featuresRef = useRef(null);

  useEffect(() => {
    // Hero animations
    if (heroRef.current) {
      anime.timeline()
        .add({
          targets: heroRef.current.querySelector('.hero-title'),
          opacity: [0, 1],
          translateY: [50, 0],
          duration: 1000,
          easing: 'easeOutExpo'
        })
        .add({
          targets: heroRef.current.querySelector('.hero-subtitle'),
          opacity: [0, 1],
          translateY: [30, 0],
          duration: 800,
          delay: 200,
          easing: 'easeOutExpo'
        }, '-=600')
        .add({
          targets: heroRef.current.querySelector('.hero-buttons'),
          opacity: [0, 1],
          translateY: [30, 0],
          duration: 800,
          delay: 400,
          easing: 'easeOutExpo'
        }, '-=600');
    }

    // Features animations
    if (featuresRef.current) {
      anime({
        targets: featuresRef.current.querySelectorAll('.feature-card'),
        opacity: [0, 1],
        translateY: [50, 0],
        duration: 800,
        delay: anime.stagger(200),
        easing: 'easeOutExpo'
      });
    }
  }, []);

  const features = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Find Local Venues",
      description: "Discover sports facilities near you with detailed information and real-time availability."
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Easy Booking",
      description: "Book courts in seconds with our intuitive booking system and instant confirmations."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community",
      description: "Connect with fellow sports enthusiasts and join matches in your area."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Secure & Reliable",
      description: "Your data is protected with industry-standard security measures."
    }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700 text-white' 
        : 'bg-gradient-to-br from-primary-50 via-white to-accent-50 text-dark-900'
    }`}>
      {/* Header */}
      <header className="fixed top-0 w-full z-50 glass">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">Q</span>
              </div>
              <h1 className="text-2xl font-bold">QuickCourt</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg transition-colors ${
                  isDark 
                    ? 'bg-dark-700 hover:bg-dark-600 text-white' 
                    : 'bg-white hover:bg-gray-100 text-dark-900 shadow-lg'
                }`}
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              {!isAuthenticated ? (
                <div className="flex space-x-3">
                  <Link
                    to="/login"
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      isDark
                        ? 'text-white hover:text-primary-300'
                        : 'text-dark-700 hover:text-primary-600'
                    }`}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-6 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-medium transition-colors shadow-lg hover:shadow-xl"
                  >
                    Get Started
                  </Link>
                </div>
              ) : (
                <Link
                  to="/home"
                  className="px-6 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-medium transition-colors shadow-lg hover:shadow-xl"
                >
                  Go to Dashboard
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-20 px-6">
        <div className="container mx-auto text-center">
          <h1 className="hero-title text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
            Book Sports Courts
            <br />
            <span className="text-4xl md:text-5xl">Like Never Before</span>
          </h1>
          
          <p className="hero-subtitle text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-80">
            Discover, book, and enjoy local sports facilities with our seamless platform. 
            From badminton to basketball, find your perfect court in minutes.
          </p>
          
          <div className="hero-buttons flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to={isAuthenticated ? "/venues" : "/register"}
              className="group px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center space-x-2"
            >
              <span>Start Booking Now</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <button className="px-8 py-4 border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white rounded-xl font-semibold text-lg transition-all duration-300">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose QuickCourt?
            </h2>
            <p className="text-xl opacity-80 max-w-2xl mx-auto">
              We've built the most comprehensive sports booking platform with features that make your experience seamless and enjoyable.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="feature-card p-8 rounded-2xl glass hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`w-16 h-16 rounded-2xl mb-6 flex items-center justify-center ${
                  isDark ? 'bg-primary-600' : 'bg-primary-100'
                }`}>
                  <div className={isDark ? 'text-white' : 'text-primary-600'}>
                    {feature.icon}
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="opacity-80 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-8 rounded-2xl glass">
              <div className="text-4xl font-bold text-primary-500 mb-2">500+</div>
              <div className="text-lg opacity-80">Sports Venues</div>
            </div>
            <div className="p-8 rounded-2xl glass">
              <div className="text-4xl font-bold text-primary-500 mb-2">10K+</div>
              <div className="text-lg opacity-80">Happy Users</div>
            </div>
            <div className="p-8 rounded-2xl glass">
              <div className="text-4xl font-bold text-primary-500 mb-2">50K+</div>
              <div className="text-lg opacity-80">Bookings Made</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto p-12 rounded-3xl glass">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 opacity-80">
              Join thousands of sports enthusiasts who are already using QuickCourt to book their favorite courts.
            </p>
            <Link
              to={isAuthenticated ? "/venues" : "/register"}
              className="inline-flex items-center space-x-2 px-10 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span>Start Your Journey</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 px-6 border-t ${
        isDark ? 'border-dark-700' : 'border-gray-200'
      }`}>
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">Q</span>
            </div>
            <h3 className="text-2xl font-bold">QuickCourt</h3>
          </div>
          <p className="opacity-80 mb-6">
            Making sports accessible to everyone, one booking at a time.
          </p>
          <div className="flex justify-center space-x-6 text-sm opacity-60">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Contact Us</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
