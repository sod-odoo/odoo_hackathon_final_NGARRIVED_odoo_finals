# QuickCourt - Sports Facility Booking Platform

A modern web application for booking sports facilities and courts, built with Flask backend and React frontend.

## Features

- **User Management**: Customer accounts, facility owner accounts, and admin panel
- **Facility Management**: Add, edit, and manage sports facilities and courts
- **Booking System**: Real-time court availability and booking management
- **Admin Panel**: Facility approval, user management, and analytics
- **Responsive Design**: Modern UI with dark/light theme support

## Tech Stack

### Backend
- **Flask**: Python web framework
- **SQLite**: Lightweight database (no external database server required)
- **SQLAlchemy**: ORM for database operations
- **JWT**: Authentication and authorization
- **Flask-Bcrypt**: Password hashing

### Frontend
- **React**: Modern JavaScript framework
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Fast build tool

## Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd packages/backend
   ```

2. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Set up environment variables:**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

4. **Initialize the SQLite database:**
   ```bash
   python3 init_db.py
   ```

5. **Run the Flask application:**
   ```bash
   python3 run.py
   ```

The backend will be available at `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd packages/frontend
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`

### Alternative: Use the Setup Script

Run the provided setup script for automatic database initialization:

```bash
# On Unix/Linux/macOS
chmod +x scripts/setup_sqlite.sh
./scripts/setup_sqlite.sh

# On Windows (PowerShell)
scripts/setup_sqlite.sh
```

## Database Schema

The application uses SQLite with the following main tables:

- **users**: User accounts (customers, owners, admins)
- **facilities**: Sports facilities and venues
- **courts**: Individual courts within facilities
- **bookings**: Court reservations and appointments
- **reviews**: User reviews and ratings
- **amenities**: Available facility amenities

## API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/refresh` - Refresh JWT token
- `POST /auth/logout` - User logout

### Facilities
- `GET /facilities` - List all facilities
- `GET /facilities/<id>` - Get facility details
- `POST /facilities` - Create new facility (owners only)
- `PUT /facilities/<id>` - Update facility (owners only)

### Bookings
- `GET /bookings` - User's bookings
- `POST /bookings` - Create new booking
- `PUT /bookings/<id>` - Update booking
- `POST /bookings/<id>/cancel` - Cancel booking

### Admin
- `GET /admin/dashboard` - Admin dashboard
- `GET /admin/facilities/pending` - Pending facility approvals
- `POST /admin/facilities/<id>/approve` - Approve facility
- `POST /admin/facilities/<id>/reject` - Reject facility
- `GET /admin/users` - User management
- `POST /admin/users/<id>/ban` - Ban user

## Development

### Project Structure
```
QuickCourt/
├── packages/
│   ├── backend/          # Flask backend
│   │   ├── app/         # Application modules
│   │   ├── config.py    # Configuration
│   │   └── run.py       # Application entry point
│   └── frontend/        # React frontend
│       ├── src/         # Source code
│       ├── components/  # React components
│       └── pages/       # Page components
├── database/            # Database migrations and seeds
└── docs/               # Documentation
```

### Adding New Features

1. **Backend**: Add new routes in the appropriate module under `packages/backend/app/`
2. **Frontend**: Create new components in `packages/frontend/src/components/` or pages in `packages/frontend/src/pages/`
3. **Database**: Update models in `packages/backend/app/models.py` and create new migration files

## Deployment

### Production Considerations

- Update `SECRET_KEY` and `JWT_SECRET_KEY` in production
- Set `FLASK_DEBUG=False` in production
- Consider using a production WSGI server like Gunicorn
- Set up proper logging and monitoring
- Configure HTTPS and security headers

### Environment Variables

Key environment variables for production:

```bash
FLASK_DEBUG=False
SECRET_KEY=your-production-secret-key
JWT_SECRET_KEY=your-production-jwt-secret
DATABASE_URL=sqlite:///production.db
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the GitHub repository.
