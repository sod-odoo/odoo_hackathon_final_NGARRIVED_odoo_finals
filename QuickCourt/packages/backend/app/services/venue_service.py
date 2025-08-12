from sqlalchemy import and_, or_, func
from app import db
from app.models import Facility, Court, Review, Amenity, FacilityAmenity, Booking
from app.schemas.venues import VenueSearchSchema

class VenueService:
    """Service class for venue operations"""
    
    @staticmethod
    def get_popular_venues(limit=10):
        """Get popular venues based on bookings and ratings"""
        try:
            # Get venues with their review counts and average ratings
            venues = db.session.query(
                Facility,
                func.count(Review.id).label('review_count'),
                func.avg(Review.rating).label('avg_rating')
            ).outerjoin(Review).filter(
                Facility.status == 'approved'
            ).group_by(Facility.id).order_by(
                func.count(Review.id).desc(),
                func.avg(Review.rating).desc()
            ).limit(limit).all()
            
            result = []
            for venue, review_count, avg_rating in venues:
                venue_data = venue.to_dict()
                venue_data['review_count'] = review_count or 0
                venue_data['avg_rating'] = float(avg_rating) if avg_rating else 0
                result.append(venue_data)
            
            return result
        except Exception as e:
            print(f"Error getting popular venues: {e}")
            return []
    
    @staticmethod
    def get_popular_sports(limit=10):
        """Get most popular sports based on court count and bookings"""
        try:
            sports = db.session.query(
                Court.sport_type,
                func.count(Court.id).label('court_count')
            ).filter(
                Court.is_active == True
            ).group_by(Court.sport_type).order_by(
                func.count(Court.id).desc()
            ).limit(limit).all()
            
            return [{'sport': sport, 'court_count': count} for sport, count in sports]
        except Exception as e:
            print(f"Error getting popular sports: {e}")
            return []
    
    @staticmethod
    def search_venues(search_params):
        """Search and filter venues"""
        try:
            # Validate search parameters
            schema = VenueSearchSchema()
            validated_params = schema.load(search_params)
            
            # Build query
            query = Facility.query.filter(Facility.status == 'approved')
            
            # Apply filters
            if validated_params.get('name'):
                query = query.filter(
                    Facility.name.ilike(f"%{validated_params['name']}%")
                )
            
            if validated_params.get('location'):
                query = query.filter(
                    or_(
                        Facility.address.ilike(f"%{validated_params['location']}%"),
                        Facility.short_location.ilike(f"%{validated_params['location']}%")
                    )
                )
            
            if validated_params.get('sport_type'):
                query = query.join(Court).filter(
                    Court.sport_type == validated_params['sport_type']
                )
            
            if validated_params.get('price_min') is not None:
                query = query.join(Court).filter(
                    Court.price_per_hour >= validated_params['price_min']
                )
            
            if validated_params.get('price_max') is not None:
                query = query.join(Court).filter(
                    Court.price_per_hour <= validated_params['price_max']
                )
            
            # Get total count before pagination
            total = query.count()
            
            # Apply pagination
            page = validated_params.get('page', 1)
            per_page = validated_params.get('per_page', 20)
            offset = (page - 1) * per_page
            
            venues = query.offset(offset).limit(per_page).all()
            
            # Calculate average ratings and review counts
            result = []
            for venue in venues:
                venue_data = venue.to_dict()
                
                # Get average rating
                avg_rating = db.session.query(func.avg(Review.rating)).filter(
                    Review.facility_id == venue.id
                ).scalar()
                venue_data['avg_rating'] = float(avg_rating) if avg_rating else 0
                
                # Get review count
                review_count = db.session.query(func.count(Review.id)).filter(
                    Review.facility_id == venue.id
                ).scalar()
                venue_data['review_count'] = review_count or 0
                
                result.append(venue_data)
            
            return {
                'venues': result,
                'total': total,
                'page': page,
                'per_page': per_page,
                'pages': (total + per_page - 1) // per_page
            }
            
        except Exception as e:
            print(f"Error searching venues: {e}")
            return {'venues': [], 'total': 0, 'page': 1, 'per_page': 20, 'pages': 0}
    
    @staticmethod
    def get_venue_details(venue_id):
        """Get detailed venue information"""
        try:
            venue = Facility.query.filter(
                and_(Facility.id == venue_id, Facility.status == 'approved')
            ).first()
            
            if not venue:
                return None
            
            # Get venue data
            venue_data = venue.to_dict()
            
            # Get courts
            courts = Court.query.filter(
                and_(Court.facility_id == venue_id, Court.is_active == True)
            ).all()
            venue_data['courts'] = [court.to_dict() for court in courts]
            
            # Get amenities
            amenities = db.session.query(Amenity).join(FacilityAmenity).filter(
                FacilityAmenity.facility_id == venue_id
            ).all()
            venue_data['amenities'] = [amenity.to_dict() for amenity in amenities]
            
            # Get average rating
            avg_rating = db.session.query(func.avg(Review.rating)).filter(
                Review.facility_id == venue_id
            ).scalar()
            venue_data['avg_rating'] = float(avg_rating) if avg_rating else 0
            
            # Get review count
            review_count = db.session.query(func.count(Review.id)).filter(
                Review.facility_id == venue_id
            ).scalar()
            venue_data['review_count'] = review_count or 0
            
            # Get total bookings
            total_bookings = db.session.query(func.count(Court.id)).join(Booking).filter(
                Court.facility_id == venue_id
            ).scalar()
            venue_data['total_bookings'] = total_bookings or 0
            
            return venue_data
            
        except Exception as e:
            print(f"Error getting venue details: {e}")
            return None
    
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
