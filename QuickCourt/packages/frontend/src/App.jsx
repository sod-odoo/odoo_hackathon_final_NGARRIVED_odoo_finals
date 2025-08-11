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
import Profile from './pages/Profile';
import EditProfile from './pages/EditProfile';
import Venues from './pages/Venues';
import VenueDetails from './pages/VenueDetails';
import Verification from './pages/Verification';
import AboutUs from './pages/AboutUs';
import FacilityOwnerDashboard from './pages/FacilityOwnerDashboard';
import FacilityManagement from './pages/FacilityManagement';

// Import global styles
import './styles/global.css';

// Loading component
const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-gray-900 bg-opacity-80 dark:bg-opacity-80 backdrop-blur-sm">
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-gray-200 dark:border-gray-700 rounded-full"></div>
          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
        <p className="text-gray-600 dark:text-gray-400 font-medium">Loading...</p>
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
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300); // Adjust loading time as needed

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
      <Route path="/profile" element={<Profile />} />
      <Route path="/profile/edit" element={<EditProfile />} />
      <Route path="/venues" element={<Venues />} />
      <Route path="/venue/:id" element={<VenueDetails />} />
      <Route path="/verification" element={<Verification />} />
      
      {/* Facility Owner Routes */}
      <Route path="/facility/dashboard" element={<FacilityOwnerDashboard />} />
      <Route path="/facility/management" element={<FacilityManagement />} />
      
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
