import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Import all page components
import LandingPage from './pages/LandingPage';
import Home from './pages/Home';
import Discover from './pages/Discover';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Booking from './pages/Booking';
import BookingConfirmation from './pages/BookingConfirmation';
import TimeSlotManagement from './pages/TimeSlotManagement';
import Profile from './pages/Profile';
import EditProfile from './pages/EditProfile';
import Venues from './pages/Venues';
import VenueDetails from './pages/VenueDetails';
import Verification from './pages/Verification';
import AboutUs from './pages/AboutUs';
import FacilityOwnerDashboard from './pages/FacilityOwnerDashboard';
import FacilityManagement from './pages/FacilityManagement';
import FacilityBookings from './pages/FacilityBookings';
import OwnerProfile from './pages/OwnerProfile';

// Import global styles
import './styles/global.css';

// Loading component
const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-gray-900 loading-fade-in">
      <div className="flex flex-col items-center space-y-6">
        {/* QuickCourt Logo */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white">
              <path
                d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <span className="text-2xl font-bold text-gray-900 dark:text-white font-lexend">QuickCourt</span>
        </div>

        {/* Spinning loader */}
        <div className="relative">
          <div className="w-12 h-12 border-4 border-gray-200 dark:border-gray-700 rounded-full"></div>
          <div className="absolute top-0 left-0 w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>

        {/* Loading text */}
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400 font-medium">Loading your experience...</p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">Please wait a moment</p>
        </div>

        {/* Loading dots animation */}
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  );
};

// Custom hook for loading state
const usePageLoading = () => {
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsLoading(true);
    
    // Simulate loading time (in real app, this would be based on actual loading)
    const minLoadingTime = 500; // Minimum loading time
    const maxLoadingTime = 1000; // Maximum loading time
    
    const loadingTime = Math.random() * (maxLoadingTime - minLoadingTime) + minLoadingTime;
    
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, loadingTime);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return isLoading;
};

// Component to conditionally render navbar and footer
const ConditionalLayout = () => {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';
  
  if (isLandingPage) {
    return null; // Don't render navbar and footer on landing page
  }
  
  return (
    <>
      <Navbar />
      <Footer />
    </>
  );
};

// Main content component with loading
const MainContent = () => {
  const isLoading = usePageLoading();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashboard" element={<Home />} />
      <Route path="/discover" element={<Discover />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/about" element={<AboutUs />} />
      
      {/* Protected Routes */}
      <Route path="/booking/:venueId?" element={<Booking />} />
      <Route path="/booking-confirmation/:bookingId" element={<BookingConfirmation />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/profile/edit" element={<EditProfile />} />
      <Route path="/venues" element={<Venues />} />
      <Route path="/venue/:id" element={<VenueDetails />} />
      <Route path="/verification" element={<Verification />} />
      
      {/* Facility Owner Routes */}
      <Route path="/facility/dashboard" element={<FacilityOwnerDashboard />} />
      <Route path="/facility/management" element={<FacilityManagement />} />
      <Route path="/facility/bookings" element={<FacilityBookings />} />
      <Route path="/facility/time-slots" element={<TimeSlotManagement />} />
      <Route path="/facility/profile" element={<OwnerProfile />} />
      
      {/* Catch-all route for 404 */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <ConditionalLayout />
          <main className="main-content">
            <MainContent />
          </main>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
