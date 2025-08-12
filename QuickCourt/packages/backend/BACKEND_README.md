# QuickCourt Backend API

A comprehensive Flask-based REST API for the QuickCourt sports booking platform, designed specifically for the User role functionality.

## 🏗️ Architecture

The backend follows a clean, layered architecture:

```
app/
├── __init__.py          # Flask app factory and configuration
├── models.py            # SQLAlchemy database models
├── schemas/             # Marshmallow validation schemas
│   ├── auth.py         # Authentication schemas
│   ├── venues.py       # Venue-related schemas
│   └── bookings.py     # Booking schemas
├── services/            # Business logic layer
│   ├── auth_service.py # Authentication services
│   ├── venue_service.py # Venue management services
│   ├── booking_service.py # Booking services
│   └── home_service.py # Home page services
├── controllers/         # Request handling layer
│   ├── auth_controller.py # Authentication controller
│   ├── venue_controller.py # Venue controller
│   ├── booking_controller.py # Booking controller
│   └── profile_controller.py # Profile controller
├── routes/              # Route definitions
│   ├── auth/           # Authentication routes
│   ├── home/           # Home page routes
│   ├── venues/         # Venue routes
│   ├── bookings/       # Booking routes
│   └── profile/        # Profile routes
└── utils.py            # Utility functions and decorators
```

## 🚀 Features

### Authentication & User Management
- **User Registration** with email verification via OTP
- **JWT-based Authentication** with access and refresh tokens
- **Password Hashing** using bcrypt
- **Role-based Access Control** (User, Owner, Admin)
- **Email Verification** with OTP system

### Venue Management
- **Venue Search** with advanced filtering (sport type, price, location, rating)
- **Venue Details** with comprehensive information
- **Popular Venues** based on bookings and ratings
- **Popular Sports** analytics
- **Amenities** management

### Booking System
- **Court Booking** with availability checking
- **Payment Simulation** (mock payment gateway)
- **Booking Management** (view, cancel, update)
- **Time Slot Validation** to prevent conflicts
- **Price Calculation** based on duration and court rates

### Profile Management
- **User Profiles** with avatar support
- **Profile Updates** (name, avatar)
- **Booking History** for users
- **Personal Information** management

## 🛠️ Tech Stack

- **Python 3.11+**
- **Flask 3.0.0** - Web framework
- **Flask-SQLAlchemy 3.1.1** - ORM
- **Flask-Migrate 4.0.5** - Database migrations
- **Flask-JWT-Extended 4.6.0** - JWT authentication
- **Flask-Bcrypt 1.0.1** - Password hashing
- **Flask-Mail 0.9.1** - Email functionality
- **Marshmallow 3.20.1** - Data validation
- **SQLite** - Database (development/production)

## 📋 API Endpoints

### Authentication
```
POST /api/v1/auth/register     # User registration
# OTP verification removed - accounts are activated immediately upon registration
POST /api/v1/auth/login        # User login
POST /api/v1/auth/refresh      # Refresh access token
POST /api/v1/auth/logout       # User logout
```

### Home Page
```
GET /api/v1/home/data          # Get home page data
GET /api/v1/home/popular-venues # Get popular venues
GET /api/v1/home/popular-sports # Get popular sports
```

### Venues
```
GET /api/v1/venues/            # Search and filter venues
GET /api/v1/venues/{id}        # Get venue details
```

### Bookings
```
POST /api/v1/bookings/         # Create a new booking
GET /api/v1/bookings/my        # Get user's bookings
GET /api/v1/bookings/{id}      # Get booking details
PATCH /api/v1/bookings/{id}/cancel # Cancel booking
```

### Profile
```
GET /api/v1/profile/           # Get user profile
PATCH /api/v1/profile/         # Update user profile
GET /api/v1/profile/bookings   # Get user's bookings
```

## 🗄️ Database Schema

