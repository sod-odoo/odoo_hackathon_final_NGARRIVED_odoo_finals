# QuickCourt Facility Owner Backend

## Overview
This is the backend implementation for the Facility Owner role in the QuickCourt sports booking platform. It provides a comprehensive RESTful API for facility owners to manage their sports facilities, courts, bookings, and business operations.

## Features

### 🏟️ Facility Management
- Create, read, update, and delete sports facilities
- Manage facility details, amenities, and sports supported
- Soft delete functionality for data integrity

### 🏀 Court Management
- Add multiple courts to facilities
- Set pricing, sport types, and availability
- Court status management (active/inactive)

### ⏰ Time Slot Management
- Set court availability schedules
- Block time slots for maintenance
- Flexible time slot configuration

### 📊 Dashboard & Analytics
- Comprehensive KPIs (total bookings, active courts, earnings)
- Booking trends and analytics
- Revenue forecasting and performance metrics
- Peak booking hours analysis

### 📅 Booking Overview
- View upcoming and past bookings
- Detailed booking information with user and court details
- Pagination support for large datasets

### 👤 Profile Management
- View and update owner profile
- Email verification requirements
- Secure authentication

## Architecture

### Project Structure
```
app/
├── owner/                    # Facility Owner module
│   ├── __init__.py          # Blueprint initialization
│   ├── routes.py            # API endpoints
│   ├── controllers/         # Business logic
│   │   ├── __init__.py
│   │   └── owner_controller.py
│   ├── services/            # Service layer
│   │   ├── __init__.py
│   │   └── owner_service.py
│   └── schemas/             # Data validation
│       ├── __init__.py
│       └── owner_schemas.py
├── utils/                    # Common utilities
│   ├── __init__.py
│   ├── auth_decorators.py   # Role-based access control
│   └── exceptions.py        # Custom exceptions
└── models.py                # Database models
```

### Technology Stack
- **Framework**: Flask 3.0.0
- **Database**: SQLite with SQLAlchemy ORM
- **Authentication**: JWT with Flask-JWT-Extended
- **Validation**: Marshmallow schemas
- **Password Hashing**: bcrypt
- **Migrations**: Flask-Migrate
- **CORS**: Flask-CORS

## API Endpoints

### Dashboard
- `GET /api/v1/owner/dashboard` - Get comprehensive dashboard data

### Facility Management
- `POST /api/v1/owner/facilities` - Create new facility
- `GET /api/v1/owner/facilities` - List owned facilities
- `PATCH /api/v1/owner/facilities/{id}` - Update facility
- `DELETE /api/v1/owner/facilities/{id}` - Delete facility

### Court Management
- `POST /api/v1/owner/facilities/{id}/courts` - Add court to facility
- `PATCH /api/v1/owner/courts/{id}` - Update court details
- `DELETE /api/v1/owner/courts/{id}` - Delete court

### Time Slot Management
- `POST /api/v1/owner/courts/{id}/availability` - Set court availability
- `PATCH /api/v1/owner/courts/{id}/availability` - Update availability
- `POST /api/v1/owner/courts/{id}/block` - Block time slots

### Booking Overview
- `GET /api/v1/owner/bookings/upcoming` - List upcoming bookings
- `GET /api/v1/owner/bookings/past` - List past bookings

### Profile Management
- `GET /api/v1/owner/profile` - Get owner profile
- `PATCH /api/v1/owner/profile` - Update profile

## Installation & Setup

### Prerequisites
- Python 3.11+
- pip
- virtual environment (recommended)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd QuickCourt/packages/backend
```

### 2. Create Virtual Environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Environment Configuration
Copy the example environment file and configure it:
```bash
cp env.example .env
```

Edit `.env` with your configuration:
```env
FLASK_APP=run.py
FLASK_ENV=development
SECRET_KEY=your-secret-key-here
JWT_SECRET_KEY=your-jwt-secret-here
DATABASE_URL=sqlite:///quickcourt.db
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
```

### 5. Initialize Database
```bash
python init_db.py
```

### 6. Seed Demo Data
```bash
python seed_owner_data.py
```

### 7. Run the Application
```bash
python run.py
```

The API will be available at `http://localhost:5000`

## Database Schema

