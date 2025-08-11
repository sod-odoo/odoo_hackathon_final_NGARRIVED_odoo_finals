from pydantic import BaseModel, EmailStr, ConfigDict
from datetime import datetime

# Schema for creating a new user (input)
class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    password: str

# Schema for reading a user (output, password excluded)

class User(BaseModel):
    id: int
    full_name: str
    email: EmailStr

    # Pydantic v2 config: allow reading from ORM objects
    model_config = ConfigDict(from_attributes=True)

# Schema for the login token request
class TokenRequest(BaseModel):
    email: EmailStr
    password: str

   
class Court(BaseModel):
    id: int
    name: str
    sport_type: str
    price_per_hour: float

    model_config = ConfigDict(from_attributes=True)

class Facility(BaseModel):
    id: int
    name: str
    address: str
    
    model_config = ConfigDict(from_attributes=True)


class Booking(BaseModel):
    id: int
    user_id: int
    court_id: int
    start_time: datetime
    end_time: datetime
    price_total: float
    status: str

    model_config = ConfigDict(from_attributes=True)


class BookingCreate(BaseModel):
    user_id: int
    court_id: int
    start_time: datetime
    end_time: datetime