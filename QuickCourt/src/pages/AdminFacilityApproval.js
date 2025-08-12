import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Building2, 
  User, 
  Mail, 
  MapPin, 
  Calendar, 
  CheckCircle, 
  X, 
  Eye, 
  AlertTriangle,
  Filter,
  Search,
  Clock
} from 'lucide-react';
import anime from 'animejs';

const AdminFacilityApproval = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // Mock data - replace with API call
  useEffect(() => {
    setTimeout(() => {
      setFacilities([
        {
          id: 1,
          name: 'New Sports Center',
          owner: 'John Smith',
          email: 'john@newsports.com',
          phone: '+1 (555) 123-4567',
          address: '789 New Street, Downtown',
          city: 'Metro City',
          state: 'CA',
          zipCode: '90210',
          sports: ['Badminton', 'Tennis', 'Squash'],
          description: 'A modern sports facility offering multiple court sports with professional equipment and amenities.',
          amenities: ['Air Conditioning', 'Professional Lighting', 'Locker Rooms', 'Parking'],
          operatingHours: '6:00 AM - 11:00 PM',
          submittedDate: '2024-01-18T10:30:00Z',
          status: 'pending',
          documents: ['business_license.pdf', 'insurance_certificate.pdf', 'floor_plan.pdf'],
          photos: [
            'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop'
          ]
        },
        {
          id: 2,
          name: 'Elite Fitness Club',
          owner: 'Sarah Johnson',
          email: 'sarah@elitefitness.com',
          phone: '+1 (555) 987-6543',
          address: '456 Fitness Avenue, Uptown',
          city: 'Metro City',
          state: 'CA',
          zipCode: '90211',
          sports: ['Squash', 'Table Tennis', 'Badminton'],
          description: 'Premium fitness and sports facility with state-of-the-art equipment and professional coaching.',
          amenities: ['Fitness Center', 'Sauna', 'Café', 'Child Care'],
          operatingHours: '5:00 AM - 12:00 AM',
          submittedDate: '2024-01-17T14:20:00Z',
          status: 'pending',
          documents: ['business_license.pdf', 'insurance_certificate.pdf'],
          photos: [
            'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop'
          ]
        },
        {
          id: 3,
          name: 'Community Sports Hub',
          owner: 'Mike Wilson',
          email: 'mike@communitysports.com',
          phone: '+1 (555) 456-7890',
          address: '123 Community Drive, Midtown',
          city: 'Metro City',
          state: 'CA',
          zipCode: '90212',
          sports: ['Tennis', 'Basketball', 'Volleyball'],
          description: 'Community-focused sports facility promoting health and wellness for all ages.',
          amenities: ['Community Room', 'Equipment Rental', 'First Aid Station'],
          operatingHours: '7:00 AM - 10:00 PM',
          submittedDate: '2024-01-16T09:15:00Z',
          status: 'approved',
          documents: ['business_license.pdf', 'insurance_certificate.pdf', 'community_permit.pdf'],
          photos: [
            'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop'
          ]
        },
        {
          id: 4,
          name: 'Urban Sports Complex',
          owner: 'Lisa Brown',
          email: 'lisa@urbansports.com',
          phone: '+1 (555) 321-0987',
          address: '321 Urban Street, Downtown',
          city: 'Metro City',
          state: 'CA',
          zipCode: '90213',
          sports: ['Badminton', 'Table Tennis'],
          description: 'Compact urban sports facility perfect for city dwellers looking for quick sports sessions.',
          amenities: ['24/7 Access', 'Smart Lockers', 'Coffee Bar'],
          operatingHours: '24/7',
          submittedDate: '2024-01-15T16:45:00Z',
          status: 'rejected',
          documents: ['business_license.pdf'],
          photos: [
            'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop'
          ]
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    if (!loading) {
      anime({
        targets: '.facility-card',
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 600,
        easing: 'easeOutCubic',
        delay: anime.stagger(100)
      });
    }
  }, [loading]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300';
      case 'rejected':
        return 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'rejected':
        return <X className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'approved':
        return 'Approved';
      case 'pending':
        return 'Pending Review';
      case 'rejected':
        return 'Rejected';
      default:
        return 'Unknown';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredFacilities = facilities.filter(facility => {
    const matchesSearch = 
      facility.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      facility.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      facility.city.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || facility.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (facilityId) => {
    if (window.confirm('Are you sure you want to approve this facility?')) {
      setFacilities(prev => prev.map(f => 
        f.id === facilityId ? { ...f, status: 'approved' } : f
      ));
    }
  };

  const handleReject = (facilityId) => {
    const reason = prompt('Please provide a reason for rejection:');
    if (reason) {
      setFacilities(prev => prev.map(f => 
        f.id === facilityId ? { ...f, status: 'rejected', rejectionReason: reason } : f
      ));
    }
  };

  const handleViewDetails = (facility) => {
    // Navigate to detailed view or show modal
    console.log('View facility details:', facility);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-dark-900 dark:to-dark-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Loading facilities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-dark-900 dark:to-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="facility-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Facility Approval</h1>
              <p className="text-gray-600 dark:text-gray-300">
                Review and approve pending facility registrations
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary-500">
                {facilities.filter(f => f.status === 'pending').length}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Pending Review</div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-500">
                {facilities.filter(f => f.status === 'pending').length}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Pending</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">
                {facilities.filter(f => f.status === 'approved').length}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Approved</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-500">
                {facilities.filter(f => f.status === 'rejected').length}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Rejected</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-500">
                {facilities.length}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Total</div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="facility-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search facilities, owners, or cities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-dark-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-dark-700 dark:text-white"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-3 border border-gray-200 dark:border-dark-700 rounded-lg hover:border-primary-300 transition-colors"
            >
              <Filter className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              <span className="text-gray-700 dark:text-gray-300">Filters</span>
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-dark-700">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Status
                  </label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full p-3 border border-gray-200 dark:border-dark-700 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-dark-700 dark:text-white"
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Facilities List */}
        <div className="space-y-6">
          {filteredFacilities.length === 0 ? (
            <div className="facility-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-12 text-center">
              <div className="w-24 h-24 bg-gray-100 dark:bg-dark-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building2 className="w-12 h-12 text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No facilities found</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Try adjusting your search or filters'
                  : 'No facilities are currently pending approval'
                }
              </p>
            </div>
          ) : (
            filteredFacilities.map((facility) => (
              <div key={facility.id} className="facility-card bg-white dark:bg-dark-800 rounded-2xl shadow-lg p-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Facility Info */}
                  <div className="lg:col-span-2">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                          {facility.name}
                        </h3>
                        <div className="flex items-center space-x-3 mb-3">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(facility.status)}`}>
                            {getStatusIcon(facility.status)}
                            <span className="ml-1">{getStatusLabel(facility.status)}</span>
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            Submitted {formatDate(facility.submittedDate)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Owner Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                          <User className="w-4 h-4" />
                          <span><strong>Owner:</strong> {facility.owner}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                          <Mail className="w-4 h-4" />
                          <span><strong>Email:</strong> {facility.email}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                          <MapPin className="w-4 h-4" />
                          <span><strong>Location:</strong> {facility.city}, {facility.state}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-sm text-gray-600 dark:text-gray-300">
                          <strong>Sports:</strong>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {facility.sports.map((sport, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-xs"
                              >
                                {sport}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                      {facility.description}
                    </p>

                    {/* Amenities */}
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                        <strong>Amenities:</strong>
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {facility.amenities.map((amenity, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-300 rounded text-xs"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Documents */}
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                        <strong>Documents:</strong>
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {facility.documents.map((doc, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded text-xs cursor-pointer hover:bg-blue-200 dark:hover:bg-blue-800"
                          >
                            📄 {doc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Photos and Actions */}
                  <div className="space-y-4">
                    {/* Photos */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Facility Photos</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {facility.photos.map((photo, index) => (
                          <div key={index} className="aspect-video rounded-lg overflow-hidden">
                            <img
                              src={photo}
                              alt={`${facility.name} - Photo ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-3">
                      <button
                        onClick={() => handleViewDetails(facility)}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View Details</span>
                      </button>

                      {facility.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleApprove(facility.id)}
                            className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                          >
                            <CheckCircle className="w-4 h-4" />
                            <span>Approve</span>
                          </button>
                          <button
                            onClick={() => handleReject(facility.id)}
                            className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                          >
                            <X className="w-4 h-4" />
                            <span>Reject</span>
                          </button>
                        </>
                      )}

                      {facility.status === 'rejected' && facility.rejectionReason && (
                        <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                          <p className="text-sm text-red-700 dark:text-red-300">
                            <strong>Rejection Reason:</strong> {facility.rejectionReason}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminFacilityApproval;
