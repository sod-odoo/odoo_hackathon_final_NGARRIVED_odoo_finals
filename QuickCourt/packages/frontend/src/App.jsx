import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AdminAuthProvider } from './contexts/AdminAuthContext';

import Footer from './components/Footer';
import CustomerNavbar from './components/CustomerNavbar';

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
import AddCourt from './pages/AddCourt';
import Bookings from './pages/Bookings'; // Added import for Bookings page
import AdminLayout from './components/admin/AdminLayout'; // Added import for AdminLayout
import AdminDashboard from './pages/admin/AdminDashboard'; // Added import for AdminDashboard
import FacilityApproval from './pages/admin/FacilityApproval'; // Added import for FacilityApproval
import UserManagement from './pages/admin/UserManagement'; // Added import for UserManagement
import AdminProfile from './pages/admin/AdminProfile'; // Added import for AdminProfile
import AdminLogin from './pages/admin/AdminLogin'; // Added import for AdminLogin
import ProtectedAdminRoute from './components/admin/ProtectedAdminRoute'; // Added import for ProtectedAdminRoute
import FacilityLayout from './components/facility/FacilityLayout'; // Added import for FacilityLayout
import ProtectedFacilityOwnerRoute from './components/facility/ProtectedFacilityOwnerRoute'; // Added import for ProtectedFacilityOwnerRoute

// Import global styles
import './styles/global.css';

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
    
    // Log error to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error caught by boundary:', error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
          <div className="text-center max-w-md mx-auto p-6">
            <div className="mb-6">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Oops! Something went wrong
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                We're sorry, but something unexpected happened. Please try refreshing the page.
              </p>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={() => window.location.reload()}
                className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-3 px-4 rounded-lg transition-colors"
              >
                Refresh Page
              </button>
              
              <button
                onClick={() => this.setState({ hasError: false, error: null, errorInfo: null })}
                className="w-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-medium py-3 px-4 rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
            
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="mt-6 text-left">
                <summary className="cursor-pointer text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200">
                  Error Details (Development)
                </summary>
                <div className="mt-2 p-3 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono text-gray-800 dark:text-gray-200 overflow-auto">
                  <div className="mb-2">
                    <strong>Error:</strong> {this.state.error.toString()}
                  </div>
                  <div>
                    <strong>Stack:</strong> {this.state.errorInfo.componentStack}
                  </div>
                </div>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Sports-themed Loading component with theme consistency
