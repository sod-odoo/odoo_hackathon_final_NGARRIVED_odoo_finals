# QuickCourt API Documentation

## Overview

The QuickCourt API is a RESTful service built with Flask that provides comprehensive functionality for a sports facility booking platform. The API follows REST principles and uses JSON for data exchange.

## Base URL

- **Development**: `http://localhost:5000`
- **Production**: `https://your-domain.com`

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## API Endpoints

### 1. Health & Root

#### Health Check
- **GET** `/api/v1/health`
- **Description**: Check API health status
- **Authentication**: None
- **Response**:
```json
{
  "status": "healthy",
  "message": "QuickCourt API is running",
  "database": "connected"
}
```

#### Root
- **GET** `/`
- **Description**: Welcome message and API information
- **Authentication**: None
- **Response**:
```json
{
  "message": "Welcome to QuickCourt API",
  "version": "1.0.0",
  "docs": "/api/v1/docs",
  "health": "/api/v1/health"
}
```

### 2. Authentication (`/api/v1/auth`)

#### User Registration
- **POST** `/api/v1/auth/register`
- **Description**: Register a new user
- **Authentication**: None
- **Request Body**:
```json
{
  "full_name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "role": "user"
}
```
- **Response**: JWT tokens and user data

#### User Login
- **POST** `/api/v1/auth/login`
- **Description**: Authenticate user and get tokens
- **Authentication**: None
- **Request Body**:
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```
- **Response**: JWT tokens

#### Refresh Token
- **POST** `/api/v1/auth/refresh`
- **Description**: Refresh access token
- **Authentication**: Refresh token required
- **Response**: New access token

#### Get Profile
- **GET** `/api/v1/auth/profile`
- **Description**: Get current user profile
- **Authentication**: Access token required
- **Response**: User profile data

#### Update Profile
- **PUT** `/api/v1/auth/profile`
- **Description**: Update user profile
- **Authentication**: Access token required
- **Request Body**: Profile fields to update

#### Change Password
- **POST** `/api/v1/auth/change-password`
- **Description**: Change user password
- **Authentication**: Access token required
- **Request Body**:
```json
{
  "current_password": "OldPass123!",
  "new_password": "NewPass456!"
}
```

#### Logout
- **POST** `/api/v1/auth/logout`
- **Description**: Logout user
- **Authentication**: Access token required

### 3. Facilities (`/api/v1/facilities`)

#### Get All Facilities
- **GET** `/api/v1/facilities/`
- **Description**: Get list of approved facilities
- **Authentication**: None
- **Query Parameters**:
  - `page`: Page number (default: 1)
  - `per_page`: Items per page (default: 10)
  - `featured`: Filter featured facilities
  - `sport_type`: Filter by sport type
  - `location`: Filter by location

#### Get Facility Details
- **GET** `/api/v1/facilities/{id}`
- **Description**: Get specific facility details
- **Authentication**: None
- **Response**: Facility data with courts and reviews

#### Create Facility
- **POST** `/api/v1/facilities/`
- **Description**: Create new facility (owners only)
- **Authentication**: Access token required (owner role)
- **Request Body**:
```json
{
  "name": "Sports Center",
  "description": "Multi-sport facility",
  "address": "123 Sports St",
  "short_location": "Downtown",
  "contact_phone": "+1234567890",
  "contact_email": "contact@sportscenter.com"
}
```

#### Update Facility
- **PUT** `/api/v1/facilities/{id}`
- **Description**: Update facility (owner only)
- **Authentication**: Access token required (owner role)

#### Delete Facility
- **DELETE** `/api/v1/facilities/{id}`
- **Description**: Delete facility (owner only)
- **Authentication**: Access token required (owner role)

#### Add Court
- **POST** `/api/v1/facilities/{id}/courts`
- **Description**: Add court to facility (owner only)
- **Authentication**: Access token required (owner role)
- **Request Body**:
```json
{
  "name": "Court 1",
  "sport_type": "Basketball",
  "price_per_hour": 25.00,
  "description": "Indoor basketball court"
}
```

#### Get Featured Facilities
- **GET** `/api/v1/facilities/featured`
- **Description**: Get featured facilities
- **Authentication**: None

### 4. Bookings (`/api/v1/bookings`)

#### Create Booking
- **POST** `/api/v1/bookings/`
- **Description**: Create new booking
- **Authentication**: Access token required
- **Request Body**:
```json
{
  "court_id": 1,
  "start_time": "2024-01-15T14:00:00Z",
  "end_time": "2024-01-15T16:00:00Z",
  "notes": "Weekend game"
}
```

#### Get User Bookings
- **GET** `/api/v1/bookings/`
- **Description**: Get current user's bookings
- **Authentication**: Access token required
- **Query Parameters**:
  - `status`: Filter by booking status
  - `page`: Page number
  - `per_page`: Items per page

#### Get Booking Details
- **GET** `/api/v1/bookings/{id}`
- **Description**: Get specific booking details
- **Authentication**: Access token required

#### Update Booking
- **PUT** `/api/v1/bookings/{id}`
- **Description**: Update booking
- **Authentication**: Access token required

#### Cancel Booking
- **POST** `/api/v1/bookings/{id}/cancel`
- **Description**: Cancel booking
- **Authentication**: Access token required

#### Complete Booking
- **POST** `/api/v1/bookings/{id}/complete`
- **Description**: Mark booking as completed
- **Authentication**: Access token required

#### Check Court Availability
- **GET** `/api/v1/bookings/availability/{court_id}`
- **Description**: Check court availability for a date
- **Authentication**: None
- **Query Parameters**:
  - `date`: Date to check (YYYY-MM-DD)

### 5. Users (`/api/v1/users`)

#### Get Current User
- **GET** `/api/v1/users/me`
- **Description**: Get current user profile
- **Authentication**: Access token required

#### Update Current User
- **PUT** `/api/v1/users/me`
- **Description**: Update current user profile
- **Authentication**: Access token required

#### Get User Facilities
- **GET** `/api/v1/users/me/facilities`
- **Description**: Get facilities owned by current user
- **Authentication**: Access token required (owner role)

### 6. Admin (`/api/v1/admin`)

#### Admin Dashboard
- **GET** `/api/v1/admin/dashboard`
- **Description**: Get admin dashboard statistics
- **Authentication**: Access token required (admin role)

#### Get Pending Facilities
- **GET** `/api/v1/admin/facilities/pending`
- **Description**: Get facilities pending approval
- **Authentication**: Access token required (admin role)

#### Approve Facility
- **POST** `/api/v1/admin/facilities/{id}/approve`
- **Description**: Approve facility
- **Authentication**: Access token required (admin role)

#### Reject Facility
- **POST** `/api/v1/admin/facilities/{id}/reject`
- **Description**: Reject facility
- **Authentication**: Access token required (admin role)

#### Get All Users
- **GET** `/api/v1/admin/users`
- **Description**: Get all users
- **Authentication**: Access token required (admin role)

#### Ban User
- **POST** `/api/v1/admin/users/{id}/ban`
- **Description**: Ban user
- **Authentication**: Access token required (admin role)

#### Unban User
- **POST** `/api/v1/admin/users/{id}/unban`
- **Description**: Unban user
- **Authentication**: Access token required (admin role)

### 7. Reviews (`/api/v1/reviews`)

#### Create Review
- **POST** `/api/v1/reviews/`
- **Description**: Create review for facility
- **Authentication**: Access token required
- **Request Body**:
```json
{
  "facility_id": 1,
  "rating": 5,
  "comment": "Great facility, excellent service!"
}
```

#### Get Facility Reviews
- **GET** `/api/v1/reviews/facility/{facility_id}`
- **Description**: Get reviews for specific facility
- **Authentication**: None
- **Query Parameters**:
  - `page`: Page number
  - `per_page`: Items per page

#### Get User Reviews
- **GET** `/api/v1/reviews/my-reviews`
- **Description**: Get current user's reviews
- **Authentication**: Access token required

#### Update Review
- **PUT** `/api/v1/reviews/{id}`
- **Description**: Update user's own review
- **Authentication**: Access token required

#### Delete Review
- **DELETE** `/api/v1/reviews/{id}`
- **Description**: Delete user's own review
- **Authentication**: Access token required

#### Get Recent Reviews
- **GET** `/api/v1/reviews/recent`
- **Description**: Get recent reviews across all facilities
- **Authentication**: None
- **Query Parameters**:
  - `limit`: Number of reviews (default: 10)

#### Get Top Rated Facilities
- **GET** `/api/v1/reviews/top-facilities`
- **Description**: Get top-rated facilities
- **Authentication**: None
- **Query Parameters**:
  - `limit`: Number of facilities (default: 10)

### 8. Search (`/api/v1/search`)

#### Search Facilities
- **GET** `/api/v1/search/facilities`
- **Description**: Advanced facility search and filtering
- **Authentication**: None
- **Query Parameters**:
  - `q`: Search query
  - `sport`: Sport type filter
  - `location`: Location filter
  - `price_min`: Minimum price
  - `price_max`: Maximum price
  - `rating_min`: Minimum rating
  - `amenities`: Comma-separated amenities
  - `featured`: Featured facilities only
  - `page`: Page number
  - `per_page`: Items per page

#### Get Popular Sports
- **GET** `/api/v1/search/popular-sports`
- **Description**: Get popular sports based on court count
- **Authentication**: None

#### Get Popular Locations
- **GET** `/api/v1/search/popular-locations`
- **Description**: Get popular locations based on facility count
- **Authentication**: None

#### Get Facility Stats
- **GET** `/api/v1/search/facility/{facility_id}/stats`
- **Description**: Get comprehensive statistics for a facility
- **Authentication**: None

#### Get Search Suggestions
- **GET** `/api/v1/search/suggestions`
- **Description**: Get search suggestions based on partial input
- **Authentication**: None
- **Query Parameters**:
  - `q`: Partial search query (minimum 2 characters)

### 9. Analytics (`/api/v1/analytics`)

#### Dashboard Analytics
- **GET** `/api/v1/analytics/dashboard`
- **Description**: Get dashboard summary and trends
- **Authentication**: Access token required (admin role)

#### User Analytics
- **GET** `/api/v1/analytics/users`
- **Description**: Get user statistics
- **Authentication**: Access token required (admin role)

#### Facility Analytics
- **GET** `/api/v1/analytics/facilities`
- **Description**: Get facility statistics
- **Authentication**: Access token required (admin role)

#### Booking Analytics
- **GET** `/api/v1/analytics/bookings`
- **Description**: Get booking statistics
- **Authentication**: Access token required (admin role)

#### Revenue Analytics
- **GET** `/api/v1/analytics/revenue`
- **Description**: Get revenue statistics
- **Authentication**: Access token required (admin role)

#### Sports Analytics
- **GET** `/api/v1/analytics/sports`
- **Description**: Get statistics by sport type
- **Authentication**: Access token required (admin role)

#### Location Analytics
- **GET** `/api/v1/analytics/locations`
- **Description**: Get statistics by location
- **Authentication**: Access token required (admin role)

#### Trends Analytics
- **GET** `/api/v1/analytics/trends`
- **Description**: Get trends over specified days
- **Authentication**: Access token required (admin role)
- **Query Parameters**:
  - `days`: Number of days (default: 30)

#### Facility Owner Analytics
- **GET** `/api/v1/analytics/facility-owner/{owner_id}`
- **Description**: Get analytics for specific facility owner
- **Authentication**: Access token required (owner or admin)

#### My Facility Analytics
- **GET** `/api/v1/analytics/my-facilities`
- **Description**: Get analytics for current user's facilities
- **Authentication**: Access token required (owner role)

## Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Error message",
  "details": "Additional error details (optional)"
}
```

