import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { 
  Users, 
  Building2, 
  Calendar, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  X,
  ArrowRight,
  Eye,
  Settings,
  BarChart3,
  Activity,
  DollarSign,
  Clock
} from 'lucide-react';
import anime from 'animejs';

const AdminDashboard = () => {
  const { user } = useAuth();
  const { isDark } = useTheme();
  const [stats, setStats] = useState(null);
  const [pendingFacilities, setPendingFacilities] = useState([]);
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const pageRef = useRef(null);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        
        // Fetch dashboard stats
        const statsResponse = await fetch('http://localhost:5000/api/admin/dashboard', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (statsResponse.ok) {
          const statsData = await statsResponse.json();
          setStats(statsData);
        }

        // Fetch pending facilities
        const facilitiesResponse = await fetch('http://localhost:5000/api/admin/facilities/pending', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (facilitiesResponse.ok) {
          const facilitiesData = await facilitiesResponse.json();
          setPendingFacilities(facilitiesData);
        }

        // Fetch recent users
        const usersResponse = await fetch('http://localhost:5000/api/admin/users', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (usersResponse.ok) {
          const usersData = await usersResponse.json();
          setRecentUsers(usersData.slice(0, 5)); // Show only 5 recent users
        }

      } catch (error) {
        console.error('Error fetching admin data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  useEffect(() => {
    if (pageRef.current && stats) {
      anime({
        targets: pageRef.current.querySelectorAll('.animate-on-scroll'),
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        delay: anime.stagger(200),
        easing: 'easeOutExpo'
      });
    }
  }, [stats]);

  const handleApproveFacility = async (facilityId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/facilities/${facilityId}/approve`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        // Remove from pending list
        setPendingFacilities(prev => prev.filter(f => f.id !== facilityId));
        // Update stats
        if (stats) {
          setStats(prev => ({
            ...prev,
            total_facilities: prev.total_facilities + 1
          }));
        }
        alert('Facility approved successfully!');
      } else {
        const error = await response.json();
        alert(`Failed to approve facility: ${error.message}`);
      }
    } catch (error) {
      console.error('Error approving facility:', error);
      alert('Failed to approve facility');
    }
  };

  const handleRejectFacility = async (facilityId) => {
    if (!window.confirm('Are you sure you want to reject this facility? This action cannot be undone.')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/facilities/${facilityId}/reject`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        // Remove from pending list
        setPendingFacilities(prev => prev.filter(f => f.id !== facilityId));
        alert('Facility rejected successfully!');
      } else {
        const error = await response.json();
        alert(`Failed to reject facility: ${error.message}`);
      }
    } catch (error) {
      console.error('Error rejecting facility:', error);
      alert('Failed to reject facility');
    }
  };

  const handleBanUser = async (userId) => {
    if (!window.confirm('Are you sure you want to ban this user?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/users/${userId}/ban`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        // Update user in the list
        setRecentUsers(prev => prev.map(u => 
          u.id === userId ? { ...u, is_banned: true } : u
        ));
        alert('User banned successfully!');
      } else {
        const error = await response.json();
        alert(`Failed to ban user: ${error.message}`);
      }
    } catch (error) {
      console.error('Error banning user:', error);
      alert('Failed to ban user');
    }
  };

  const handleUnbanUser = async (userId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/users/${userId}/unban`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        // Update user in the list
        setRecentUsers(prev => prev.map(u => 
          u.id === userId ? { ...u, is_banned: false } : u
        ));
        alert('User unbanned successfully!');
      } else {
        const error = await response.json();
        alert(`Failed to unban user: ${error.message}`);
      }
    } catch (error) {
      console.error('Error unbanning user:', error);
      alert('Failed to unban user');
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

  if (!user || user.role !== 'admin') {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        isDark ? 'bg-dark-900' : 'bg-gray-50'
      }`}>
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
          <p className="mb-4">You don't have permission to access this page.</p>
          <Link to="/home" className="text-primary-500 hover:text-primary-600">
            Back to Home
          </Link>
        </div>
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
              <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            </Link>
            
            <div className="flex items-center space-x-4">
              <Link
                to="/admin/users"
                className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
              >
                Manage Users
              </Link>
              <Link
                to="/admin/facilities"
                className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
              >
                Manage Facilities
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8" ref={pageRef}>
        {/* Page Header */}
        <section className="mb-8">
          <h1 className="text-4xl font-bold mb-4 animate-on-scroll">Platform Overview</h1>
          <p className={`text-xl opacity-80 animate-on-scroll ${
            isDark ? 'text-white' : 'text-dark-700'
          }`}>
            Monitor and manage the QuickCourt platform
          </p>
        </section>

        {/* Stats Overview */}
        <section className="mb-8">
          <div className="grid md:grid-cols-4 gap-6">
            <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-70">Total Users</p>
                  <p className="text-2xl font-bold">{stats?.total_users || 0}</p>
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
                  <p className="text-2xl font-bold">{stats?.total_facilities || 0}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </div>
            
            <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-70">Total Bookings</p>
                  <p className="text-2xl font-bold">{stats?.total_bookings || 0}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
            </div>
            
            <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-70">Pending Approvals</p>
                  <p className="text-2xl font-bold text-orange-600">{pendingFacilities.length}</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-xl flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-6 animate-on-scroll">Quick Actions</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link
              to="/admin/users"
              className={`p-6 rounded-2xl glass hover:shadow-xl transition-all duration-300 animate-on-scroll`}
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">User Management</h3>
                  <p className="text-sm opacity-70">Manage user accounts and permissions</p>
                </div>
                <ArrowRight className="w-5 h-5 opacity-50" />
              </div>
            </Link>
            
            <Link
              to="/admin/facilities"
              className={`p-6 rounded-2xl glass hover:shadow-xl transition-all duration-300 animate-on-scroll`}
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Facility Management</h3>
                  <p className="text-sm opacity-70">Approve and manage sports facilities</p>
                </div>
                <ArrowRight className="w-5 h-5 opacity-50" />
              </div>
            </Link>
            
            <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Analytics</h3>
                  <p className="text-sm opacity-70">View platform statistics and reports</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pending Facility Approvals */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold animate-on-scroll">Pending Facility Approvals</h2>
            <Link
              to="/admin/facilities"
              className="text-primary-500 hover:text-primary-600 font-medium"
            >
              View All
            </Link>
          </div>
          
          {pendingFacilities.length === 0 ? (
            <div className={`p-8 rounded-2xl glass text-center animate-on-scroll`}>
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">All Caught Up!</h3>
              <p className="opacity-70">No pending facility approvals at the moment.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingFacilities.map((facility, index) => (
                <div
                  key={facility.id}
                  className={`p-6 rounded-2xl glass animate-on-scroll`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{facility.name}</h3>
                      <p className="opacity-70 mb-2">{facility.description}</p>
                      <div className="flex items-center space-x-4 text-sm opacity-70">
                        <span>📍 {facility.address}</span>
                        <span>👤 {facility.owner_name}</span>
                        <span>📧 {facility.owner_email}</span>
                        <span>📅 {new Date(facility.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleApproveFacility(facility.id)}
                        className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors flex items-center space-x-2"
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span>Approve</span>
                      </button>
                      <button
                        onClick={() => handleRejectFacility(facility.id)}
                        className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors flex items-center space-x-2"
                      >
                        <X className="w-4 h-4" />
                        <span>Reject</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recent Users */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold animate-on-scroll">Recent Users</h2>
            <Link
              to="/admin/users"
              className="text-primary-500 hover:text-primary-600 font-medium"
            >
              View All
            </Link>
          </div>
          
          <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-dark-600">
                    <th className="text-left py-3 font-medium">User</th>
                    <th className="text-left py-3 font-medium">Role</th>
                    <th className="text-left py-3 font-medium">Status</th>
                    <th className="text-left py-3 font-medium">Joined</th>
                    <th className="text-left py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((user, index) => (
                    <tr key={user.id} className="border-b border-gray-100 dark:border-dark-700">
                      <td className="py-3">
                        <div>
                          <div className="font-medium">{user.full_name}</div>
                          <div className="text-sm opacity-70">{user.email}</div>
                        </div>
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          user.role === 'admin' 
                            ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                            : user.role === 'facility_owner'
                            ? 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300'
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                        }`}>
                          {user.role === 'admin' ? 'Admin' : 
                           user.role === 'facility_owner' ? 'Owner' : 'User'}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          user.is_banned
                            ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                            : 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        }`}>
                          {user.is_banned ? 'Banned' : 'Active'}
                        </span>
                      </td>
                      <td className="py-3 text-sm opacity-70">
                        {new Date(user.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-3">
                        <div className="flex space-x-2">
                          {user.is_banned ? (
                            <button
                              onClick={() => handleUnbanUser(user.id)}
                              className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-xs transition-colors"
                            >
                              Unban
                            </button>
                          ) : (
                            <button
                              onClick={() => handleBanUser(user.id)}
                              className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-xs transition-colors"
                            >
                              Ban
                            </button>
                          )}
                          <Link
                            to={`/admin/users/${user.id}`}
                            className="px-3 py-1 bg-primary-500 hover:bg-primary-600 text-white rounded text-xs transition-colors"
                          >
                            View
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Platform Health */}
        <section>
          <h2 className="text-2xl font-bold mb-6 animate-on-scroll">Platform Health</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
              <div className="flex items-center space-x-3 mb-4">
                <Activity className="w-6 h-6 text-green-500" />
                <h3 className="font-semibold">System Status</h3>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm">All systems operational</span>
              </div>
            </div>
            
            <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
              <div className="flex items-center space-x-3 mb-4">
                <Clock className="w-6 h-6 text-blue-500" />
                <h3 className="font-semibold">Uptime</h3>
              </div>
              <div className="text-2xl font-bold text-blue-500">99.9%</div>
              <p className="text-sm opacity-70">Last 30 days</p>
            </div>
            
            <div className={`p-6 rounded-2xl glass animate-on-scroll`}>
              <div className="flex items-center space-x-3 mb-4">
                <TrendingUp className="w-6 h-6 text-purple-500" />
                <h3 className="font-semibold">Growth</h3>
              </div>
              <div className="text-2xl font-bold text-purple-500">+15%</div>
              <p className="text-sm opacity-70">This month</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
