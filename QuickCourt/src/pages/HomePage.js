import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { 
  Search, 
  Bell, 
  MapPin, 
  Clock, 
  Star, 
  Calendar,
  TrendingUp,
  Users,
  BookOpen,
  Settings,
  LogOut,
  Moon,
  Sun,
  Menu,
  X
} from 'lucide-react';
import anime from 'animejs';

const HomePage = () => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    if (heroRef.current) {
      anime({
        targets: heroRef.current.querySelectorAll('.animate-on-scroll'),
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        delay: anime.stagger(200),
        easing: 'easeOutExpo'
      });
    }
  }, []);

  const handleLogout = () => {
    logout();
  };

  // Role-based quick actions
  const getQuickActions = () => {
    const baseActions = [
      {
        icon: <MapPin className="w-8 h-8" />,
        title: "Find Venues",
        description: "Discover sports facilities near you",
        link: "/venues",
        color: "from-blue-500 to-blue-600"
      },
      {
        icon: <Calendar className="w-8 h-8" />,
        title: "My Bookings",
        description: "View and manage your reservations",
        link: "/my-bookings",
        color: "from-green-500 to-green-600"
      }
    ];

    // Add role-specific actions
    if (user?.role === 'facility_owner') {
      baseActions.push(
        {
          icon: <Settings className="w-8 h-8" />,
          title: "Manage Facilities",
          description: "Manage your sports facilities and courts",
          link: "/owner/dashboard",
          color: "from-purple-500 to-purple-600"
        },
        {
          icon: <TrendingUp className="w-8 h-8" />,
          title: "Owner Dashboard",
          description: "View facility analytics and bookings",
          link: "/owner/dashboard",
          color: "from-orange-500 to-orange-600"
        }
      );
    }

    if (user?.role === 'admin') {
      baseActions.push(
        {
          icon: <Settings className="w-8 h-8" />,
          title: "Admin Dashboard",
          description: "Manage users, facilities, and system",
          link: "/admin/dashboard",
          color: "from-red-500 to-red-600"
        },
        {
          icon: <Users className="w-8 h-8" />,
          title: "User Management",
          description: "Manage all users and permissions",
          link: "/admin/users",
          color: "from-purple-500 to-purple-600"
        },
        {
          icon: <BookOpen className="w-8 h-8" />,
          title: "Facility Approval",
          description: "Approve or reject facility requests",
          link: "/admin/facilities",
          color: "from-orange-500 to-orange-600"
        }
      );
    }

    // Add general user actions for all roles
    baseActions.push(
      {
        icon: <BookOpen className="w-8 h-8" />,
        title: "Book Court",
        description: "Reserve a court for your game",
        link: "/venues",
        color: "from-indigo-500 to-indigo-600"
      }
    );

    return baseActions;
  };

  const quickActions = getQuickActions();

  const recentBookings = [
    {
      id: 1,
      venue: "Central Park Sports Center",
      court: "Court 3",
      sport: "Badminton",
      date: "Today",
      time: "6:00 PM - 7:00 PM",
      status: "confirmed"
    },
    {
      id: 2,
      venue: "City Sports Complex",
      court: "Court 1",
      sport: "Tennis",
      date: "Tomorrow",
      time: "5:00 PM - 6:00 PM",
      status: "confirmed"
    }
  ];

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
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">Q</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold">QuickCourt</h1>
                {/* Role Badge */}
                {user?.role && (
                  <div className={`text-xs px-2 py-1 rounded-full font-medium ${
                    user.role === 'admin' 
                      ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                      : user.role === 'facility_owner'
                      ? 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300'
                      : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                  }`}>
                    {user.role === 'admin' ? 'Admin' : 
                     user.role === 'facility_owner' ? 'Facility Owner' : 
                     'User'}
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className={`w-6 h-6 ${isDark ? 'text-white' : 'text-dark-700'}`} />
                ) : (
                  <Menu className={`w-6 h-6 ${isDark ? 'text-white' : 'text-dark-700'}`} />
                )}
              </button>

              {/* Role-based Navigation Menu */}
              <nav className="hidden md:flex items-center space-x-2">
                <Link
                  to="/venues"
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    isDark 
                      ? 'text-white hover:bg-dark-700' 
                      : 'text-dark-700 hover:bg-gray-100'
                  }`}
                >
                  Venues
                </Link>
                <Link
                  to="/my-bookings"
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    isDark 
                      ? 'text-white hover:bg-dark-700' 
                      : 'text-dark-700 hover:bg-gray-100'
                  }`}
                >
                  My Bookings
                </Link>
                
                {/* Facility Owner Navigation */}
                {user?.role === 'facility_owner' && (
                  <>
                    <Link
                      to="/owner/dashboard"
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        isDark 
                          ? 'text-purple-300 hover:bg-dark-700' 
                          : 'text-purple-600 hover:bg-purple-50'
                      }`}
                    >
                      Owner Dashboard
                    </Link>
                  </>
                )}
                
                {/* Admin Navigation */}
                {user?.role === 'admin' && (
                  <>
                    <Link
                      to="/admin/dashboard"
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        isDark 
                          ? 'text-red-300 hover:bg-dark-700' 
                          : 'text-red-600 hover:bg-red-50'
                      }`}
                    >
                      Admin Dashboard
                    </Link>
                    <Link
                      to="/admin/users"
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        isDark 
                          ? 'text-red-300 hover:bg-dark-700' 
                          : 'text-red-600 hover:bg-red-50'
                      }`}
                    >
                      Users
                    </Link>
                    <Link
                      to="/admin/facilities"
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        isDark 
                          ? 'text-red-300 hover:bg-dark-700' 
                          : 'text-red-600 hover:bg-red-50'
                      }`}
                    >
                      Facilities
                    </Link>
                  </>
                )}
              </nav>

              {/* Search Bar */}
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
                  isDark ? 'text-dark-400' : 'text-gray-400'
                }`} />
                <input
                  type="text"
                  placeholder="Search venues, sports..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`pl-10 pr-4 py-2 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 w-64 ${
                    isDark
                      ? 'bg-dark-700 border-dark-600 text-white placeholder-dark-400 focus:border-primary-500'
                      : 'bg-white border-gray-300 text-dark-900 placeholder-gray-400 focus:ring-primary-500'
                  }`}
                />
              </div>

              {/* Theme Toggle */}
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

              {/* Notifications */}
              <button className={`p-2 rounded-lg transition-colors ${
                isDark 
                  ? 'bg-dark-700 hover:bg-dark-600 text-white' 
                  : 'bg-white hover:bg-gray-100 text-dark-900 shadow-lg'
              }`}>
                <Bell className="w-5 h-5" />
              </button>

              {/* User Menu */}
              <div className="relative group">
                <button className="flex items-center space-x-2 p-2 rounded-lg transition-colors hover:bg-opacity-80">
                  <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {user?.full_name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <span className="font-medium">{user?.full_name}</span>
                </button>
                
                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border dark:border-dark-600">
                  <div className="py-2">
                    <Link
                      to="/profile"
                      className="flex items-center space-x-2 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
                    >
                      <Settings className="w-4 h-4" />
                      <span>Profile Settings</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors w-full text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className={`md:hidden glass border-b ${
          isDark ? 'border-dark-600' : 'border-gray-200'
        }`}>
          <div className="container mx-auto px-6 py-4">
            <nav className="space-y-2">
              <Link
                to="/venues"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2 rounded-lg font-medium transition-colors ${
                  isDark 
                    ? 'text-white hover:bg-dark-700' 
                    : 'text-dark-700 hover:bg-gray-100'
                }`}
              >
                Venues
              </Link>
              <Link
                to="/my-bookings"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2 rounded-lg font-medium transition-colors ${
                  isDark 
                    ? 'text-white hover:bg-dark-700' 
                    : 'text-dark-700 hover:bg-gray-100'
                }`}
              >
                My Bookings
              </Link>
              
              {/* Facility Owner Mobile Navigation */}
              {user?.role === 'facility_owner' && (
                <Link
                  to="/owner/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-lg font-medium transition-colors ${
                    isDark 
                      ? 'text-purple-300 hover:bg-dark-700' 
                      : 'text-purple-600 hover:bg-purple-50'
                  }`}
                >
                  Owner Dashboard
                </Link>
              )}
              
              {/* Admin Mobile Navigation */}
              {user?.role === 'admin' && (
                <>
                  <Link
                    to="/admin/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2 rounded-lg font-medium transition-colors ${
                      isDark 
                        ? 'text-red-300 hover:bg-dark-700' 
                        : 'text-red-600 hover:bg-red-50'
                    }`}
                  >
                    Admin Dashboard
                  </Link>
                  <Link
                    to="/admin/users"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2 rounded-lg font-medium transition-colors ${
                      isDark 
                        ? 'text-red-300 hover:bg-dark-700' 
                        : 'text-red-600 hover:bg-red-50'
                    }`}
                  >
                    Users
                  </Link>
                  <Link
                    to="/admin/facilities"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2 rounded-lg font-medium transition-colors ${
                      isDark 
                        ? 'text-red-300 hover:bg-dark-700' 
                        : 'text-red-600 hover:bg-red-50'
                    }`}
                  >
                    Facilities
                  </Link>
                </>
              )}
            </nav>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <section ref={heroRef} className="mb-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-on-scroll">
              Welcome back, {user?.full_name?.split(' ')[0]}! 👋
            </h1>
            <p className={`text-xl opacity-80 max-w-2xl mx-auto animate-on-scroll ${
              isDark ? 'text-white' : 'text-dark-700'
            }`}>
              {user?.role === 'admin' 
                ? 'Manage the QuickCourt platform, users, and facilities from your admin dashboard.'
                : user?.role === 'facility_owner'
                ? 'Manage your sports facilities, courts, and view booking analytics.'
                : 'Ready to book your next game? Find the perfect court and get playing!'
              }
            </p>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 animate-on-scroll">Quick Actions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className="group animate-on-scroll"
              >
                <div className={`p-6 rounded-2xl bg-gradient-to-br ${action.color} text-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2`}>
                  <div className="mb-4">{action.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{action.title}</h3>
                  <p className="opacity-90 text-sm">{action.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Role-based Stats Overview */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 animate-on-scroll">
            {user?.role === 'admin' ? 'Platform Overview' : 
             user?.role === 'facility_owner' ? 'Facility Analytics' : 
             'Your Activity'}
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {user?.role === 'admin' ? (
              // Admin Stats
              <>
                <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-70">Total Users</p>
                      <p className="text-2xl font-bold">156</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                </div>
                
                <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-70">Total Facilities</p>
                      <p className="text-2xl font-bold">23</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                </div>
                
                <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-70">Pending Approvals</p>
                      <p className="text-2xl font-bold">5</p>
                    </div>
                    <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-xl flex items-center justify-center">
                      <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    </div>
                  </div>
                </div>
                
                <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-70">Total Bookings</p>
                      <p className="text-2xl font-bold">1,247</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                  </div>
                </div>
              </>
            ) : user?.role === 'facility_owner' ? (
              // Facility Owner Stats
              <>
                <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-70">Total Bookings</p>
                      <p className="text-2xl font-bold">89</p>
                    </div>
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-xl flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                  </div>
                </div>
                
                <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-70">Active Courts</p>
                      <p className="text-2xl font-bold">6</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                </div>
                
                <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-70">This Month</p>
                      <p className="text-2xl font-bold">23</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                  </div>
                </div>
                
                <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-70">Revenue</p>
                      <p className="text-2xl font-bold">$2,456</p>
                    </div>
                    <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    </div>
                  </div>
                </div>
              </>
            ) : (
              // Regular User Stats
              <>
                <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-70">Total Bookings</p>
                      <p className="text-2xl font-bold">24</p>
                    </div>
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-xl flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                  </div>
                </div>
                
                <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-70">This Month</p>
                      <p className="text-2xl font-bold">8</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                </div>
                
                <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-70">Favorite Sport</p>
                      <p className="text-2xl font-bold">Badminton</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center">
                      <Star className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                  </div>
                </div>
                
                <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-70">Total Spent</p>
                      <p className="text-2xl font-bold">$156</p>
                    </div>
                    <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {/* Recent Bookings */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold animate-on-scroll">Recent Bookings</h2>
            <Link
              to="/my-bookings"
              className="text-primary-500 hover:text-primary-600 font-medium transition-colors animate-on-scroll"
            >
              View All
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentBookings.map((booking, index) => (
              <div
                key={booking.id}
                className={`p-6 rounded-2xl glass animate-on-scroll`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">{booking.venue}</h3>
                    <div className="flex items-center space-x-4 text-sm opacity-70">
                      <span className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{booking.court}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Star className="w-4 h-4" />
                        <span>{booking.sport}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{booking.date} • {booking.time}</span>
                      </span>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    booking.status === 'confirmed' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}>
                    {booking.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Venues */}
        <section>
          <h2 className="text-2xl font-bold mb-6 animate-on-scroll">Popular Venues</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl glass animate-on-scroll cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
              >
                <div className="w-full h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl mb-4"></div>
                <h3 className="font-semibold text-lg mb-2">Sports Complex {index}</h3>
                <p className="text-sm opacity-70 mb-3">Multiple sports available with premium facilities</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm">4.{index + 2}</span>
                  </div>
                  <span className="text-sm font-medium text-primary-500">From $25/hr</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;
