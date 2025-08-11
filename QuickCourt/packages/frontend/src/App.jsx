import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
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

// Page transition variants
const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98
  },
  in: {
    opacity: 1,
    y: 0,
    scale: 1
  },
  out: {
    opacity: 0,
    y: -20,
    scale: 1.02
  }
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.5
};

// Page wrapper component with transitions
const PageTransition = ({ children, className = "" }) => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className={`w-full ${className}`}
    >
      {children}
    </motion.div>
  );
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

// Routes wrapper component
const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        {/* Public Routes */}
        <Route path="/" element={
          <PageTransition>
            <LandingPage />
          </PageTransition>
        } />
        <Route path="/dashboard" element={
          <PageTransition>
            <Home />
          </PageTransition>
        } />
        <Route path="/discover" element={
          <PageTransition>
            <Discover />
          </PageTransition>
        } />
        <Route path="/login" element={
          <PageTransition>
            <Login />
          </PageTransition>
        } />
        <Route path="/signup" element={
          <PageTransition>
            <SignUp />
          </PageTransition>
        } />
        <Route path="/about" element={
          <PageTransition>
            <AboutUs />
          </PageTransition>
        } />
        
        {/* Protected Routes */}
        <Route path="/booking/:venueId?" element={
          <PageTransition>
            <Booking />
          </PageTransition>
        } />
        <Route path="/profile" element={
          <PageTransition>
            <Profile />
          </PageTransition>
        } />
        <Route path="/profile/edit" element={
          <PageTransition>
            <EditProfile />
          </PageTransition>
        } />
        <Route path="/venues" element={
          <PageTransition>
            <Venues />
          </PageTransition>
        } />
        <Route path="/venue/:id" element={
          <PageTransition>
            <VenueDetails />
          </PageTransition>
        } />
        <Route path="/verification" element={
          <PageTransition>
            <Verification />
          </PageTransition>
        } />
        
        {/* Facility Owner Routes */}
        <Route path="/facility/dashboard" element={
          <PageTransition>
            <FacilityOwnerDashboard />
          </PageTransition>
        } />
        <Route path="/facility/management" element={
          <PageTransition>
            <FacilityManagement />
          </PageTransition>
        } />
        
        {/* Catch-all route for 404 */}
        <Route path="*" element={
          <PageTransition>
            <Home />
          </PageTransition>
        } />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <ConditionalLayout />
          <main className="main-content">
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
          </main>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
