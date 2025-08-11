// Mock data for venues
export const mockVenues = [
  {
    id: 1,
    name: "Central Park Sports Complex",
    description: "Premier sports facility with multiple courts and modern amenities. Perfect for both casual and competitive play.",
    address: "123 Park Avenue, Downtown, City 12345",
    shortLocation: "Downtown",
    sports: ["Badminton", "Tennis", "Basketball"],
    startingPrice: 25,
    rating: 4.8,
    reviewCount: 124,
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600",
      "https://images.unsplash.com/photo-1552168324-d612d77725e3?w=600",
      "https://images.unsplash.com/photo-1594736797933-d0d4319668fb?w=600"
    ],
    amenities: [
      "Air Conditioning",
      "Parking Available",
      "Changing Rooms",
      "Equipment Rental",
      "Cafeteria",
      "WiFi"
    ],
    courts: [
      { id: 1, name: "Court A", sport: "Badminton", pricePerHour: 25 },
      { id: 2, name: "Court B", sport: "Badminton", pricePerHour: 25 },
      { id: 3, name: "Tennis Court 1", sport: "Tennis", pricePerHour: 35 },
      { id: 4, name: "Basketball Court", sport: "Basketball", pricePerHour: 30 }
    ],
    openHours: "6:00 AM - 11:00 PM",
    contact: "+1 (555) 123-4567",
    approved: true,
    featured: true
  },
  {
    id: 2,
    name: "Elite Badminton Academy",
    description: "Professional badminton courts with competition-grade flooring and lighting.",
    address: "456 Sports Street, Midtown, City 12345",
    shortLocation: "Midtown",
    sports: ["Badminton"],
    startingPrice: 30,
    rating: 4.9,
    reviewCount: 89,
    images: [
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600"
    ],
    amenities: [
      "Professional Courts",
      "Equipment Rental",
      "Coaching Available",
      "Parking Available",
      "Shower Facilities"
    ],
    courts: [
      { id: 1, name: "Pro Court 1", sport: "Badminton", pricePerHour: 35 },
      { id: 2, name: "Pro Court 2", sport: "Badminton", pricePerHour: 35 },
      { id: 3, name: "Training Court", sport: "Badminton", pricePerHour: 30 }
    ],
    openHours: "7:00 AM - 10:00 PM",
    contact: "+1 (555) 234-5678",
    approved: true,
    featured: true
  },
  {
    id: 3,
    name: "Community Recreation Center",
    description: "Affordable sports facility serving the local community with multiple sports options.",
    address: "789 Community Drive, Suburbs, City 12345",
    shortLocation: "Suburbs",
    sports: ["Basketball", "Tennis", "Volleyball"],
    startingPrice: 15,
    rating: 4.2,
    reviewCount: 67,
    images: [
      "https://images.unsplash.com/photo-1552168324-d612d77725e3?w=600",
      "https://images.unsplash.com/photo-1594736797933-d0d4319668fb?w=600"
    ],
    amenities: [
      "Parking Available",
      "Family Friendly",
      "Concession Stand",
      "Locker Rooms"
    ],
    courts: [
      { id: 1, name: "Basketball Court A", sport: "Basketball", pricePerHour: 20 },
      { id: 2, name: "Basketball Court B", sport: "Basketball", pricePerHour: 20 },
      { id: 3, name: "Tennis Court", sport: "Tennis", pricePerHour: 25 },
      { id: 4, name: "Volleyball Court", sport: "Volleyball", pricePerHour: 15 }
    ],
    openHours: "8:00 AM - 9:00 PM",
    contact: "+1 (555) 345-6789",
    approved: true,
    featured: false
  },
  {
    id: 4,
    name: "Premier Tennis Club",
    description: "Exclusive tennis facility with clay and hard courts for serious players.",
    address: "321 Tennis Lane, Uptown, City 12345",
    shortLocation: "Uptown",
    sports: ["Tennis"],
    startingPrice: 45,
    rating: 4.7,
    reviewCount: 156,
    images: [
      "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=600",
      "https://images.unsplash.com/photo-1562841791-9a0e4ac5a83c?w=600"
    ],
    amenities: [
      "Clay Courts",
      "Hard Courts",
      "Pro Shop",
      "Tennis Lessons",
      "Clubhouse",
      "Parking Available"
    ],
    courts: [
      { id: 1, name: "Clay Court 1", sport: "Tennis", pricePerHour: 50 },
      { id: 2, name: "Clay Court 2", sport: "Tennis", pricePerHour: 50 },
      { id: 3, name: "Hard Court 1", sport: "Tennis", pricePerHour: 45 },
      { id: 4, name: "Hard Court 2", sport: "Tennis", pricePerHour: 45 }
    ],
    openHours: "6:00 AM - 10:00 PM",
    contact: "+1 (555) 456-7890",
    approved: true,
    featured: true
  },
  {
    id: 5,
    name: "Urban Sports Hub",
    description: "Modern multi-sport facility in the heart of the city with state-of-the-art equipment.",
    address: "654 Urban Plaza, City Center, City 12345",
    shortLocation: "City Center",
    sports: ["Badminton", "Basketball", "Table Tennis"],
    startingPrice: 20,
    rating: 4.5,
    reviewCount: 98,
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600",
      "https://images.unsplash.com/photo-1552168324-d612d77725e3?w=600"
    ],
    amenities: [
      "Modern Equipment",
      "Air Conditioning",
      "Equipment Rental",
      "Valet Parking",
      "Sports Bar"
    ],
    courts: [
      { id: 1, name: "Badminton Court 1", sport: "Badminton", pricePerHour: 25 },
      { id: 2, name: "Badminton Court 2", sport: "Badminton", pricePerHour: 25 },
      { id: 3, name: "Basketball Court", sport: "Basketball", pricePerHour: 30 },
      { id: 4, name: "Table Tennis 1", sport: "Table Tennis", pricePerHour: 20 },
      { id: 5, name: "Table Tennis 2", sport: "Table Tennis", pricePerHour: 20 }
    ],
    openHours: "24/7",
    contact: "+1 (555) 567-8901",
    approved: true,
    featured: false
  },
  {
    id: 6,
    name: "Riverside Sports Complex",
    description: "Beautiful sports facility by the river with outdoor and indoor courts.",
    address: "987 Riverside Drive, Waterfront, City 12345",
    shortLocation: "Waterfront",
    sports: ["Tennis", "Basketball", "Volleyball"],
    startingPrice: 28,
    rating: 4.3,
    reviewCount: 73,
    images: [
      "https://images.unsplash.com/photo-1594736797933-d0d4319668fb?w=600",
      "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=600"
    ],
    amenities: [
      "Scenic Views",
      "Outdoor Courts",
      "Indoor Courts",
      "Parking Available",
      "Picnic Area"
    ],
    courts: [
      { id: 1, name: "Outdoor Tennis 1", sport: "Tennis", pricePerHour: 30 },
      { id: 2, name: "Indoor Tennis 1", sport: "Tennis", pricePerHour: 35 },
      { id: 3, name: "Outdoor Basketball", sport: "Basketball", pricePerHour: 25 },
      { id: 4, name: "Beach Volleyball", sport: "Volleyball", pricePerHour: 28 }
    ],
    openHours: "7:00 AM - 9:00 PM",
    contact: "+1 (555) 678-9012",
    approved: true,
    featured: false
  }
];

