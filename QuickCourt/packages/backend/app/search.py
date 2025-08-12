"""
Search and filtering functionality for QuickCourt backend.
"""

from sqlalchemy import and_, or_, func
from app import db
from app.models import Facility, Court, Review, Amenity, FacilityAmenity
from app.utils import sanitize_input

class FacilitySearch:
    """Advanced facility search and filtering."""
    
    def __init__(self, query=None, sport_type=None, location=None, price_min=None, 
                 price_max=None, rating_min=None, amenities=None, featured=None, 
                 status='approved'):
        self.query = sanitize_input(query) if query else None
        self.sport_type = sport_type
        self.location = sanitize_input(location) if location else None
        self.price_min = float(price_min) if price_min else None
        self.price_max = float(price_max) if price_max else None
        self.rating_min = float(rating_min) if rating_min else None
        self.amenities = amenities if amenities else []
        self.featured = featured
        self.status = status
    
    def build_query(self):
        """Build the search query."""
        # Start with base query
        base_query = Facility.query.filter(Facility.status == self.status)
        
        # Text search in name and description
        if self.query:
            search_term = f"%{self.query}%"
            base_query = base_query.filter(
                or_(
                    Facility.name.ilike(search_term),
                    Facility.description.ilike(search_term),
                    Facility.short_location.ilike(search_term)
                )
            )
        
        # Location filter
        if self.location:
            location_term = f"%{self.location}%"
            base_query = base_query.filter(
                or_(
                    Facility.address.ilike(location_term),
                    Facility.short_location.ilike(location_term)
                )
            )
        
        # Sport type filter
        if self.sport_type:
            base_query = base_query.join(Court).filter(
                Court.sport_type.ilike(f"%{self.sport_type}%")
            )
        
        # Price range filter
        if self.price_min is not None or self.price_max is not None:
            if not self.query:
                base_query = base_query.join(Court)
            
            if self.price_min is not None:
                base_query = base_query.filter(Court.price_per_hour >= self.price_min)
            
            if self.price_max is not None:
                base_query = base_query.filter(Court.price_per_hour <= self.price_max)
        
        # Rating filter
        if self.rating_min is not None:
            # Subquery to get average rating for each facility
            rating_subquery = db.session.query(
                Review.facility_id,
                func.avg(Review.rating).label('avg_rating')
            ).group_by(Review.facility_id).subquery()
            
            base_query = base_query.join(rating_subquery, Facility.id == rating_subquery.c.facility_id)
            base_query = base_query.filter(rating_subquery.c.avg_rating >= self.rating_min)
        
        # Amenities filter
        if self.amenities:
            # Get facilities that have ALL requested amenities
            for amenity_name in self.amenities:
                base_query = base_query.join(
                    FacilityAmenity, Facility.id == FacilityAmenity.facility_id
                ).join(
                    Amenity, FacilityAmenity.amenity_id == Amenity.id
                ).filter(Amenity.name.ilike(f"%{amenity_name}%"))
        
        # Featured filter
        if self.featured is not None:
            base_query = base_query.filter(Facility.featured == self.featured)
        
        return base_query.distinct()
    
    def search(self, page=1, per_page=20):
        """Execute the search with pagination."""
        query = self.build_query()
        
        # Add ordering (featured first, then by rating, then by name)
        query = query.outerjoin(Review).group_by(Facility.id).order_by(
            Facility.featured.desc(),
            func.avg(Review.rating).desc().nullslast(),
            Facility.name.asc()
        )
        
        return query

def search_facilities(**kwargs):
    """Convenience function to search facilities."""
    searcher = FacilitySearch(**kwargs)
    return searcher.search()

def get_popular_sports():
    """Get list of popular sports based on court count."""
    return db.session.query(
        Court.sport_type,
        func.count(Court.id).label('court_count')
    ).group_by(Court.sport_type).order_by(
        func.count(Court.id).desc()
    ).limit(10).all()

def get_popular_locations():
    """Get list of popular locations based on facility count."""
    return db.session.query(
        Facility.short_location,
        func.count(Facility.id).label('facility_count')
    ).filter(
        Facility.short_location.isnot(None)
    ).group_by(Facility.short_location).order_by(
        func.count(Facility.id).desc()
    ).limit(10).all()

def get_facility_stats(facility_id):
    """Get comprehensive statistics for a facility."""
    facility = Facility.query.get(facility_id)
    if not facility:
        return None
    
    # Court statistics
    courts = Court.query.filter_by(facility_id=facility_id).all()
    court_count = len(courts)
    avg_price = sum(c.price_per_hour for c in courts) / court_count if courts else 0
    
    # Review statistics
    reviews = Review.query.filter_by(facility_id=facility_id).all()
    review_count = len(reviews)
    avg_rating = sum(r.rating for r in reviews) / review_count if reviews else 0
    
    # Booking statistics (you can add this when booking model is ready)
    # bookings = Booking.query.filter_by(facility_id=facility_id).all()
    # total_bookings = len(bookings)
    
    return {
        'facility_id': facility_id,
        'court_count': court_count,
        'avg_price_per_hour': round(avg_price, 2),
        'review_count': review_count,
        'avg_rating': round(avg_rating, 1),
        'sports_offered': list(set(c.sport_type for c in courts)),
        'price_range': {
            'min': min(c.price_per_hour for c in courts) if courts else 0,
            'max': max(c.price_per_hour for c in courts) if courts else 0
        }
    }
