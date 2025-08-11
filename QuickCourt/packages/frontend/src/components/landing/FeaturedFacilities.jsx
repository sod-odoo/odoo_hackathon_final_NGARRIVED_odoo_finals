import React from 'react';
import StarRating from './StarRating';
import SvgLocation from './icons/SvgLocation';

const FeaturedFacilities = () => {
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
    <section id="facilities" className="py-20 bg-white w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Featured Facilities
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Discover top-rated venues in your area with excellent facilities and great reviews
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <div
              key={facility.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover group animate-fadeInUp"
              style={{ animationDelay: `${index * 0.2}s` }}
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
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                    {facility.name}
                  </h3>
                  <div className="flex items-center text-gray-600">
                    <SvgLocation className="w-4 h-4 mr-1" />
                    <span className="text-sm">{facility.location}</span>
                  </div>
                </div>

                {/* Rating */}
                <div className="mb-4">
                  <div className="flex items-center justify-between">
                    <StarRating rating={facility.rating} />
                    <span className="text-sm text-gray-500">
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
                        className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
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
                    <span className="text-gray-500 text-sm">/hour</span>
                  </div>
                  <button className="btn btn-primary px-6 py-2">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
          <button className="btn btn-secondary text-lg px-8 py-3">
            View All Facilities
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedFacilities;