### Core Models
- **User**: Users with different roles (user, facility_owner, admin)
- **Facility**: Sports facilities owned by facility owners
- **Court**: Individual courts within facilities
- **Booking**: Court bookings made by users
- **Amenity**: Available amenities for facilities
- **FacilityAmenity**: Many-to-many relationship between facilities and amenities

### Key Relationships
- One facility owner can have multiple facilities
- One facility can have multiple courts
- One court can have multiple bookings
- Facilities can have multiple amenities

## Authentication & Security

### JWT Authentication
- All endpoints require valid JWT tokens
- Tokens are obtained through the auth endpoints
- Automatic token refresh support

### Role-Based Access Control
- `@verified_owner_required` - Ensures user is facility_owner with verified email
- `@owner_required` - Ensures user has facility_owner role
- `@admin_required` - Ensures user has admin role

### Data Validation
- Request data validated using Marshmallow schemas
- Input sanitization and type checking
- Business logic validation in controllers

## Testing

### Run API Tests
```bash
python test_owner_api.py
```

### Test Coverage
The test script covers:
- Authentication and authorization
- All CRUD operations
- Data validation
- Error handling
- Business logic

### Demo Credentials
```
Email: john.smith@quickcourt.com
Password: password123
Role: facility_owner
```

## Error Handling

### Custom Exceptions
- `ValidationError`: Data validation failures
- `UnauthorizedError`: Authentication issues
- `ForbiddenError`: Authorization failures
- `NotFoundError`: Resource not found
- `BusinessLogicError`: Business rule violations

### HTTP Status Codes
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `409`: Conflict
- `422`: Unprocessable Entity
- `500`: Internal Server Error

## Performance & Scalability

### Database Optimization
- Proper indexing on foreign keys
- Efficient queries with SQLAlchemy
- Pagination for large datasets

### Caching Strategy
- Dashboard data can be cached
- Analytics results cached for performance
- Redis integration ready (future enhancement)

## Deployment

### Production Considerations
- Use production WSGI server (Gunicorn)
- Environment variable configuration
- Database connection pooling
- Logging and monitoring
- Rate limiting implementation

### Docker Support
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "run:app"]
```

## Monitoring & Logging

### Health Check Endpoint
- `GET /api/v1/health` - System health status
- Database connectivity check
- Service status monitoring

### Logging
- Structured logging for debugging
- Error tracking and reporting
- Performance metrics collection

## Future Enhancements

### Planned Features
- Real-time notifications
- Advanced analytics dashboard
- Multi-language support
- Mobile app API endpoints
- Payment integration
- Maintenance scheduling system

### Technical Improvements
- GraphQL API support
- Microservices architecture
- Event-driven architecture
- Advanced caching strategies
- API versioning

## Contributing

### Development Guidelines
1. Follow PEP 8 coding standards
2. Write comprehensive tests
3. Update documentation
4. Use meaningful commit messages
5. Create feature branches

### Code Review Process
1. Create pull request
2. Code review by team members
3. Address feedback and comments
4. Merge after approval

## Support & Documentation

### API Documentation
- Complete API reference: `OWNER_API_DOCUMENTATION.md`
- Interactive API docs (Swagger/OpenAPI) - planned
- Postman collection available

### Getting Help
- Check existing documentation
- Review API error responses
- Test with provided scripts
- Contact development team

## License
This project is licensed under the MIT License - see the LICENSE file for details.

---

## Quick Start Checklist

- [ ] Install Python 3.11+
- [ ] Clone repository
- [ ] Create virtual environment
- [ ] Install dependencies
- [ ] Configure environment variables
- [ ] Initialize database
- [ ] Seed demo data
- [ ] Run the application
- [ ] Test API endpoints
- [ ] Review documentation

## Troubleshooting

### Common Issues

**Database Connection Error**
- Check database file permissions
- Verify database URL in configuration
- Ensure SQLite is available

**Authentication Errors**
- Verify JWT secret key
- Check token expiration
- Ensure user role is correct

**Import Errors**
- Verify virtual environment activation
- Check Python path configuration
- Install missing dependencies

**Port Already in Use**
- Change port in configuration
- Kill existing processes
- Use different port number

For additional help, refer to the main project documentation or contact the development team.
