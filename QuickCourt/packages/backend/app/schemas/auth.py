from marshmallow import Schema, fields, validate, ValidationError
from marshmallow_sqlalchemy import SQLAlchemyAutoSchema
from app.models import User

class UserRegistrationSchema(Schema):
    """Schema for user registration"""
    full_name = fields.Str(required=True, validate=validate.Length(min=2, max=100))
    email = fields.Email(required=True)
    password = fields.Str(required=True, validate=validate.Length(min=8))
    role = fields.Str(required=True, validate=validate.OneOf(['user', 'facility_owner', 'admin']))
    avatar_url = fields.Str(allow_none=True)

class UserLoginSchema(Schema):
    """Schema for user login"""
    email = fields.Email(required=True)
    password = fields.Str(required=True)



class PasswordChangeSchema(Schema):
    """Schema for password change"""
    current_password = fields.Str(required=True)
    new_password = fields.Str(required=True, validate=validate.Length(min=8))

class ProfileUpdateSchema(Schema):
    """Schema for profile update"""
    full_name = fields.Str(validate=validate.Length(min=2, max=100))
    avatar_url = fields.Str(allow_none=True)

class UserSchema(SQLAlchemyAutoSchema):
    """Schema for user serialization"""
    class Meta:
        model = User
        load_instance = True
        exclude = ('password_hash',)

class AuthResponseSchema(Schema):
    """Schema for authentication response"""
    status = fields.Str(default="success")
    message = fields.Str()
    data = fields.Dict()
    access_token = fields.Str()
    refresh_token = fields.Str()
