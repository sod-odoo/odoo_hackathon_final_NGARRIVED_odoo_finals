import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Calendar, 
  Plus, 
  Edit3, 
  Trash2, 
  Eye,
  BarChart3,
  PieChart,
  Activity,
  Settings,
  MapPin,
  Clock,
  Star
} from 'lucide-react';
import anime from 'animejs';

const FacilityOwnerDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [facilities, setFacilities] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data - replace with API call
  useEffect(() => {
    setTimeout(() => {
      setFacilities([
        {
          id: 1,
          name: 'Elite Sports Complex',
          address: '123 Sports Avenue, Downtown District',
          city: 'Metro City',
          status: 'active',
          totalCourts: 8,
          activeBookings: 12,
          totalEarnings: 2840,
          rating: 4.8,
          sports: ['Badminton', 'Tennis', 'Squash', 'Table Tennis']
        },
        {
          id: 2,
          name: 'Grand Tennis Club',
          address: '456 Tennis Road, Uptown',
          city: 'Metro City',
          status: 'pending',
          totalCourts: 4,
          activeBookings: 0,
          totalEarnings: 0,
          rating: 0,
          sports: ['Tennis']
        }
      ]);

      setBookings([
        {
          id: 'BK001',
          court: 'Court A',
          sport: 'Badminton',
          user: 'John Doe',
          date: '2024-01-20',
          time: '14:00',
          duration: 2,
          amount: 50,
          status: 'confirmed'
        },
        {
          id: 'BK002',
          court: 'Tennis Court 1',
          sport: 'Tennis',
          user: 'Jane Smith',
          date: '2024-01-22',
          time: '16:00',
          duration: 1,
          amount: 45,
          status: 'upcoming'
        }
      ]);

      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    if (!loading) {
      anime({
        targets: '.dashboard-card',
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 600,
        easing: 'easeOutCubic',
        delay: anime.stagger(100)
      });
    }
  }, [loading]);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'facilities', label: 'Facilities', icon: MapPin },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300';
      case 'inactive':
        return 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'pending':
        return 'Pending Approval';
      case 'inactive':
        return 'Inactive';
      default:
        return 'Unknown';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-dark-900 dark:to-dark-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-dark-900 dark:to-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="dashboard-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Welcome back, {user?.fullName || 'Facility Owner'}!
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Manage your sports facilities and track your business performance
              </p>
            </div>
            <button
              onClick={() => navigate('/owner/facilities/add')}
              className="flex items-center space-x-2 px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>Add Facility</span>
            </button>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Total Facilities</p>
                  <p className="text-3xl font-bold">{facilities.length}</p>
                </div>
                <MapPin className="w-8 h-8 text-blue-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm font-medium">Active Bookings</p>
                  <p className="text-3xl font-bold">
                    {bookings.filter(b => b.status === 'upcoming' || b.status === 'confirmed').length}
                  </p>
                </div>
                <Calendar className="w-8 h-8 text-green-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm font-medium">Total Courts</p>
                  <p className="text-3xl font-bold">
                    {facilities.reduce((sum, f) => sum + f.totalCourts, 0)}
                  </p>
                </div>
                <Users className="w-8 h-8 text-yellow-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Total Earnings</p>
                  <p className="text-3xl font-bold">
                    ${facilities.reduce((sum, f) => sum + f.totalEarnings, 0).toLocaleString()}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-purple-200" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs and Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Tabs */}
          <div className="lg:col-span-1">
            <div className="dashboard-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-6 sticky top-8">
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Recent Activity */}
                <div className="dashboard-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Recent Activity</h2>
                  
                  <div className="space-y-4">
                    {bookings.slice(0, 5).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-dark-700 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                              {booking.sport.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {booking.user} booked {booking.court}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {booking.date} at {booking.time}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-primary-600 dark:text-primary-400">
                            ${booking.amount}
                          </p>
                          <p className={`text-xs px-2 py-1 rounded-full ${
                            booking.status === 'confirmed' 
                              ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                              : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                          }`}>
                            {booking.status}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Stats Chart Placeholder */}
                <div className="dashboard-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Booking Trends</h2>
                  <div className="h-64 bg-gray-100 dark:bg-dark-700 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                      <p className="text-gray-500 dark:text-gray-400">Chart will be implemented here</p>
                      <p className="text-sm text-gray-400 dark:text-gray-500">Daily/Weekly/Monthly booking trends</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Facilities Tab */}
            {activeTab === 'facilities' && (
              <div className="dashboard-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Facilities</h2>
                  <button
                    onClick={() => navigate('/owner/facilities/add')}
                    className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New</span>
                  </button>
                </div>

                <div className="space-y-6">
                  {facilities.map((facility) => (
                    <div key={facility.id} className="border border-gray-200 dark:border-dark-700 rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                              {facility.name}
                            </h3>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(facility.status)}`}>
                              {getStatusLabel(facility.status)}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300 mb-3">
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-1" />
                              {facility.address}, {facility.city}
                            </div>
                            <div className="flex items-center">
                              <Users className="w-4 h-4 mr-1" />
                              {facility.totalCourts} courts
                            </div>
                            <div className="flex items-center">
                              <Star className="w-4 h-4 mr-1" />
                              {facility.rating > 0 ? facility.rating : 'No ratings'}
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {facility.sports.map((sport, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-xs font-medium"
                              >
                                {sport}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary-500">
                            ${facility.totalEarnings.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">Total earnings</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-dark-700">
                        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                          <Calendar className="w-4 h-4" />
                          <span>{facility.activeBookings} active bookings</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="flex items-center space-x-2 px-3 py-2 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors">
                            <Eye className="w-4 h-4" />
                            <span>View</span>
                          </button>
                          <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
                            <Edit3 className="w-4 h-4" />
                            <span>Edit</span>
                          </button>
                          <button className="flex items-center space-x-2 px-3 py-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bookings Tab */}
            {activeTab === 'bookings' && (
              <div className="dashboard-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Recent Bookings</h2>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-dark-700">
                        <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Court</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">User</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Date & Time</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Amount</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((booking) => (
                        <tr key={booking.id} className="border-b border-gray-100 dark:border-dark-600">
                          <td className="py-3 px-4">
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{booking.court}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{booking.sport}</div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-gray-900 dark:text-white">{booking.user}</td>
                          <td className="py-3 px-4">
                            <div>
                              <div className="text-gray-900 dark:text-white">{booking.date}</div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">{booking.time}</div>
                            </div>
                          </td>
                          <td className="py-3 px-4 font-semibold text-primary-600 dark:text-primary-400">
                            ${booking.amount}
                          </td>
                          <td className="py-3 px-4">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              booking.status === 'confirmed' 
                                ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                                : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                            }`}>
                              {booking.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <button className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="dashboard-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Earnings Overview</h2>
                  <div className="h-64 bg-gray-100 dark:bg-dark-700 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <PieChart className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                      <p className="text-gray-500 dark:text-gray-400">Earnings chart will be implemented here</p>
                      <p className="text-sm text-gray-400 dark:text-gray-500">Monthly/Weekly earnings breakdown</p>
                    </div>
                  </div>
                </div>

                <div className="dashboard-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Peak Hours Analysis</h2>
                  <div className="h-64 bg-gray-100 dark:bg-dark-700 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <Activity className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                      <p className="text-gray-500 dark:text-gray-400">Peak hours chart will be implemented here</p>
                      <p className="text-sm text-gray-400 dark:text-gray-500">Most popular booking times</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="dashboard-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Account Settings</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Business Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Business Name
                        </label>
                        <input
                          type="text"
                          defaultValue={user?.fullName || ''}
                          className="w-full p-3 border border-gray-200 dark:border-dark-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-dark-700 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Contact Email
                        </label>
                        <input
                          type="email"
                          defaultValue={user?.email || ''}
                          className="w-full p-3 border border-gray-200 dark:border-dark-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-dark-700 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Notification Preferences</h3>
                    <div className="space-y-3">
                      <label className="flex items-center space-x-3">
                        <input type="checkbox" defaultChecked className="text-primary-500 rounded" />
                        <span className="text-gray-700 dark:text-gray-300">New booking notifications</span>
                      </label>
                      <label className="flex items-center space-x-3">
                        <input type="checkbox" defaultChecked className="text-primary-500 rounded" />
                        <span className="text-gray-700 dark:text-gray-300">Payment confirmations</span>
                      </label>
                      <label className="flex items-center space-x-3">
                        <input type="checkbox" className="text-primary-500 rounded" />
                        <span className="text-gray-700 dark:text-gray-300">Weekly reports</span>
                      </label>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-200 dark:border-dark-700">
                    <button className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacilityOwnerDashboard;
