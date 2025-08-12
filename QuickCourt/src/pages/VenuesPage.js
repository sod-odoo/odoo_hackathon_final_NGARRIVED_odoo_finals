import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { Search, Filter, MapPin, Star, Clock, Users } from 'lucide-react';
import anime from 'animejs';

const VenuesPage = () => {
  const { isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState('all');
  const [venues, setVenues] = useState([]);
  const [filteredVenues, setFilteredVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const pageRef = useRef(null);

  const sports = ['all', 'badminton', 'tennis', 'basketball', 'football', 'volleyball', 'table-tennis'];
  const priceRanges = ['all', '0-20', '21-40', '41-60', '60+'];

  // Fetch venues from backend
  useEffect(() => {
    const fetchVenues = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/facilities');
        if (response.ok) {
          const data = await response.json();
          // Transform backend data to match frontend format
          const transformedVenues = data.facilities.map(facility => ({
            id: facility.id,
            name: facility.name,
            description: facility.description || 'No description available',
            address: facility.address,
            sport_types: facility.sport_types || [],
            price_range: facility.min_price <= 20 ? '0-20' : 
                        facility.min_price <= 40 ? '21-40' : 
                        facility.min_price <= 60 ? '41-60' : '60+',
            rating: facility.avg_rating || 0,
            total_reviews: 0, // Backend doesn't provide this yet
            photos: [], // Backend doesn't provide this yet
            amenities: [] // Backend doesn't provide this yet
          }));
          setVenues(transformedVenues);
          setFilteredVenues(transformedVenues);
        } else {
          console.error('Failed to fetch venues');
          // Fallback to mock data if API fails
          const mockVenues = [
            {
              id: 1,
              name: "Central Park Sports Center",
              description: "Premium sports facility with multiple courts and amenities",
              address: "123 Central Park, Downtown",
              sport_types: ["badminton", "tennis", "basketball"],
              price_range: "21-40",
              rating: 4.5,
              total_reviews: 128,
              photos: ["https://via.placeholder.com/400x300"],
              amenities: ["Parking", "Shower", "Equipment Rental", "Café"]
            }
          ];
          setVenues(mockVenues);
          setFilteredVenues(mockVenues);
        }
      } catch (error) {
        console.error('Error fetching venues:', error);
        // Fallback to mock data
        const mockVenues = [
          {
            id: 1,
            name: "Central Park Sports Center",
            description: "Premium sports facility with multiple courts and amenities",
            address: "123 Central Park, Downtown",
            sport_types: ["badminton", "tennis", "basketball"],
            price_range: "21-40",
            rating: 4.5,
            total_reviews: 128,
            photos: ["https://via.placeholder.com/400x300"],
            amenities: ["Parking", "Shower", "Equipment Rental", "Café"]
          }
        ];
        setVenues(mockVenues);
        setFilteredVenues(mockVenues);
      } finally {
        setLoading(false);
      }
    };

    fetchVenues();
  }, []);

  useEffect(() => {
    if (pageRef.current) {
      anime({
        targets: pageRef.current.querySelectorAll('.animate-on-scroll'),
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        delay: anime.stagger(200),
        easing: 'easeOutExpo'
      });
    }
  }, [filteredVenues]);

  useEffect(() => {
    let filtered = venues;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(venue =>
        venue.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        venue.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        venue.address.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by sport type
    if (selectedSport !== 'all') {
      filtered = filtered.filter(venue =>
        venue.sport_types.includes(selectedSport)
      );
    }

    // Filter by price range
    if (selectedPrice !== 'all') {
      filtered = filtered.filter(venue => venue.price_range === selectedPrice);
    }

    setFilteredVenues(filtered);
  }, [searchQuery, selectedSport, selectedPrice, venues]);

  const getPriceRangeText = (range) => {
    switch (range) {
      case '0-20': return '$0 - $20/hr';
      case '21-40': return '$21 - $40/hr';
      case '41-60': return '$41 - $60/hr';
      case '60+': return '$60+/hr';
      default: return 'All prices';
    }
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        isDark ? 'bg-dark-900' : 'bg-gray-50'
      }`}>
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700 text-white' 
        : 'bg-gradient-to-br from-primary-50 via-white to-accent-50 text-dark-900'
    }`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 glass border-b ${
        isDark ? 'border-dark-600' : 'border-gray-200'
      }`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/home" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">Q</span>
              </div>
              <h1 className="text-2xl font-bold">QuickCourt</h1>
            </Link>
            
            <div className="flex items-center space-x-4">
              <Link
                to="/profile"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  isDark
                    ? 'text-white hover:text-primary-300'
                    : 'text-dark-700 hover:text-primary-600'
                }`}
              >
                Profile
              </Link>
              <Link
                to="/my-bookings"
                className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
              >
                My Bookings
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8" ref={pageRef}>
        {/* Page Header */}
        <section className="mb-8">
          <h1 className="text-4xl font-bold mb-4 animate-on-scroll">Find Sports Venues</h1>
          <p className={`text-xl opacity-80 animate-on-scroll ${
            isDark ? 'text-white' : 'text-dark-700'
          }`}>
            Discover and book sports facilities in your area
          </p>
        </section>

        {/* Search and Filters */}
        <section className="mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            {/* Search Bar */}
            <div className="md:col-span-2">
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
                  isDark ? 'text-dark-400' : 'text-gray-400'
                }`} />
                <input
                  type="text"
                  placeholder="Search venues, sports, or locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    isDark
                      ? 'bg-dark-700 border-dark-600 text-white placeholder-dark-400 focus:border-primary-500'
                      : 'bg-white border-gray-300 text-dark-900 placeholder-gray-400 focus:border-primary-500'
                  }`}
                />
              </div>
            </div>

            {/* Sport Filter */}
            <div>
              <select
                value={selectedSport}
                onChange={(e) => setSelectedSport(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  isDark
                    ? 'bg-dark-700 border-dark-600 text-white focus:border-primary-500'
                    : 'bg-white border-gray-300 text-dark-900 focus:border-primary-500'
                }`}
              >
                {sports.map(sport => (
                  <option key={sport} value={sport}>
                    {sport === 'all' ? 'All Sports' : sport.charAt(0).toUpperCase() + sport.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div>
              <select
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  isDark
                    ? 'bg-dark-700 border-dark-600 text-white focus:border-primary-500'
                    : 'bg-white border-gray-300 text-dark-900 focus:border-primary-500'
                }`}
              >
                {priceRanges.map(range => (
                  <option key={range} value={range}>
                    {getPriceRangeText(range)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Results Count */}
        <section className="mb-6">
          <p className={`text-lg animate-on-scroll ${
            isDark ? 'text-white' : 'text-dark-700'
          }`}>
            Found <span className="font-semibold text-primary-500">{filteredVenues.length}</span> venues
          </p>
        </section>

        {/* Venues Grid */}
        <section>
          {filteredVenues.length === 0 ? (
            <div className="text-center py-12 animate-on-scroll">
              <div className="w-24 h-24 bg-gray-200 dark:bg-dark-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No venues found</h3>
              <p className={`opacity-70 ${
                isDark ? 'text-white' : 'text-dark-700'
              }`}>
                Try adjusting your search criteria or filters
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVenues.map((venue, index) => (
                <div
                  key={venue.id}
                  className={`p-6 rounded-2xl glass hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-on-scroll`}
                >
                  {/* Venue Image */}
                  <div className="w-full h-48 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl mb-4"></div>
                  
                  {/* Venue Info */}
                  <div className="mb-4">
                    <h3 className="font-semibold text-xl mb-2">{venue.name}</h3>
                    <p className={`text-sm opacity-70 mb-3 ${
                      isDark ? 'text-white' : 'text-dark-700'
                    }`}>
                      {venue.description}
                    </p>
                    
                    {/* Address */}
                    <div className="flex items-center space-x-2 mb-3">
                      <MapPin className="w-4 h-4 text-primary-500" />
                      <span className="text-sm opacity-70">{venue.address}</span>
                    </div>
                  </div>

                  {/* Sports and Rating */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex flex-wrap gap-2">
                      {venue.sport_types.slice(0, 2).map(sport => (
                        <span
                          key={sport}
                          className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs rounded-full"
                        >
                          {sport.charAt(0).toUpperCase() + sport.slice(1)}
                        </span>
                      ))}
                      {venue.sport_types.length > 2 && (
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full">
                          +{venue.sport_types.length - 2}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-semibold">{venue.rating}</span>
                      <span className="text-sm opacity-70">({venue.total_reviews})</span>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {venue.amenities.slice(0, 3).map(amenity => (
                        <span
                          key={amenity}
                          className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full"
                        >
                          {amenity}
                        </span>
                      ))}
                      {venue.amenities.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full">
                          +{venue.amenities.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Price and Action */}
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-primary-500">
                      From ${venue.price_range.split('-')[0]}/hr
                    </span>
                    <Link
                      to={`/venue/${venue.id}`}
                      className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors font-medium"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default VenuesPage;