const LoadingSpinner = ({ progress = 80 }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-dark loading-fade-in overflow-hidden">
      <div className="flex flex-col items-center space-y-4 max-w-sm w-full px-4">
        {/* Brand Name with Theme Colors */}
        <div className="text-center mb-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-lexend mb-1 animate-pulse">
            QuickCourt
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Sports Booking Platform</p>
        </div>

        {/* Basketball Animation with Theme Colors */}
        <div className="relative w-24 h-24 mb-4">
          {/* Basketball Court Ground */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-secondary/40 dark:bg-secondary/20 rounded-full"></div>
          
          {/* Bouncing Basketball with Theme Integration */}
          <div className="absolute left-1/2 transform -translate-x-1/2 animate-basketball-bounce">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full relative shadow-md">
              {/* Basketball lines using theme colors */}
              <div className="absolute inset-0 rounded-full">
                {/* Vertical line */}
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/30 transform -translate-x-1/2"></div>
                {/* Horizontal line */}
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/30 transform -translate-y-1/2"></div>
                {/* Curved lines */}
                <div className="absolute inset-1 border border-white/20 rounded-full"></div>
                <div className="absolute inset-2 border border-white/10 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Sports Equipment Animation with Theme Colors */}
        <div className="flex justify-center space-x-3 mb-3">
          <div className="animate-sports-float">
            <div className="w-5 h-5 bg-gradient-to-br from-primary to-secondary rounded-full relative shadow-sm">
              {/* Themed sports ball */}
              <div className="absolute inset-0 rounded-full">
                <div className="absolute top-0 left-1/2 bottom-0 w-0.5 bg-white/40 transform -translate-x-1/2"></div>
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/40 transform -translate-y-1/2 rounded-full"></div>
              </div>
            </div>
          </div>
          <div className="animate-sports-float" style={{ animationDelay: '0.3s' }}>
            <div className="w-5 h-5 bg-gradient-to-br from-secondary to-primary rounded-full relative shadow-sm">
              {/* Themed sports ball */}
              <div className="absolute inset-0.5 border border-white/30 rounded-full"></div>
              <div className="absolute top-1 left-1 w-1 h-1 bg-white/50 rounded-full"></div>
              <div className="absolute bottom-1 right-1 w-1 h-1 bg-white/50 rounded-full"></div>
            </div>
          </div>
          <div className="animate-sports-float" style={{ animationDelay: '0.6s' }}>
            <div className="w-5 h-5 bg-gradient-to-br from-primary/80 to-secondary/80 rounded-full relative shadow-sm">
              {/* Themed sports ball */}
              <div className="absolute top-0 left-1/2 bottom-0 w-0.5 bg-white/40 transform -translate-x-1/2"></div>
              <div className="absolute inset-0.5 border border-white/25 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Progress Bar with Theme Colors */}
        <div className="w-full max-w-xs">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Loading Courts...</span>
            <span className="text-sm text-primary font-bold">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden shadow-inner">
            <div 
              className="bg-gradient-to-r from-primary via-secondary to-primary h-2 rounded-full transition-all duration-500 ease-out animate-progress-shine shadow-sm"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Dynamic Sports Messages */}
        <div className="text-center">
          <p className="text-gray-700 dark:text-gray-200 font-semibold text-lg mb-1">
            {progress < 25 ? 'Setting up the court...' :
             progress < 50 ? 'Warming up players...' :
             progress < 75 ? 'Preparing game rules...' :
             progress < 95 ? 'Final whistle approaching...' :
             'Game ready!'}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {progress < 25 ? 'Arranging sports equipment and venues' :
             progress < 50 ? 'Loading player profiles and preferences' :
             progress < 75 ? 'Setting up booking system and schedules' :
             progress < 95 ? 'Finalizing your sports experience' :
             'Welcome to QuickCourt!'}
          </p>
        </div>

        {/* Sport Icons with Theme Integration */}
        <div className="flex space-x-1.5 mt-2">
          <div className="w-6 h-6 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center animate-bounce">
            <span className="text-sm">🏀</span>
          </div>
          <div className="w-6 h-6 bg-secondary/10 dark:bg-secondary/20 rounded-full flex items-center justify-center animate-bounce" style={{ animationDelay: '0.2s' }}>
            <span className="text-sm">🏸</span>
          </div>
          <div className="w-6 h-6 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center animate-bounce" style={{ animationDelay: '0.4s' }}>
            <span className="text-sm">⚽</span>
          </div>
          <div className="w-6 h-6 bg-secondary/10 dark:bg-secondary/20 rounded-full flex items-center justify-center animate-bounce" style={{ animationDelay: '0.6s' }}>
            <span className="text-sm">🎾</span>
          </div>
          <div className="w-6 h-6 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center animate-bounce" style={{ animationDelay: '0.8s' }}>
            <span className="text-sm">🏐</span>
          </div>
        </div>

        {/* Subtle Loading Indicator */}
        <div className="flex space-x-1 mt-4">
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
        </div>
      </div>
    </div>
  );
};

// Custom hook for loading state with progress
const usePageLoading = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    setIsLoading(true);
    setProgress(0);
    
    // Prevent scrolling during loading
    document.body.classList.remove('loading-complete');
    document.documentElement.classList.remove('loading-complete');
    
    // Simulate realistic loading with progress updates
    const totalTime = 1500; // Total loading time
    const progressInterval = 50; // Update every 50ms
    const progressStep = 100 / (totalTime / progressInterval);
    
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += progressStep + Math.random() * 5; // Add some randomness
      
      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(100);
        clearInterval(interval);
        
        // Small delay after reaching 100% before hiding
        setTimeout(() => {
          setIsLoading(false);
          setProgress(0);
          // Restore scrolling
          document.body.classList.add('loading-complete');
          document.documentElement.classList.add('loading-complete');
        }, 200);
      } else {
        setProgress(Math.min(currentProgress, 95)); // Cap at 95% until complete
      }
    }, progressInterval);

    return () => {
      clearInterval(interval);
      // Ensure scrolling is restored if component unmounts
      document.body.classList.add('loading-complete');
      document.documentElement.classList.add('loading-complete');
    };
  }, [location.pathname]);

  return { isLoading, progress };
};