// Mock data for sports
export const mockSports = [
  {
    id: 1,
    name: "Badminton",
    icon: "🏸",
    description: "Fast-paced racquet sport",
    venueCount: 4
  },
  {
    id: 2,
    name: "Tennis",
    icon: "🎾",
    description: "Classic racquet sport",
    venueCount: 4
  },
  {
    id: 3,
    name: "Basketball",
    icon: "🏀",
    description: "Team sport with hoops",
    venueCount: 4
  },
  {
    id: 4,
    name: "Volleyball",
    icon: "🏐",
    description: "Team sport with net",
    venueCount: 2
  },
  {
    id: 5,
    name: "Table Tennis",
    icon: "🏓",
    description: "Indoor racquet sport",
    venueCount: 1
  }
];

// Helper functions
export const getVenueById = (id) => {
  return mockVenues.find(venue => venue.id === parseInt(id));
};

export const getFeaturedVenues = () => {
  return mockVenues.filter(venue => venue.featured);
};

export const getVenuesBySport = (sport) => {
  return mockVenues.filter(venue => 
    venue.sports.some(s => s.toLowerCase() === sport.toLowerCase())
  );
};

export const searchVenues = (query) => {
  const searchTerm = query.toLowerCase();
  return mockVenues.filter(venue =>
    venue.name.toLowerCase().includes(searchTerm) ||
    venue.shortLocation.toLowerCase().includes(searchTerm) ||
    venue.sports.some(sport => sport.toLowerCase().includes(searchTerm))
  );
};

export const filterVenues = (filters) => {
  let filtered = [...mockVenues];
  
  if (filters.sport && filters.sport !== 'all') {
    filtered = filtered.filter(venue =>
      venue.sports.some(s => s.toLowerCase() === filters.sport.toLowerCase())
    );
  }
  
  if (filters.minPrice !== undefined) {
    filtered = filtered.filter(venue => venue.startingPrice >= filters.minPrice);
  }
  
  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter(venue => venue.startingPrice <= filters.maxPrice);
  }
  
  if (filters.minRating !== undefined) {
    filtered = filtered.filter(venue => venue.rating >= filters.minRating);
  }
  
  if (filters.location && filters.location !== 'all') {
    filtered = filtered.filter(venue =>
      venue.shortLocation.toLowerCase() === filters.location.toLowerCase()
    );
  }
  
  return filtered;
};
