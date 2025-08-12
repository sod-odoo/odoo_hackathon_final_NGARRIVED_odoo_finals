from app.services.venue_service import VenueService
from app.models import Facility, Review
from app import db
from sqlalchemy import and_, func

class HomeService:
    """Service class for home page operations"""
    
    @staticmethod
    def get_home_data():
        """Get all data needed for home page"""
        try:
            # Get popular venues
            popular_venues = VenueService.get_popular_venues(limit=6)
            
            # Get popular sports
            popular_sports = VenueService.get_popular_sports(limit=8)
            
            # Get featured venues (if any)
            featured_venues = VenueService.get_featured_venues(limit=4)
            
            return {
                'popular_venues': popular_venues,
                'popular_sports': popular_sports,
                'featured_venues': featured_venues
            }
            
        except Exception as e:
            print(f"Error getting home data: {e}")
            return {
                'popular_venues': [],
                'popular_sports': [],
                'featured_venues': []
            }
    
    @staticmethod
    def get_featured_venues(limit=4):
        """Get featured venues"""
        try:
            featured_venues = Facility.query.filter(
                and_(Facility.status == 'approved', Facility.featured == True)
            ).limit(limit).all()
            
            result = []
            for venue in featured_venues:
                venue_data = venue.to_dict()
                
                # Get average rating
                avg_rating = db.session.query(func.avg(Review.rating)).filter(
                    Review.facility_id == venue.id
                ).scalar()
                venue_data['avg_rating'] = float(avg_rating) if avg_rating else 0
                
                result.append(venue_data)
            
            return result
            
        except Exception as e:
            print(f"Error getting featured venues: {e}")
            return []
