# 🏀 QuickCourt - Complete Sports Facility Booking Application

A full-stack web application for booking sports facilities, managing courts, and handling user roles with a modern React frontend and Python Flask backend.

## ✨ Features

### 🎯 **User Roles & Access Control**
- **User**: Book courts, view facilities, manage bookings
- **Facility Owner**: Manage facilities, courts, view analytics
- **Admin**: Full platform control, user management, facility approval

### 🏟️ **Core Functionality**
- **Facility Management**: Add, edit, and manage sports facilities
- **Court Booking**: Real-time court availability and booking system
- **User Authentication**: Secure login with JWT tokens and OTP verification
- **Role-based Navigation**: Different interfaces for different user types
- **Responsive Design**: Mobile-first design with Tailwind CSS

### 🔐 **Authentication & Security**
- JWT-based authentication
- OTP verification system
- Google OAuth integration (ready for production)
- Role-based access control
- Secure password hashing

## 🚀 Quick Start

### **Prerequisites**
- Node.js 16+ and npm
- Python 3.8+
- Git

### **1. Clone and Setup**
```bash
git clone <repository-url>
cd QuickCourt
```

### **2. Frontend Setup**
```bash
# Install dependencies
npm install

# Start development server
npm start
```
Frontend will run on: http://localhost:3000

### **3. Backend Setup**
```bash
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Start the backend server
python app.py
```
Backend will run on: http://localhost:5000

## 👥 **User Accounts for Testing**

### **Admin Account**
- **Email**: `admin@quickcourt.com`
- **Password**: `admin123`
- **Access**: Full platform control

### **Facility Owner Account**
- **Email**: `owner@quickcourt.com`
- **Password**: `owner123`
- **Access**: Facility management

### **Regular User**
- Register any email/password
- **Access**: Court booking and personal features

## 🏗️ **Application Architecture**

### **Frontend (React)**
```
src/
├── components/          # Reusable UI components
├── contexts/           # React Context for state management
├── pages/              # Main application pages
│   ├── HomePage.js     # Role-based dashboard
│   ├── VenuesPage.js   # Facility listing
│   ├── BookingPage.js  # Court booking
│   ├── AdminDashboard.js # Admin controls
│   └── ...            # Other pages
└── App.js              # Main routing and app structure
```

### **Backend (Flask)**
```
backend/
├── app.py              # Main Flask application
├── models.py           # Database models
├── config.py           # Configuration settings
├── requirements.txt    # Python dependencies
└── test_complete_app.py # Comprehensive testing
```

### **Database (SQLite)**
- **Users**: Authentication and role management
- **Facilities**: Sports facility information
- **Courts**: Individual court details and pricing
- **Bookings**: User reservations and history
- **Reviews**: Facility ratings and feedback

## 🎨 **Role-Based User Experience**

### **👤 Regular User**
- **Dashboard**: Personal activity overview
- **Navigation**: Venues, My Bookings, Profile
- **Features**: Court booking, facility browsing, booking history

### **🏢 Facility Owner**
- **Dashboard**: Facility analytics and management
- **Navigation**: User features + Owner Dashboard
- **Features**: Facility management, court setup, booking analytics

### **👑 Admin**
- **Dashboard**: Platform overview and statistics
- **Navigation**: User features + Admin controls
- **Features**: User management, facility approval, system monitoring

## 🔧 **API Endpoints**

### **Authentication**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-otp` - OTP verification
- `GET /api/auth/google/url` - Google OAuth URL
- `GET /api/auth/google/callback` - Google OAuth callback

### **Facilities**
- `GET /api/facilities` - List all facilities
- `GET /api/facilities/<id>` - Get facility details
- `POST /api/facility-owner/facilities` - Create facility
- `POST /api/facility-owner/facilities/<id>/courts` - Add court

### **Bookings**
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user bookings
- `PUT /api/bookings/<id>/cancel` - Cancel booking

### **Admin**
- `GET /api/admin/dashboard` - Admin overview
- `GET /api/admin/users` - User management
- `GET /api/admin/facilities/pending` - Pending facilities
- `PUT /api/admin/facilities/<id>/approve` - Approve facility

## 🧪 **Testing the Application**

### **Run Comprehensive Tests**
```bash
cd backend
python test_complete_app.py
```

This will test:
- ✅ Health check
- ✅ User registration and login
- ✅ Facility owner registration and login
- ✅ Admin login
- ✅ Facility listing and details
- ✅ Role-based dashboard access
- ✅ Google OAuth endpoints

### **Manual Testing Flow**
1. **Start both servers** (frontend + backend)
2. **Register different user types** (User, Facility Owner)
3. **Login with each account** to see role-based interfaces
4. **Test facility browsing** and court booking
5. **Test admin features** with admin account

## 🎯 **Key Features by Role**

### **User Features**
- Browse sports facilities
- Book courts with real-time availability
- View booking history and manage reservations
- Rate and review facilities
- Profile management

### **Facility Owner Features**
- Create and manage sports facilities
- Add courts with pricing and availability
- View booking analytics and revenue
- Manage facility information and photos
- Handle court maintenance scheduling

### **Admin Features**
- Approve/reject facility registrations
- Monitor platform usage and statistics
- Manage user accounts and permissions
- System-wide analytics and reporting
- Platform configuration and settings

## 🚀 **Production Deployment**

### **Environment Variables**
Create a `.env` file with:
```env
SECRET_KEY=your-secure-secret-key
JWT_SECRET_KEY=your-jwt-secret-key
GOOGLE_CLIENT_ID=your-google-oauth-client-id
GOOGLE_CLIENT_SECRET=your-google-oauth-client-secret
SENDGRID_API_KEY=your-sendgrid-api-key
```

### **Database**
- Use PostgreSQL or MySQL for production
- Configure proper database URLs in `config.py`
- Set up database migrations

### **Security**
- Enable HTTPS
- Configure CORS properly
- Set up rate limiting
- Use environment variables for secrets

## 🐛 **Troubleshooting**

### **Common Issues**
1. **Backend not starting**: Check if port 5000 is free
2. **Database errors**: Run `python create_tables.py`
3. **Frontend not connecting**: Ensure backend is running on port 5000
4. **OTP verification fails**: Use code `123456` for testing

### **Logs and Debugging**
- Check backend terminal for Flask logs
- Check browser console for frontend errors
- Use `test_complete_app.py` for backend testing

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 **License**

This project is licensed under the MIT License.

## 🎉 **Success!**

Your QuickCourt application is now complete with:
- ✅ **Frontend**: Modern React app with role-based navigation
- ✅ **Backend**: Full Flask API with all endpoints
- ✅ **Database**: SQLite with sample data
- ✅ **Authentication**: JWT + OTP + Google OAuth ready
- ✅ **Testing**: Comprehensive test suite
- ✅ **Documentation**: Complete setup and usage guide

**Start exploring your sports facility booking platform!** 🏀✨
