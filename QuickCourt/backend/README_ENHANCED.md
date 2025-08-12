# 🚀 Enhanced QuickCourt Backend

A powerful Flask-based REST API for the QuickCourt sports facility booking platform with advanced features including Google OAuth, SendGrid email, enhanced admin controls, and separate databases.

## ✨ **New Features**

### 🔐 **Authentication & Security**
- **Google OAuth Integration** - Login with Google accounts
- **JWT Token Authentication** - Secure API access
- **Role-based Access Control** - User, Facility Owner, Admin roles
- **Password Hashing** - Secure password storage

### 📧 **Email Services**
- **SendGrid Integration** - Professional email delivery
- **Welcome Emails** - Automatic user onboarding
- **Notification Emails** - Account status updates
- **Facility Approval Emails** - Owner notifications

### 🗄️ **Enhanced Database System**
- **Separate Databases** for different user types
- **Advanced Models** with comprehensive relationships
- **Admin Logging** - Track all administrative actions
- **System Settings** - Configurable application parameters

### 👑 **Advanced Admin Controls**
- **Comprehensive Dashboard** - Real-time statistics and monitoring
- **User Management** - Ban/unban, detailed user profiles
- **Facility Approval System** - Review and approve new facilities
- **System Monitoring** - Health checks and performance metrics
- **Action Logging** - Complete audit trail of admin actions

## 🛠️ **Setup Instructions**

### **1. Prerequisites**
- Python 3.7+
- pip package manager
- Google Cloud Console account (for OAuth)
- SendGrid account (for email)

### **2. Quick Setup**
```bash
# Clone and navigate to backend
cd backend

# Run the enhanced setup script
python setup_enhanced.py

# Follow the interactive prompts to configure:
# - Google OAuth credentials
# - SendGrid API key
# - Security keys
```

### **3. Manual Setup**

#### **Install Dependencies**
```bash
pip install -r requirements.txt
```

#### **Create .env File**
Copy `env_example.txt` to `.env` and fill in your credentials:

```env
# Flask Configuration
SECRET_KEY=your-super-secret-key-here
FLASK_ENV=development
DEBUG=True

# Google OAuth Configuration
GOOGLE_CLIENT_ID=your-google-client-id-here
GOOGLE_CLIENT_SECRET=your-google-client-secret-here
GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback

# SendGrid Configuration
SENDGRID_API_KEY=your-sendgrid-api-key-here
SENDGRID_FROM_EMAIL=noreply@quickcourt.com
SENDGRID_FROM_NAME=QuickCourt

# JWT Configuration
JWT_SECRET_KEY=your-jwt-secret-key-here
JWT_ACCESS_TOKEN_EXPIRES=24
```

### **4. Google OAuth Setup**