// Component to conditionally render navbar and footer
const ConditionalLayout = () => {
  const location = useLocation();
  
  const isLandingPage = location.pathname === '/';
  const isFacilityOwnerPage = location.pathname.startsWith('/facility/');
  const isAdminPage = location.pathname.startsWith('/admin/');
  
  // Don't render navbar and footer on landing page, facility owner pages, or admin pages
  if (isLandingPage || isFacilityOwnerPage || isAdminPage) {
    return null;
  }
  
  // Show CustomerNavbar on customer pages
  return (
    <>
      <CustomerNavbar />
      <Footer />
    </>
  );
};

// Main content component with loading
const MainContent = () => {
  const { isLoading, progress } = usePageLoading();

  if (isLoading) {
    return <LoadingSpinner progress={progress} />;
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
      <Route path="/bookings" element={<Bookings />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/profile/edit" element={<EditProfile />} />
      <Route path="/venues" element={<Venues />} />
      <Route path="/venue/:id" element={<VenueDetails />} />
      <Route path="/verification" element={<Verification />} />
      
      {/* Facility Owner Routes - Protected with FacilityLayout and Role Check */}
      <Route path="/facility" element={<Navigate to="/facility/dashboard" replace />} />
      <Route path="/facility/dashboard" element={
        <ProtectedFacilityOwnerRoute>
          <FacilityLayout>
            <FacilityOwnerDashboard />
          </FacilityLayout>
        </ProtectedFacilityOwnerRoute>
      } />
      <Route path="/facility/management" element={
        <ProtectedFacilityOwnerRoute>
          <FacilityLayout>
            <FacilityManagement />
          </FacilityLayout>
        </ProtectedFacilityOwnerRoute>
      } />
      <Route path="/facility/add-court" element={
        <ProtectedFacilityOwnerRoute>
          <FacilityLayout>
            <AddCourt />
          </FacilityLayout>
        </ProtectedFacilityOwnerRoute>
      } />
      <Route path="/facility/bookings" element={
        <ProtectedFacilityOwnerRoute>
          <FacilityLayout>
            <FacilityBookings />
          </FacilityLayout>
        </ProtectedFacilityOwnerRoute>
      } />
      <Route path="/facility/time-slots" element={
        <ProtectedFacilityOwnerRoute>
          <FacilityLayout>
            <TimeSlotManagement />
          </FacilityLayout>
        </ProtectedFacilityOwnerRoute>
      } />
      <Route path="/facility/profile" element={
        <ProtectedFacilityOwnerRoute>
          <FacilityLayout>
            <OwnerProfile />
          </FacilityLayout>
        </ProtectedFacilityOwnerRoute>
      } />
      
      {/* Admin Routes - Protected with AdminAuthProvider */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={
        <ProtectedAdminRoute>
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        </ProtectedAdminRoute>
      } />
      <Route path="/admin/facility-approval" element={
        <ProtectedAdminRoute>
          <AdminLayout>
            <FacilityApproval />
          </AdminLayout>
        </ProtectedAdminRoute>
      } />
      <Route path="/admin/user-management" element={
        <ProtectedAdminRoute>
          <AdminLayout>
            <UserManagement />
          </AdminLayout>
        </ProtectedAdminRoute>
      } />
      <Route path="/admin/profile" element={
        <ProtectedAdminRoute>
          <AdminLayout>
            <AdminProfile />
          </AdminLayout>
        </ProtectedAdminRoute>
      } />
      
      {/* Catch-all route for 404 */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
};

function App() {
  // Initialize scrolling state on app load
  useEffect(() => {
    document.body.classList.add('loading-complete');
    document.documentElement.classList.add('loading-complete');
  }, []);

  return (
    <ThemeProvider>
      <AuthProvider>
        <AdminAuthProvider>
          <Router>
            <ErrorBoundary>
              <div className="App">
                <ConditionalLayout />
                <main className="main-content">
                  <MainContent />
                </main>
              </div>
            </ErrorBoundary>
          </Router>
        </AdminAuthProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
