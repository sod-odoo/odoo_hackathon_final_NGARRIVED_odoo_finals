from marshmallow import Schema, fields, validate, ValidationError
from datetime import datetime

class CreateFacilitySchema(Schema):
    """Schema for creating a new facility"""
    name = fields.Str(required=True, validate=validate.Length(min=1, max=150))
    description = fields.Str(allow_none=True, validate=validate.Length(max=1000))
    location = fields.Str(required=True, validate=validate.Length(min=1, max=255))
    short_location = fields.Str(allow_none=True, validate=validate.Length(max=100))
    contact_phone = fields.Str(allow_none=True, validate=validate.Length(max=20))
    contact_email = fields.Email(allow_none=True)
    open_hours = fields.Str(allow_none=True, validate=validate.Length(max=100))
    sports_supported = fields.List(fields.Str(), allow_none=True)
    amenities = fields.List(fields.Str(), allow_none=True)

class UpdateFacilitySchema(Schema):
    """Schema for updating facility details"""
    name = fields.Str(allow_none=True, validate=validate.Length(min=1, max=150))
    description = fields.Str(allow_none=True, validate=validate.Length(max=1000))
    location = fields.Str(allow_none=True, validate=validate.Length(min=1, max=255))
    short_location = fields.Str(allow_none=True, validate=validate.Length(max=100))
    contact_phone = fields.Str(allow_none=True, validate=validate.Length(max=20))
    contact_email = fields.Email(allow_none=True)
    open_hours = fields.Str(allow_none=True, validate=validate.Length(max=100))
    amenities = fields.List(fields.Str(), allow_none=True)

class CreateCourtSchema(Schema):
    """Schema for creating a new court"""
    court_name = fields.Str(required=True, validate=validate.Length(min=1, max=100))
    sport_type = fields.Str(required=True, validate=validate.Length(min=1, max=50))
    price_per_hour = fields.Decimal(required=True, validate=validate.Range(min=0))
    description = fields.Str(allow_none=True, validate=validate.Length(max=500))
    court_number = fields.Str(allow_none=True, validate=validate.Length(max=20))

class UpdateCourtSchema(Schema):
    """Schema for updating court details"""
    court_name = fields.Str(allow_none=True, validate=validate.Length(min=1, max=100))
    sport_type = fields.Str(allow_none=True, validate=validate.Length(min=1, max=50))
    price_per_hour = fields.Decimal(allow_none=True, validate=validate.Range(min=0))
    description = fields.Str(allow_none=True, validate=validate.Length(max=500))
    court_number = fields.Str(allow_none=True, validate=validate.Length(max=20))
    is_active = fields.Bool(allow_none=True)

class TimeSlotSchema(Schema):
    """Schema for time slot data"""
    day_of_week = fields.Int(required=True, validate=validate.Range(min=0, max=6))
    start_time = fields.Str(required=True, validate=validate.Regexp(r'^([01]?[0-9]|2[0-3]):[0-5][0-9]$'))
    end_time = fields.Str(required=True, validate=validate.Regexp(r'^([01]?[0-9]|2[0-3]):[0-5][0-9]$'))
    is_available = fields.Bool(default=True)

class AvailabilitySchema(Schema):
    """Schema for setting court availability"""
    time_slots = fields.List(fields.Nested(TimeSlotSchema), required=True)
    effective_date = fields.Date(allow_none=True)
    end_date = fields.Date(allow_none=True)
    notes = fields.Str(allow_none=True, validate=validate.Length(max=500))

class BlockTimeSlotSchema(Schema):
    """Schema for blocking time slots"""
    start_datetime = fields.DateTime(required=True)
    end_datetime = fields.DateTime(required=True)
    reason = fields.Str(required=True, validate=validate.Length(min=1, max=200))
    is_maintenance = fields.Bool(default=False)
    notes = fields.Str(allow_none=True, validate=validate.Length(max=500))

class UpdateProfileSchema(Schema):
    """Schema for updating owner profile"""
    full_name = fields.Str(allow_none=True, validate=validate.Length(min=1, max=100))
    email = fields.Email(allow_none=True)
    avatar_url = fields.Url(allow_none=True)

class DashboardFilterSchema(Schema):
    """Schema for dashboard filters"""
    period = fields.Str(allow_none=True, validate=validate.OneOf(['day', 'week', 'month', 'year']))
    facility_id = fields.Int(allow_none=True)
    start_date = fields.Date(allow_none=True)
    end_date = fields.Date(allow_none=True)

class BookingFilterSchema(Schema):
    """Schema for booking filters"""
    status = fields.Str(allow_none=True, validate=validate.OneOf(['confirmed', 'pending', 'cancelled', 'completed']))
    facility_id = fields.Int(allow_none=True)
    court_id = fields.Int(allow_none=True)
    start_date = fields.Date(allow_none=True)
    end_date = fields.Date(allow_none=True)
    page = fields.Int(allow_none=True, validate=validate.Range(min=1))
    per_page = fields.Int(allow_none=True, validate=validate.Range(min=1, max=100))

class FacilityFilterSchema(Schema):
    """Schema for facility filters"""
    status = fields.Str(allow_none=True, validate=validate.OneOf(['pending', 'approved', 'rejected', 'deleted']))
    search = fields.Str(allow_none=True, validate=validate.Length(max=100))
    sort_by = fields.Str(allow_none=True, validate=validate.OneOf(['name', 'created_at', 'status']))
    sort_order = fields.Str(allow_none=True, validate=validate.OneOf(['asc', 'desc']))

class CourtFilterSchema(Schema):
    """Schema for court filters"""
    sport_type = fields.Str(allow_none=True)
    is_active = fields.Bool(allow_none=True)
    min_price = fields.Decimal(allow_none=True, validate=validate.Range(min=0))
    max_price = fields.Decimal(allow_none=True, validate=validate.Range(min=0))
    search = fields.Str(allow_none=True, validate=validate.Length(max=100))

class AnalyticsFilterSchema(Schema):
    """Schema for analytics filters"""
    period = fields.Str(required=True, validate=validate.OneOf(['day', 'week', 'month', 'year']))
    facility_id = fields.Int(allow_none=True)
    court_id = fields.Int(allow_none=True)
    start_date = fields.Date(allow_none=True)
    end_date = fields.Date(allow_none=True)
    group_by = fields.Str(allow_none=True, validate=validate.OneOf(['day', 'week', 'month', 'court', 'facility']))

# Custom validators
def validate_time_range(data):
    """Validate that start time is before end time"""
    if data.get('start_time') and data.get('end_time'):
        try:
            start = datetime.strptime(data['start_time'], '%H:%M').time()
            end = datetime.strptime(data['end_time'], '%H:%M').time()
            if start >= end:
                raise ValidationError("Start time must be before end time")
        except ValueError:
            raise ValidationError("Invalid time format. Use HH:MM format")

def validate_datetime_range(data):
    """Validate that start datetime is before end datetime"""
    if data.get('start_datetime') and data.get('end_datetime'):
        if data['start_datetime'] >= data['end_datetime']:
            raise ValidationError("Start datetime must be before end datetime")

# Add validators to schemas
TimeSlotSchema.validate = validate_time_range
BlockTimeSlotSchema.validate = validate_datetime_range
