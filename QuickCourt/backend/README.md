# QuickCourt Backend

A Flask-based REST API for the QuickCourt sports facility booking platform.

## Features

- **User Authentication**: JWT-based authentication with role-based access control
- **User Management**: User registration, login, and profile management
- **Facility Management**: CRUD operations for sports facilities and courts
- **Booking System**: Court booking with availability checking
- **Review System**: User reviews and ratings for facilities
- **Admin Panel**: User management, facility approval, and system monitoring
- **Role-based Access**: User, Facility Owner, and Admin roles

## Setup

1. **Install Python Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the Application**:
   ```bash
   python app.py
   ```

The server will start on `http://localhost:5000`

## Database

The application uses SQLite as the database. The database file (`quickcourt.db`) will be automatically created when you first run the application.

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### User Routes
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

### Facilities
- `GET /api/facilities` - List all approved facilities
- `GET /api/facilities/<id>` - Get facility details

### Bookings
- `POST /api/bookings` - Create a new booking
- `GET /api/bookings` - Get user's bookings
- `PUT /api/bookings/<id>/cancel` - Cancel a booking

### Facility Owner Routes
- `POST /api/facility-owner/facilities` - Create a new facility
- `POST /api/facility-owner/facilities/<id>/courts` - Add a court to facility
- `GET /api/facility-owner/dashboard` - Get owner dashboard

### Admin Routes
- `GET /api/admin/dashboard` - Get admin dashboard
- `GET /api/admin/facilities/pending` - Get pending facilities
- `PUT /api/admin/facilities/<id>/approve` - Approve a facility
- `PUT /api/admin/facilities/<id>/reject` - Reject a facility
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/<id>/ban` - Ban a user
- `PUT /api/admin/users/<id>/unban` - Unban a user

### Reviews
- `POST /api/facilities/<id>/reviews` - Add a review

## Default Admin Account

When you first run the application, a default admin account is created:
- **Email**: admin@quickcourt.com
- **Password**: admin123

## JWT Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## CORS

CORS is enabled to allow frontend integration. The API accepts requests from any origin during development.