1. **Go to [Google Cloud Console](https://console.developers.google.com/)**
2. **Create a new project or select existing**
3. **Enable Google+ API**
4. **Create OAuth 2.0 credentials**
5. **Add redirect URI**: `http://localhost:5000/api/auth/google/callback`
6. **Copy Client ID and Client Secret to .env file**

### **5. SendGrid Setup**

1. **Go to [SendGrid](https://sendgrid.com/)**
2. **Create account and verify sender email**
3. **Generate API key in Settings > API Keys**
4. **Copy API key to .env file**

## 🚀 **Running the Application**

### **Start Enhanced Backend**
```bash
# Run the enhanced application
python app_enhanced.py

# Or use the startup script
start_backend.bat  # Windows
./start_backend.sh  # Unix/Linux/Mac
```

### **Access Points**
- **Backend API**: `http://localhost:5000`
- **Admin Panel**: `admin@quickcourt.com` / `admin123`
- **API Documentation**: Available at `/api` endpoints

## 🔌 **API Endpoints**

### **Authentication**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/google/url` - Get Google OAuth URL
- `GET /api/auth/google/callback` - Google OAuth callback

### **User Management**
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

### **Enhanced Admin Routes**
- `GET /api/admin/dashboard` - Comprehensive admin dashboard
- `GET /api/admin/users` - User management with pagination
- `GET /api/admin/users/<id>` - Detailed user information
- `PUT /api/admin/users/<id>/ban` - Ban user
- `PUT /api/admin/users/<id>/unban` - Unban user
- `GET /api/admin/facilities/pending` - Pending facility approvals
- `PUT /api/admin/facilities/<id>/approve` - Approve facility
- `PUT /api/admin/facilities/<id>/reject` - Reject facility
- `GET /api/admin/system/settings` - Get system settings
- `PUT /api/admin/system/settings` - Update system settings
- `GET /api/admin/logs` - Admin action logs

### **Facilities & Bookings**
- `GET /api/facilities` - Enhanced facility listing with filters
- `GET /api/facilities/<id>` - Facility details
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - User bookings
- `PUT /api/bookings/<id>/cancel` - Cancel booking

## 🗄️ **Database Structure**

### **Main Database (quickcourt.db)**
- **Users** - All user accounts with roles
- **Facilities** - Sports facilities and details
- **Courts** - Individual courts within facilities
- **Bookings** - User reservations
- **Reviews** - User ratings and comments
- **Notifications** - User notifications
- **AdminLogs** - Administrative action tracking
- **SystemSettings** - Configurable system parameters

### **Enhanced Features**
- **Google OAuth Integration** - `google_id`, `google_email` fields
- **Advanced User Tracking** - `last_login`, `login_count`, `is_banned`
- **Comprehensive Facility Data** - Location, business hours, amenities
- **Enhanced Booking System** - Payment status, equipment rental, special requests
- **Admin Audit Trail** - Complete logging of all administrative actions

## 🔒 **Security Features**

### **Authentication & Authorization**
- **JWT Tokens** - Secure, time-limited access tokens
- **Role-based Access** - Different permissions for different user types
- **Password Security** - Bcrypt hashing for password storage
- **Session Management** - Secure session handling

### **Data Protection**
- **Input Validation** - Server-side data validation
- **SQL Injection Protection** - SQLAlchemy ORM protection
- **CORS Configuration** - Controlled cross-origin access
- **Rate Limiting** - Protection against abuse

## 📊 **Admin Dashboard Features**

### **Real-time Statistics**
- **User Analytics** - Total users, owners, admins, banned users
- **Facility Metrics** - Pending, approved, rejected facilities
- **Booking Statistics** - Confirmed, completed, cancelled bookings
- **Revenue Tracking** - Total and monthly revenue
- **System Health** - Database status, API performance

### **User Management**
- **Comprehensive User Profiles** - Detailed user information
- **Activity Tracking** - Login history, booking patterns
- **Role Management** - User role assignment and updates
- **Account Status** - Ban/unban, verification status

### **Facility Management**
- **Approval System** - Review and approve new facilities
- **Quality Control** - Reject facilities with reasons
- **Owner Communication** - Automatic email notifications
- **Status Tracking** - Monitor facility approval process

## 🧪 **Testing**

### **Test the Enhanced API**
```bash
# Run the test script
python test_api.py

# Test specific endpoints
curl -X GET http://localhost:5000/api/admin/dashboard \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

### **Test Google OAuth**
1. **Start the application**
2. **Navigate to Google OAuth URL**
3. **Complete authentication flow**
4. **Verify user creation/login**

### **Test SendGrid Email**
1. **Register a new user**
2. **Check for welcome email**
3. **Test admin notifications**

## 🚀 **Deployment**

### **Production Considerations**
- **Environment Variables** - Use production secrets
- **Database** - Consider PostgreSQL for production
- **Email Service** - Verify SendGrid sender domain
- **SSL/TLS** - Enable HTTPS for production
- **Monitoring** - Implement logging and monitoring

### **Environment Setup**
```bash
# Set production environment
export FLASK_ENV=production
export DEBUG=False

# Use production database
export DATABASE_URL=postgresql://user:pass@host:port/db

# Enable all security features
export SECRET_KEY=your-production-secret
export GOOGLE_CLIENT_ID=your-production-google-id
export SENDGRID_API_KEY=your-production-sendgrid-key
```

## 🔧 **Troubleshooting**

### **Common Issues**

#### **Google OAuth Not Working**
- Verify redirect URI in Google Console
- Check client ID and secret in .env
- Ensure Google+ API is enabled

#### **SendGrid Email Issues**
- Verify sender email is verified
- Check API key permissions
- Review SendGrid account status

#### **Database Connection Issues**
- Check database file permissions
- Verify SQLite installation
- Review database path configuration

### **Logs and Debugging**
- **Application Logs** - Check console output
- **Admin Action Logs** - Review `/api/admin/logs`
- **Error Handling** - Comprehensive error messages
- **Debug Mode** - Enable for development

## 📚 **Additional Resources**

### **Documentation**
- **API Reference** - Complete endpoint documentation
- **Database Schema** - Detailed model relationships
- **Configuration Guide** - Environment setup details

### **Support**
- **GitHub Issues** - Report bugs and request features
- **Documentation** - Comprehensive setup guides
- **Community** - Developer community and discussions

## 🎉 **What's New in Enhanced Version**

### **Major Improvements**
1. **Google OAuth Integration** - Modern authentication
2. **SendGrid Email** - Professional email delivery
3. **Enhanced Admin Controls** - Comprehensive management
4. **Advanced Database Models** - Better data relationships
5. **Admin Audit Trail** - Complete action logging
6. **System Configuration** - Configurable parameters
7. **Enhanced Security** - Better authentication and authorization
8. **Professional Email Templates** - Branded communications

### **Performance Enhancements**
- **Database Optimization** - Better query performance
- **Caching Support** - Improved response times
- **Pagination** - Efficient data loading
- **Error Handling** - Better user experience

---

**🚀 Enhanced QuickCourt - Professional Sports Facility Booking Platform**

Built with modern technologies and best practices for production-ready deployment.