## Success Responses

Successful operations return:

```json
{
  "success": true,
  "message": "Success message",
  "data": "Response data (optional)"
}
```

## Pagination

Paginated responses include pagination metadata:

```json
{
  "pagination": {
    "page": 1,
    "per_page": 10,
    "total": 100,
    "pages": 10,
    "has_next": true,
    "has_prev": false
  }
}
```

## Rate Limiting

- **Authentication endpoints**: 5 requests per minute
- **Other endpoints**: 100 requests per minute
- **Admin endpoints**: 1000 requests per minute

## Status Codes

- **200**: Success
- **201**: Created
- **400**: Bad Request
- **401**: Unauthorized
- **403**: Forbidden
- **404**: Not Found
- **429**: Too Many Requests
- **500**: Internal Server Error

## Data Models

### User
```json
{
  "id": 1,
  "full_name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "avatar_url": "https://example.com/avatar.jpg",
  "is_banned": false,
  "created_at": "2024-01-01T00:00:00Z"
}
```

### Facility
```json
{
  "id": 1,
  "name": "Sports Center",
  "description": "Multi-sport facility",
  "address": "123 Sports St",
  "short_location": "Downtown",
  "status": "approved",
  "contact_phone": "+1234567890",
  "contact_email": "contact@sportscenter.com",
  "featured": true,
  "created_at": "2024-01-01T00:00:00Z"
}
```

### Court
```json
{
  "id": 1,
  "facility_id": 1,
  "name": "Court 1",
  "sport_type": "Basketball",
  "price_per_hour": 25.00,
  "is_active": true,
  "description": "Indoor basketball court"
}
```

### Booking
```json
{
  "id": 1,
  "user_id": 1,
  "court_id": 1,
  "start_time": "2024-01-15T14:00:00Z",
  "end_time": "2024-01-15T16:00:00Z",
  "total_price": 50.00,
  "status": "confirmed",
  "payment_status": "paid",
  "created_at": "2024-01-01T00:00:00Z"
}
```

### Review
```json
{
  "id": 1,
  "user_id": 1,
  "facility_id": 1,
  "rating": 5,
  "comment": "Great facility!",
  "created_at": "2024-01-01T00:00:00Z"
}
```

## Testing

Use the provided test script to verify the backend setup:

```bash
cd packages/backend
python test_db.py
```

## Development

Start the development server:

```bash
cd packages/backend
python run.py
```

The API will be available at `http://localhost:5000`

## Production Deployment

For production deployment, use Gunicorn:

```bash
gunicorn -w 4 -b 0.0.0.0:5000 run:app
```

## Support

For API support and questions, refer to the README.md file or contact the development team.
