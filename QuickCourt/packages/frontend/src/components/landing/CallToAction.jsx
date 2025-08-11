import React from 'react';
import { Link } from 'react-router-dom';

const CallToAction = () => {
  return (
    <section className="py-20 relative overflow-hidden w-full">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 animate-gradient"></div>
      
      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-geometric-pattern"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Main Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 animate-fadeInUp">
            Ready to Play?
            <span className="block">
              Book Your Spot Now!
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl lg:text-2xl text-white/90 mb-10 max-w-3xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            Join thousands of players who trust QuickCourt for their sports booking needs. 
            Start your journey today and discover amazing venues near you.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
            <Link
              to="/signup"
              className="btn btn-outline text-lg px-8 py-4 w-full sm:w-auto hover:bg-white hover:text-primary border-white text-white"
            >
              Start Booking Today
            </Link>
            <Link
              to="/venues"
              className="bg-white text-primary hover:bg-gray-100 btn text-lg px-8 py-4 w-full sm:w-auto"
            >
              Browse Venues
            </Link>
          </div>

          {/* Additional Features */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Secure Payments</h3>
              <p className="text-white/80">Safe and encrypted transactions for all bookings</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Instant Booking</h3>
              <p className="text-white/80">Book your slots instantly with immediate confirmation</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">24/7 Support</h3>
              <p className="text-white/80">Round-the-clock customer support for all your needs</p>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
            <p className="text-white/70 text-sm mb-4">Trusted by players across the country</p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              <div className="text-white text-sm">⭐⭐⭐⭐⭐ 4.9/5 Rating</div>
              <div className="text-white text-sm">🏆 Award Winning Platform</div>
              <div className="text-white text-sm">🔒 SSL Secured</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
