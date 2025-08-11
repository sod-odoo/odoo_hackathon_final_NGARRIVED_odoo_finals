from pydantic import BaseModel, EmailStr, ConfigDict

# Schema for creating a new user (input)
class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    password: str

# Schema for reading a user (output, password excluded)
# This is the 'User' class the error is looking for.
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