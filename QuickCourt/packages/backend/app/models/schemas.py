from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
from app.models.models import UserRole, BookingStatus, FacilityStatus

# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    avatar: Optional[str] = None
    role: UserRole = UserRole.USER

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    avatar: Optional[str] = None

class UserResponse(UserBase):
    id: int
    is_active: bool
    is_verified: bool
    created_at: datetime

    class Config:
        from_attributes = True

# Authentication Schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class SignupRequest(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    avatar: Optional[str] = None
    role: UserRole = UserRole.USER

class OTPVerification(BaseModel):
    email: EmailStr
    otp: str

# Facility Schemas
class FacilityBase(BaseModel):
    name: str
    description: Optional[str] = None
    address: str
    latitude: Optional[float] = None
    longitude: Optional[float] = None

class FacilityCreate(FacilityBase):
    pass

class FacilityUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    address: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None

class FacilityResponse(FacilityBase):
    id: int
    owner_id: int
    status: FacilityStatus
    created_at: datetime
    owner: UserResponse
    photos: List['FacilityPhotoResponse'] = []
    courts: List['CourtResponse'] = []
    average_rating: Optional[float] = None
    review_count: int = 0

    class Config:
        from_attributes = True

# Facility Photo Schemas
class FacilityPhotoBase(BaseModel):
    photo_url: str
    is_primary: bool = False

class FacilityPhotoCreate(FacilityPhotoBase):
    pass

class FacilityPhotoResponse(FacilityPhotoBase):
    id: int
    facility_id: int
    created_at: datetime

    class Config:
        from_attributes = True

# Court Schemas
class CourtBase(BaseModel):
    name: str
    sport_type: str
    price_per_hour: float

class CourtCreate(CourtBase):
    pass

class CourtUpdate(BaseModel):
    name: Optional[str] = None
    sport_type: Optional[str] = None
    price_per_hour: Optional[float] = None
    is_active: Optional[bool] = None

class CourtResponse(CourtBase):
    id: int
    facility_id: int
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True

# Time Slot Schemas
class TimeSlotBase(BaseModel):
    start_time: datetime
    end_time: datetime
    is_available: bool = True
    is_blocked: bool = False

class TimeSlotCreate(TimeSlotBase):
    court_id: int

class TimeSlotResponse(TimeSlotBase):
    id: int
    court_id: int
    created_at: datetime

    class Config:
        from_attributes = True

# Booking Schemas
class BookingBase(BaseModel):
    start_time: datetime
    end_time: datetime
    total_price: float

class BookingCreate(BookingBase):
    court_id: int

class BookingUpdate(BaseModel):
    status: Optional[BookingStatus] = None
    payment_status: Optional[str] = None

class BookingResponse(BookingBase):
    id: int
    user_id: int
    court_id: int
    status: BookingStatus
    payment_status: str
    created_at: datetime
    user: UserResponse
    court: CourtResponse

    class Config:
        from_attributes = True

# Review Schemas
class ReviewBase(BaseModel):
    rating: int
    comment: Optional[str] = None

class ReviewCreate(ReviewBase):
    facility_id: int

class ReviewResponse(ReviewBase):
    id: int
    user_id: int
    facility_id: int
    created_at: datetime
    user: UserResponse

    class Config:
        from_attributes = True

# Amenity Schemas
class AmenityBase(BaseModel):
    name: str
    description: Optional[str] = None
    icon: Optional[str] = None

class AmenityCreate(AmenityBase):
    pass

class AmenityResponse(AmenityBase):
    id: int

    class Config:
        from_attributes = True

# Search and Filter Schemas
class FacilitySearch(BaseModel):
    sport_type: Optional[str] = None
    min_price: Optional[float] = None
    max_price: Optional[float] = None
    rating: Optional[float] = None
    location: Optional[str] = None
    page: int = 1
    limit: int = 10

class BookingSearch(BaseModel):
    status: Optional[BookingStatus] = None
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None
    page: int = 1
    limit: int = 10

# Dashboard Schemas
class DashboardStats(BaseModel):
    total_bookings: int
    total_revenue: float
    active_courts: int
    total_users: int

class BookingTrend(BaseModel):
    date: str
    bookings: int
    revenue: float

# Update forward references
FacilityResponse.model_rebuild()
BookingResponse.model_rebuild()
ReviewResponse.model_rebuild()
