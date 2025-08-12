from marshmallow import Schema, fields, validate
from marshmallow_sqlalchemy import SQLAlchemyAutoSchema
from app.models import Booking
from datetime import datetime, timedelta
from marshmallow.exceptions import ValidationError

class BookingCreateSchema(Schema):
    """Schema for creating a booking"""
    venue_id = fields.Int(required=True)
    court_id = fields.Int(required=True)
    date = fields.Date(required=True)
    start_time = fields.Time(required=True)
    duration = fields.Int(required=True, validate=validate.Range(min=1, max=24))
    notes = fields.Str(allow_none=True)

    def validate_date(self, value):
        """Validate that booking date is not in the past"""
        if value < datetime.now().date():
            raise ValidationError("Booking date cannot be in the past")
        return value

    def validate_duration(self, value):
        """Validate duration is reasonable"""
        if value < 1 or value > 24:
            raise ValidationError("Duration must be between 1 and 24 hours")
        return value

class BookingResponseSchema(SQLAlchemyAutoSchema):
    """Schema for booking response"""
    class Meta:
        model = Booking
        load_instance = True

class BookingUpdateSchema(Schema):
    """Schema for updating a booking"""
    notes = fields.Str(allow_none=True)

class BookingCancelSchema(Schema):
    """Schema for cancelling a booking"""
    reason = fields.Str(allow_none=True)

class BookingListSchema(Schema):
    """Schema for booking list response"""
    bookings = fields.List(fields.Nested(BookingResponseSchema))
    total = fields.Int()
    page = fields.Int()
    per_page = fields.Int()
    pages = fields.Int()
