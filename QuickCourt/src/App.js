import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import SmoothScroll from './components/SmoothScroll';

// Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import HomePage from './pages/HomePage';
import VenuesPage from './pages/VenuesPage';
import VenueDetails from './pages/VenueDetails';
import BookingPage from './pages/BookingPage';
import BookingConfirmation from './pages/BookingConfirmation';
import ProfilePage from './pages/ProfilePage';
import MyBookings from './pages/MyBookings';
import FacilityOwnerDashboard from './pages/FacilityOwnerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminFacilityApproval from './pages/AdminFacilityApproval';
import AdminUserManagement from './pages/AdminUserManagement';
import GoogleAuthCallback from './pages/GoogleAuthCallback';

// Components
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import OwnerRoute from './components/OwnerRoute';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <SmoothScroll>
            <div className="App">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/auth/callback" element={<GoogleAuthCallback />} />
                
                {/* Protected User Routes */}
                <Route path="/home" element={
                  <ProtectedRoute>
                    <HomePage />
                  </ProtectedRoute>
                } />
                <Route path="/venues" element={
                  <ProtectedRoute>
                    <VenuesPage />
                  </ProtectedRoute>
                } />
                <Route path="/venue/:id" element={
                  <ProtectedRoute>
                    <VenueDetails />
                  </ProtectedRoute>
                } />
                <Route path="/booking/:courtId" element={
                  <ProtectedRoute>
                    <BookingPage />
                  </ProtectedRoute>
                } />
                <Route path="/booking-confirmation" element={
                  <ProtectedRoute>
                    <BookingConfirmation />
                  </ProtectedRoute>
                } />
                <Route path="/profile" element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                } />
                <Route path="/my-bookings" element={
                  <ProtectedRoute>
                    <MyBookings />
                  </ProtectedRoute>
                } />
                
                {/* Facility Owner Routes */}
                <Route path="/owner/dashboard" element={
                  <OwnerRoute>
                    <FacilityOwnerDashboard />
                  </OwnerRoute>
                } />
                
                {/* Admin Routes */}
                <Route path="/admin/dashboard" element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                } />
                <Route path="/admin/facilities" element={
                  <AdminRoute>
                    <AdminFacilityApproval />
                  </AdminRoute>
                } />
                <Route path="/admin/users" element={
                  <AdminRoute>
                    <AdminUserManagement />
                  </AdminRoute>
                } />
              </Routes>
              
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: 'var(--toast-bg)',
                    color: 'var(--toast-color)',
                  },
                }}
              />
            </div>
          </SmoothScroll>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
