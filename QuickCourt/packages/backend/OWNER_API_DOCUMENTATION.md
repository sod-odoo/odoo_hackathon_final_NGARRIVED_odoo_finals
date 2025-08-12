# QuickCourt Facility Owner API Documentation

## Overview
This document describes the RESTful API endpoints for the Facility Owner role in the QuickCourt sports booking platform. All endpoints require JWT authentication and the user must have the `facility_owner` role with verified email.

## Base URL
```
https://your-domain.com/api/v1/owner
```

## Authentication
All endpoints (except where noted) require a valid JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Response Format
All API responses follow this standard format:
```json
{
  "status": "success" | "error",
  "message": "string",
  "data": {...}
}
```

## Error Responses
Errors return appropriate HTTP status codes with details:
```json
{
  "status": "error",
  "message": "Error description",
  "errors": {...} // For validation errors
}
```

---

## 1. Dashboard APIs

### GET /owner/dashboard
Get comprehensive dashboard data with KPIs and charts.

**Response:**
```json
{
  "status": "success",
  "message": "Dashboard data retrieved successfully",
  "data": {
    "kpis": {
      "total_bookings": 45,
      "active_courts": 8,
      "earnings_simulated": 1250.75
    },
    "booking_calendar": [
      {
        "id": 1,
        "date": "2024-01-15",
        "time": "14:00:00",
        "user_name": "John Doe",
        "court_name": "Basketball Court 1",
        "status": "confirmed"
      }
    ],
    "charts": {
      "booking_trends": {
        "daily": [
          {"date": "2024-01-01", "count": 5},
          {"date": "2024-01-02", "count": 8}
        ],
        "weekly": [
          {"week": "Week 1", "count": 35},
          {"week": "Week 2", "count": 42}
        ],
        "monthly": [
          {"month": "Current Month", "count": 150}
        ]
      },
      "earnings_summary": {
        "total": 1250.75,
        "by_court": [
          {"court": "Basketball Court 1", "earnings": 450.25},
          {"court": "Tennis Court 1", "earnings": 800.50}
        ],
        "by_month": [
          {"month": "Current Month", "earnings": 1250.75}
        ]
      },
      "peak_booking_hours": [
        {"hour": "09:00", "count": 12},
        {"hour": "10:00", "count": 15},
        {"hour": "14:00", "count": 18}
      ]
    }
  }
}
```

---

## 2. Facility Management APIs

### POST /owner/facilities
Create a new facility.

**Request Body:**
```json
{
  "name": "Elite Sports Center",
  "description": "Premium sports facility with multiple courts",
  "location": "123 Sports Avenue, Downtown",
  "short_location": "Downtown",
  "contact_phone": "+1-555-0101",
  "contact_email": "info@elitesports.com",
  "open_hours": "6:00 AM - 11:00 PM",
  "sports_supported": ["Basketball", "Tennis", "Badminton"],
  "amenities": ["Parking", "Shower", "WiFi"]
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Facility created successfully",
  "data": {
    "id": 1,
    "name": "Elite Sports Center",
    "description": "Premium sports facility with multiple courts",
    "address": "123 Sports Avenue, Downtown",
    "status": "pending",
    "created_at": "2024-01-01T10:00:00Z"
  }
}
```

### GET /owner/facilities
List all facilities owned by the logged-in owner.

**Response:**
```json
{
  "status": "success",
  "message": "Facilities retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "Elite Sports Center",
      "description": "Premium sports facility with multiple courts",
      "address": "123 Sports Avenue, Downtown",
      "status": "approved",
      "contact_phone": "+1-555-0101",
      "contact_email": "info@elitesports.com",
      "open_hours": "6:00 AM - 11:00 PM",
      "created_at": "2024-01-01T10:00:00Z"
    }
  ]
}
```

### PATCH /owner/facilities/{facility_id}
Update existing facility details.

**Request Body:**
```json
{
  "name": "Elite Sports Center Updated",
  "description": "Updated description",
  "open_hours": "7:00 AM - 10:00 PM"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Facility updated successfully",
  "data": {
    "id": 1,
    "name": "Elite Sports Center Updated",
    "description": "Updated description",
    "open_hours": "7:00 AM - 10:00 PM"
  }
}
```

### DELETE /owner/facilities/{facility_id}
Soft delete a facility.

**Response:**
```json
{
  "status": "success",
  "message": "Facility deleted successfully"
}
```

---

## 3. Court Management APIs

### POST /owner/facilities/{facility_id}/courts
Add a new court to a facility.

**Request Body:**
```json
{
  "court_name": "Basketball Court 1",
  "sport_type": "Basketball",
  "price_per_hour": 45.00,
  "description": "Professional basketball court with NBA regulation dimensions",
  "court_number": "BB1"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Court created successfully",
  "data": {
    "id": 1,
    "facility_id": 1,
    "name": "Basketball Court 1",
    "sport_type": "Basketball",
    "price_per_hour": 45.00,
    "description": "Professional basketball court with NBA regulation dimensions",
    "court_number": "BB1",
    "is_active": true
  }
}
```

### PATCH /owner/courts/{court_id}
Update court details.

