from marshmallow import Schema, fields, validate
from marshmallow_sqlalchemy import SQLAlchemyAutoSchema
from app.models import Facility, Court, Amenity

class VenueSearchSchema(Schema):
    """Schema for venue search parameters"""
    name = fields.Str(allow_none=True)
    location = fields.Str(allow_none=True)
    sport_type = fields.Str(allow_none=True)
    price_min = fields.Float(allow_none=True)
    price_max = fields.Float(allow_none=True)
    rating_min = fields.Int(allow_none=True, validate=validate.Range(min=1, max=5))
    page = fields.Int(allow_none=True, default=1, validate=validate.Range(min=1))
    per_page = fields.Int(allow_none=True, default=20, validate=validate.Range(min=1, max=100))

class VenueResponseSchema(SQLAlchemyAutoSchema):
    """Schema for venue response"""
    class Meta:
        model = Facility
        load_instance = True
        exclude = ('owner_id',)

class CourtSchema(SQLAlchemyAutoSchema):
    """Schema for court response"""
    class Meta:
        model = Court
        load_instance = True

class AmenitySchema(SQLAlchemyAutoSchema):
    """Schema for amenity response"""
    class Meta:
        model = Amenity
        load_instance = True

class VenueDetailSchema(Schema):
    """Schema for detailed venue response"""
    venue = fields.Nested(VenueResponseSchema)
    courts = fields.List(fields.Nested(CourtSchema))
    amenities = fields.List(fields.Nested(AmenitySchema))
    average_rating = fields.Float()
    total_reviews = fields.Int()
    total_bookings = fields.Int()