### Core Tables
- **users** - User accounts and profiles
- **otp_verifications** - OTP verification system
- **facilities** - Sports venues
- **courts** - Individual sports courts
- **bookings** - Court reservations
- **reviews** - User reviews for venues
- **amenities** - Facility amenities
- **facility_amenities** - Many-to-many relationship

### Key Relationships
- Users can have multiple bookings
- Facilities have multiple courts
- Courts can have multiple bookings
- Users can review multiple facilities
- Facilities can have multiple amenities

## 🔐 Security Features

- **JWT Authentication** for protected routes
- **Password Hashing** with bcrypt
- **Email Verification** via OTP
- **Role-based Access Control**
- **Input Validation** with Marshmallow schemas
- **SQL Injection Protection** via SQLAlchemy ORM

## 🚀 Getting Started

### Prerequisites
- Python 3.11+
- pip package manager

### Installation

1. **Clone the repository**
   ```bash
   cd packages/backend
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

4. **Initialize the database**
   ```bash
   python seed_data.py
   ```

5. **Run the application**
   ```bash
   python run.py
   ```

### Environment Variables

Create a `.env` file with the following variables:

```env
SECRET_KEY=your-secret-key-here
JWT_SECRET_KEY=your-jwt-secret-key-here
FLASK_DEBUG=True
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USE_TLS=true
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
```

## 🧪 Testing

### Run Tests
```bash
python test_db.py
```

### Test API Endpoints
```bash
python -m pytest tests/
```

## 📊 Sample Data

The seed script creates:

- **4 Users**: 2 regular users, 1 facility owner, 1 admin
- **3 Facilities**: Elite Sports Center, Community Sports Hub, Pro Basketball Arena
- **10 Courts**: Basketball, Tennis, Badminton, Volleyball, Soccer
- **8 Amenities**: Parking, Shower, Locker Room, Equipment Rental, Cafe, WiFi, First Aid, Lighting
- **20 Reviews**: Sample reviews for facilities

### Demo Accounts
- **Regular User**: `john@example.com` / `password123`
- **Regular User**: `jane@example.com` / `password123`
- **Facility Owner**: `mike@example.com` / `password123`
- **Admin**: `admin@quickcourt.com` / `admin123`

## 🔄 API Response Format

All API responses follow a consistent format:

### Success Response
```json
{
  "status": "success",
  "message": "Operation completed successfully",
  "data": { ... }
}
```

### Error Response
```json
{
  "status": "error",
  "message": "Error description",
  "details": "Additional error details"
}
```

## 📝 Usage Examples

### User Registration
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "user"
  }'
```

### User Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Search Venues
```bash
curl -X GET "http://localhost:5000/api/v1/venues/?sport_type=Basketball&price_max=30"
```

### Create Booking
```bash
curl -X POST http://localhost:5000/api/v1/bookings/ \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "venue_id": 1,
    "court_id": 1,
    "date": "2024-01-15",
    "start_time": "14:00:00",
    "duration": 2,
    "notes": "Weekend game"
  }'
```

## 🚧 Development Notes

### Adding New Features
1. **Models**: Add to `app/models.py`
2. **Schemas**: Create in `app/schemas/`
3. **Services**: Add business logic in `app/services/`
4. **Controllers**: Handle requests in `app/controllers/`
5. **Routes**: Define endpoints in appropriate route files

### Database Migrations
```bash
flask db init
flask db migrate -m "Description of changes"
flask db upgrade
```

## 🤝 Contributing

1. Follow the existing code structure
2. Add proper error handling
3. Include input validation
4. Write tests for new features
5. Update documentation

## 📄 License

This project is part of the QuickCourt sports booking platform.

## 🆘 Support

For issues and questions:
1. Check the API documentation
2. Review the error logs
3. Test with the provided sample data
4. Contact the development team

---

**QuickCourt Backend** - Powering the future of sports facility booking! 🏀⚽🎾