**Request Body:**
```json
{
  "price_per_hour": 50.00,
  "description": "Updated court description"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Court updated successfully",
  "data": {
    "id": 1,
    "name": "Basketball Court 1",
    "price_per_hour": 50.00,
    "description": "Updated court description"
  }
}
```

### DELETE /owner/courts/{court_id}
Delete a court.

**Response:**
```json
{
  "status": "success",
  "message": "Court deleted successfully"
}
```

---

## 4. Time Slot Management APIs

### POST /owner/courts/{court_id}/availability
Set availability for a court.

**Request Body:**
```json
{
  "time_slots": [
    {
      "day_of_week": 1,
      "start_time": "09:00",
      "end_time": "17:00",
      "is_available": true
    },
    {
      "day_of_week": 2,
      "start_time": "09:00",
      "end_time": "17:00",
      "is_available": true
    }
  ],
  "effective_date": "2024-01-01",
  "notes": "Regular business hours"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Availability set successfully",
  "data": {
    "court_id": 1,
    "message": "Availability set successfully",
    "data": {
      "time_slots": [...],
      "effective_date": "2024-01-01"
    }
  }
}
```

### PATCH /owner/courts/{court_id}/availability
Update court availability.

**Request Body:** Same as POST

**Response:**
```json
{
  "status": "success",
  "message": "Availability updated successfully",
  "data": {...}
}
```

### POST /owner/courts/{court_id}/block
Block specific time slots for maintenance.

**Request Body:**
```json
{
  "start_datetime": "2024-01-15T10:00:00Z",
  "end_datetime": "2024-01-15T14:00:00Z",
  "reason": "Court maintenance",
  "is_maintenance": true,
  "notes": "Regular cleaning and inspection"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Time slot blocked successfully",
  "data": {
    "court_id": 1,
    "message": "Time slot blocked successfully",
    "data": {...}
  }
}
```

---

## 5. Booking Overview APIs

### GET /owner/bookings/upcoming
List upcoming bookings for owned courts.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `per_page` (optional): Items per page (default: 10, max: 100)

**Response:**
```json
{
  "status": "success",
  "message": "Upcoming bookings retrieved successfully",
  "data": {
    "bookings": [
      {
        "id": 1,
        "user_id": 5,
        "court_id": 1,
        "start_time": "2024-01-15T14:00:00Z",
        "end_time": "2024-01-15T16:00:00Z",
        "total_price": 90.00,
        "status": "confirmed",
        "payment_status": "completed",
        "user_name": "John Doe",
        "court_name": "Basketball Court 1",
        "facility_name": "Elite Sports Center"
      }
    ],
    "total": 25,
    "page": 1,
    "per_page": 10,
    "pages": 3
  }
}
```

### GET /owner/bookings/past
List past bookings for owned courts.

**Query Parameters:** Same as upcoming bookings

**Response:** Same format as upcoming bookings

---

## 6. Profile APIs

### GET /owner/profile
Get logged-in owner profile details.

**Response:**
```json
{
  "status": "success",
  "message": "Profile retrieved successfully",
  "data": {
    "id": 1,
    "full_name": "John Smith",
    "email": "john.smith@quickcourt.com",
    "avatar_url": "https://example.com/avatar.jpg",
    "role": "facility_owner",
    "is_banned": false,
    "is_email_verified": true,
    "created_at": "2024-01-01T10:00:00Z"
  }
}
```

### PATCH /owner/profile
Update owner profile.

**Request Body:**
```json
{
  "full_name": "John Smith Updated",
  "email": "john.updated@quickcourt.com",
  "avatar_url": "https://example.com/new-avatar.jpg"
}
```

**Response:**
```json
{
  "status": "success",
  "message": "Profile updated successfully",
  "data": {
    "id": 1,
    "full_name": "John Smith Updated",
    "email": "john.updated@quickcourt.com",
    "avatar_url": "https://example.com/new-avatar.jpg"
  }
}
```

---

## Error Codes

| HTTP Status | Error Type | Description |
|-------------|------------|-------------|
| 400 | Bad Request | Invalid request data or validation error |
| 401 | Unauthorized | Missing or invalid JWT token |
| 403 | Forbidden | User doesn't have required role or email not verified |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Resource already exists or conflict with existing data |
| 422 | Unprocessable Entity | Business logic validation failed |
| 500 | Internal Server Error | Server error |

---

## Rate Limiting
- **Standard endpoints**: 100 requests per minute per user
- **Dashboard endpoints**: 30 requests per minute per user
- **Analytics endpoints**: 20 requests per minute per user

---

## Testing

### Demo Credentials
Use these credentials for testing the API:

```
Email: john.smith@quickcourt.com
Password: password123
Role: facility_owner
```

### Sample cURL Commands

**Login to get JWT token:**
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.smith@quickcourt.com",
    "password": "password123"
  }'
```

**Get dashboard data:**
```bash
curl -X GET http://localhost:5000/api/v1/owner/dashboard \
  -H "Authorization: Bearer <your_jwt_token>"
```

**Create a facility:**
```bash
curl -X POST http://localhost:5000/api/v1/owner/facilities \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Sports Center",
    "description": "A new sports facility",
    "location": "456 New Street, City",
    "sports_supported": ["Basketball", "Tennis"]
  }'
```

---

## Support
For API support or questions, contact the development team or refer to the main API documentation.
