# QuickCourt Backend API

A comprehensive FastAPI backend for the QuickCourt sports facility booking platform.

## 🚀 Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **User Management**: User registration, OTP verification, profile management
- **Facility Management**: Facility creation, approval workflow, court management
- **Booking System**: Court booking, availability checking, booking management
- **Admin Dashboard**: Comprehensive admin panel with analytics and user management
- **Review System**: User reviews and ratings for facilities
- **Search & Filtering**: Advanced search and filtering capabilities

## 🛠️ Tech Stack

- **Framework**: FastAPI
- **Database**: SQLite (development) / PostgreSQL (production)
- **ORM**: SQLAlchemy
- **Authentication**: JWT with Python-Jose
- **Password Hashing**: Passlib with bcrypt
- **Validation**: Pydantic
- **Documentation**: Auto-generated with FastAPI

## 📋 Prerequisites

- Python 3.8+
- pip
- virtualenv (recommended)

## 🚀 Quick Start

### 1. Clone and Setup

```bash
cd QuickCourt/packages/backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Environment Setup

Create a `.env` file in the backend directory:

```env
DATABASE_URL=sqlite:///./quickcourt.db
SECRET_KEY=your-secret-key-here
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 3. Initialize Database

```bash
python -m app.scripts.seed_db
```

### 4. Run the Server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

## 📚 API Documentation

Once the server is running, you can access:

- **Interactive API Docs**: http://localhost:8000/docs
- **ReDoc Documentation**: http://localhost:8000/redoc
- **OpenAPI Schema**: http://localhost:8000/openapi.json

## 🔐 Authentication

The API uses JWT-based authentication. To access protected endpoints:

1. Register or login to get an access token
2. Include the token in the Authorization header:
   ```
   Authorization: Bearer <your-access-token>
   ```

### Sample Login Flow

```bash
# 1. Register a new user
curl -X POST "http://localhost:8000/api/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "full_name": "John Doe",
    "role": "user"
  }'

# 2. Verify OTP (check console for OTP)
curl -X POST "http://localhost:8000/api/auth/verify-otp" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "otp": "123456"
  }'

# 3. Login to get access token
curl -X POST "http://localhost:8000/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

## 👥 User Roles

### 1. User
- Browse and search facilities
- Book courts
- Manage bookings
- Write reviews
- Update profile

### 2. Facility Owner
- Create and manage facilities
- Add courts and set pricing
- Manage time slots
- View booking analytics
- Approve/reject bookings

### 3. Admin
- Approve/reject facility registrations
- Manage users (ban/unban)
- View system analytics
- Generate reports
- Monitor platform activity

## 🏗️ API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-otp` - OTP verification
- `POST /api/auth/resend-otp` - Resend OTP

### Users
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update profile
- `GET /api/users/me/bookings` - Get user bookings
- `POST /api/users/me/reviews` - Create review

### Facilities
- `GET /api/facilities/` - List facilities (public)
- `GET /api/facilities/{id}` - Get facility details
- `POST /api/facilities/` - Create facility (owner only)
- `PUT /api/facilities/{id}` - Update facility (owner only)

### Courts
- `GET /api/facilities/{id}/courts` - Get facility courts
- `POST /api/facilities/{id}/courts` - Add court (owner only)
- `PUT /api/facilities/courts/{id}` - Update court (owner only)

### Bookings
- `POST /api/bookings/` - Create booking
- `GET /api/bookings/` - List bookings
- `GET /api/bookings/{id}` - Get booking details
- `PUT /api/bookings/{id}/cancel` - Cancel booking

### Admin
- `GET /api/admin/dashboard/stats` - Dashboard statistics
- `GET /api/admin/facilities/pending` - Pending facilities
- `PUT /api/admin/facilities/{id}/approve` - Approve facility
- `GET /api/admin/users` - List users
- `PUT /api/admin/users/{id}/ban` - Ban user

## 🗄️ Database Schema

### Core Tables
- **users**: User accounts and profiles
- **facilities**: Sports facilities
- **courts**: Individual courts within facilities
- **bookings**: Court bookings
- **reviews**: User reviews and ratings
- **amenities**: Facility amenities
- **time_slots**: Court availability

### Relationships
- Users can have multiple bookings
- Facilities have multiple courts
- Courts have multiple bookings
- Facilities have multiple amenities
- Users can write multiple reviews

## 🔧 Development

### Running Tests

```bash
# Install test dependencies
pip install pytest pytest-asyncio httpx

# Run tests
pytest
```

### Database Migrations

For production, consider using Alembic for database migrations:

```bash
pip install alembic
alembic init alembic
alembic revision --autogenerate -m "Initial migration"
alembic upgrade head
```

### Code Formatting

```bash
pip install black isort
black app/
isort app/
```

## 🚀 Deployment

### Production Setup

1. **Environment Variables**:
   ```env
   DATABASE_URL=postgresql://user:password@localhost/quickcourt
   SECRET_KEY=your-production-secret-key
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   ```

2. **Database**: Use PostgreSQL for production

3. **WSGI Server**: Use Gunicorn with Uvicorn workers
   ```bash
   pip install gunicorn
   gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker
   ```

4. **Reverse Proxy**: Use Nginx for static files and SSL termination

### Docker Deployment

```dockerfile
FROM python:3.9-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## 📊 Sample Data

The seeding script creates:

- **3 Users**: Admin, Facility Owner, Regular User
- **3 Facilities**: Elite Sports Center, Community Sports Hub, Pro Tennis Academy
- **9 Courts**: Badminton, Tennis, Table Tennis courts
- **10 Amenities**: Parking, Shower, WiFi, etc.

### Sample Credentials
- **Admin**: admin@quickcourt.com / admin123
- **Facility Owner**: owner@quickcourt.com / owner123
- **User**: user@quickcourt.com / user123

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the API documentation at `/docs`
- Review the code comments
- Open an issue on GitHub
