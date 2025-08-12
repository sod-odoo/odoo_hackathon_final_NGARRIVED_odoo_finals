# Facility Booking System

## Overview
A comprehensive web-based facility booking and management system developed by **UNINOVA**. This application allows users to book various facilities, manage bookings, and provides different interfaces for regular users, facility owners, and administrators.

## 🚀 Features

### User Features
- **User Registration & Authentication**: Secure login/signup with Google OAuth support
- **Facility Browsing**: Browse available facilities with detailed information
- **Booking Management**: Book facilities, view booking history, and manage reservations
- **Profile Management**: Update personal information and preferences
- **Theme Support**: Dark and light theme modes with persistent preferences

### Facility Owner Features
- **Facility Management**: Add, edit, and manage facility details
- **Booking Approval**: Review and approve/reject booking requests
- **Time Slot Management**: Configure available time slots for bookings
- **Dashboard**: Comprehensive overview of facility performance and bookings

### Admin Features
- **User Management**: Manage all user accounts and permissions
- **Facility Approval**: Review and approve new facility submissions
- **System Monitoring**: Access to comprehensive system reports and analytics
- **Content Moderation**: Ensure quality and compliance across the platform

## 🏗️ Architecture

### Frontend
- **React.js**: Modern, component-based UI framework
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Context API**: State management for authentication and theme preferences
- **Responsive Design**: Mobile-first approach with cross-platform compatibility

### Backend
- **Python Flask**: Lightweight and flexible web framework
- **SQLite Database**: Reliable data storage with SQLAlchemy ORM
- **RESTful API**: Clean and scalable API architecture
- **Authentication**: Secure user authentication with session management

### Database Schema
- **Users**: User accounts, profiles, and authentication data
- **Facilities**: Facility information, images, and availability
- **Bookings**: Reservation details, status, and time slots
- **Reviews**: User feedback and ratings for facilities

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- Python (v3.8 or higher)
- pip (Python package manager)

### Frontend Setup
```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

### Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Initialize database
python init_enhanced_db.py

# Start backend server
python run.py
```

### Environment Configuration
1. Copy `backend/env_example.txt` to `backend/.env`
2. Configure database settings and API keys
3. Set up Google OAuth credentials (if using Google authentication)

## 📱 User Interface

### Theme System
- **Dark Mode**: Modern, eye-friendly interface for low-light environments
- **Light Mode**: Clean, professional appearance for daytime use
- **Persistent Preferences**: Theme selection remembered across sessions

### Responsive Design
- **Mobile-First**: Optimized for mobile devices and tablets
- **Cross-Platform**: Consistent experience across all devices
- **Accessibility**: Built with accessibility best practices

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Comprehensive input sanitization and validation
- **SQL Injection Protection**: Parameterized queries and ORM usage
- **XSS Prevention**: Content Security Policy and input encoding
- **Session Management**: Secure session handling and timeout

## 📊 Database Features

### Enhanced Database System
- **User Management**: Comprehensive user profiles and authentication
- **Facility Categories**: Organized facility classification system
- **Advanced Booking System**: Flexible time slot management
- **Review System**: User feedback and rating mechanisms
- **Admin Controls**: Administrative oversight and moderation tools

### Data Integrity
- **Foreign Key Constraints**: Maintains referential integrity
- **Transaction Support**: Ensures data consistency
- **Backup & Recovery**: Database backup and restoration capabilities

## 🚀 Getting Started

### For Users
1. **Register/Login**: Create an account or sign in
2. **Browse Facilities**: Explore available facilities and amenities
3. **Make Bookings**: Reserve facilities for your preferred time slots
4. **Manage Bookings**: View, modify, or cancel your reservations

### For Facility Owners
1. **Submit Facility**: Add your facility to the platform
2. **Configure Settings**: Set availability, pricing, and policies
3. **Manage Bookings**: Review and approve booking requests
4. **Monitor Performance**: Track facility usage and revenue

### For Administrators
1. **User Oversight**: Monitor user accounts and activities
2. **Facility Moderation**: Review and approve facility submissions
3. **System Analytics**: Access comprehensive system reports
4. **Content Management**: Ensure platform quality and compliance

## 🔧 Configuration

### Frontend Configuration
- Theme preferences stored in localStorage
- Responsive breakpoints configured in Tailwind CSS
- API endpoints configurable in environment variables

### Backend Configuration
- Database connection settings in `config.py`
- Environment variables for sensitive configuration
- Logging and debugging options

## 📈 Performance & Scalability

- **Optimized Queries**: Efficient database queries with proper indexing
- **Caching Strategy**: Implemented caching for frequently accessed data
- **Lazy Loading**: Progressive loading of content and images
- **CDN Ready**: Optimized for content delivery networks

## 🧪 Testing

### Frontend Testing
```bash
# Run test suite
npm test

# Run tests with coverage
npm run test:coverage
```

### Backend Testing
```bash
# Run API tests
python test_api.py

# Run complete application tests
python test_complete_app.py
```

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Facility Endpoints
- `GET /api/facilities` - List all facilities
- `POST /api/facilities` - Create new facility
- `GET /api/facilities/<id>` - Get facility details
- `PUT /api/facilities/<id>` - Update facility

### Booking Endpoints
- `POST /api/bookings` - Create new booking
- `GET /api/bookings` - List user bookings
- `PUT /api/bookings/<id>` - Update booking
- `DELETE /api/bookings/<id>` - Cancel booking

## 🤝 Contributing

### Development Guidelines
1. Follow the existing code style and conventions
2. Write comprehensive tests for new features
3. Update documentation for any API changes
4. Ensure all tests pass before submitting changes

### Code Standards
- **Frontend**: ESLint and Prettier configuration
- **Backend**: PEP 8 Python style guide
- **Database**: Consistent naming conventions
- **API**: RESTful design principles

## 📄 License

This project is developed by **UNINOVA** and is proprietary software. All rights reserved.

## 🆘 Support

### Documentation
- **User Guide**: Comprehensive user documentation
- **API Reference**: Detailed API endpoint documentation
- **Troubleshooting**: Common issues and solutions

### Contact Information
- **Development Team**: UNINOVA
- **Technical Support**: Available through the platform
- **Bug Reports**: Submit through the application's feedback system

## 🔄 Version History

### Current Version
- **v2.0**: Enhanced database system with advanced features
- **v1.0**: Basic facility booking functionality

### Upcoming Features
- **Real-time Notifications**: Push notifications for booking updates
- **Payment Integration**: Secure payment processing
- **Advanced Analytics**: Detailed reporting and insights
- **Mobile App**: Native mobile applications

## 🎯 Project Goals

The Facility Booking System aims to:
- **Simplify Facility Management**: Streamline the process of managing and booking facilities
- **Enhance User Experience**: Provide intuitive and responsive interfaces
- **Improve Efficiency**: Reduce administrative overhead and improve resource utilization
- **Ensure Security**: Maintain high standards of data protection and user privacy
- **Support Growth**: Scalable architecture to accommodate increasing user base

## DEMO VIDEO LINK 

VIDEO - https://youtu.be/UEufNZjctn4?si=PbvZgiXKPdqJrFH1

---

**Developed with ❤️ by UNINOVA**

*Last updated: August 2025*
