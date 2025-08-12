# QuickCourt Backend API

A Flask-based REST API for the QuickCourt sports facility booking platform.

## Features

- **Authentication**: JWT-based authentication with role-based access control
- **User Management**: User registration, login, profile management
- **Facility Management**: CRUD operations for sports facilities and courts
- **Booking System**: Court booking, availability checking, and booking management
- **Admin Panel**: Facility approval, user management, and analytics
- **File Uploads**: Image upload support for facilities and user avatars

## Technology Stack

- **Framework**: Flask 3.0.0
- **Database**: SQLite (with Flask-SQLAlchemy)
- **Authentication**: JWT (Flask-JWT-Extended)
- **Password Hashing**: Bcrypt
- **CORS**: Flask-CORS for cross-origin requests
- **Email**: Flask-Mail for notifications
- **Validation**: Marshmallow for data serialization/deserialization

## Project Structure

```
packages/backend/
├── app/
│   ├── __init__.py          # Flask app factory
│   ├── models.py            # Database models
│   ├── auth/               # Authentication routes
│   ├── facilities/         # Facility management routes
│   ├── bookings/           # Booking system routes
│   ├── users/              # User management routes
│   └── admin/              # Admin panel routes
├── config.py               # Configuration settings
├── run.py                  # Application entry point
├── requirements.txt        # Python dependencies
└── env.example            # Environment variables template
```

## Setup Instructions

### 1. Prerequisites

- Python 3.11 or higher
- pip (Python package installer)

### 2. Installation

1. **Navigate to the backend directory:**
   ```bash
   cd packages/backend
   ```

2. **Create a virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment:**
   - **Windows:**
     ```bash
     venv\Scripts\activate
     ```
   - **macOS/Linux:**
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

### 3. Environment Configuration

1. **Copy the environment template:**
   ```bash
   copy env.example .env
   ```

2. **Edit `.env` file with your configuration:**
   ```env
   # Flask Configuration
   SECRET_KEY=your-secret-key-here
   FLASK_DEBUG=True

   # Database Configuration (SQLite)
   DATABASE_URL=sqlite:///quickcourt.db

   # JWT Configuration
   JWT_SECRET_KEY=your-jwt-secret-key-here

   # Mail Configuration (optional)
   MAIL_SERVER=smtp.gmail.com
   MAIL_PORT=587
   MAIL_USE_TLS=true
   MAIL_USERNAME=your-email@gmail.com
   MAIL_PASSWORD=your-app-password
   ```

### 4. Database Setup

The database will be automatically created when you first run the application. SQLite database file `quickcourt.db` will be created in the backend directory.

### 5. Running the Application

1. **Development mode:**
   ```bash
   python run.py
   ```

2. **Production mode (using Gunicorn):**
   ```bash
   gunicorn -w 4 -b 0.0.0.0:5000 run:app
   ```

The API will be available at `http://localhost:5000`

## API Endpoints

### Authentication (`/api/v1/auth`)
- `POST /register` - User registration
- `POST /login` - User authentication
- `POST /refresh` - Refresh access token
- `GET /profile` - Get user profile
- `PUT /profile` - Update user profile
- `POST /change-password` - Change password
- `POST /logout` - User logout

### Facilities (`/api/v1/facilities`)
- `GET /` - List all approved facilities
- `POST /` - Create new facility (owners only)
- `GET /<id>` - Get facility details
- `PUT /<id>` - Update facility (owner only)
- `DELETE /<id>` - Delete facility (owner only)
- `GET /featured` - Get featured facilities

### Bookings (`/api/v1/bookings`)
- `GET /` - Get user bookings
- `POST /` - Create new booking
- `GET /<id>` - Get booking details
- `PUT /<id>` - Update booking
- `DELETE /<id>` - Cancel booking
- `GET /availability/<court_id>` - Check court availability

### Users (`/api/v1/users`)
- `GET /me` - Get current user profile
- `PUT /me` - Update current user profile
- `GET /me/facilities` - Get user's owned facilities

### Admin (`/api/v1/admin`)
- `GET /dashboard` - Admin dashboard statistics
- `GET /facilities/pending` - Get pending facility approvals
- `POST /facilities/<id>/approve` - Approve facility
- `POST /facilities/<id>/reject` - Reject facility
- `GET /users` - List all users
- `POST /users/<id>/ban` - Ban user
- `POST /users/<id>/unban` - Unban user

## Database Models

### User
- Basic user information (name, email, password)
- Role-based access control (user, owner, admin)
- Profile management and avatar support

### Facility
- Sports facility information (name, description, address)
- Approval status management
- Owner relationship and contact details

### Court
- Individual court details within facilities
- Sport type specification
- Pricing and availability settings

### Booking
- Court reservation system
- Time slot management
- Payment status tracking

### Review
- User feedback system
- Rating and comment support
- Facility and user relationships

### Amenity
- Facility features and services
- Icon support for UI display
- Many-to-many relationship with facilities

## Development Guidelines

### Code Style
- Follow PEP 8 Python style guidelines
- Use meaningful variable and function names
- Add docstrings for complex functions

### Error Handling
- Use proper HTTP status codes
- Return consistent error response format
- Log errors appropriately

### Security
- Validate all input data
- Use parameterized queries (SQLAlchemy handles this)
- Implement proper authentication and authorization
- Sanitize file uploads

### Testing
- Write unit tests for models and routes
- Test API endpoints with different user roles
- Validate data integrity and constraints

## Deployment

### Production Considerations
- Use environment variables for sensitive data
- Set `FLASK_DEBUG=False` in production
- Use HTTPS in production
- Implement proper logging
- Set up monitoring and health checks

### Docker Support
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "run:app"]
```

## Troubleshooting

### Common Issues

1. **Database not created:**
   - Ensure you have write permissions in the backend directory
   - Check that SQLAlchemy is properly initialized

2. **Import errors:**
   - Verify virtual environment is activated
   - Check that all dependencies are installed

3. **CORS issues:**
   - Ensure Flask-CORS is properly configured
   - Check frontend URL in CORS configuration

4. **JWT token issues:**
   - Verify JWT_SECRET_KEY is set
   - Check token expiration settings

## Contributing

1. Follow the established code structure
2. Add tests for new features
3. Update documentation as needed
4. Use meaningful commit messages

## License

This project is part of the QuickCourt platform.
