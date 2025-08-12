from flask import request, jsonify
from app.home import bp
from app.models import Facility, Court, Review, Booking
from app import db
from sqlalchemy import func, desc
from app.utils import success_response, error_response

@bp.route('/data', methods=['GET'])
def get_home_data():
    """Get home page data including featured venues and popular sports"""
    try:
        # Get featured facilities
        featured_facilities = Facility.query.filter_by(
            status='approved',
            featured=True
        ).limit(4).all()
        
        # Get popular sports based on booking count
        popular_sports = db.session.query(
            Court.sport_type,
            func.count(Booking.id).label('booking_count')
        ).join(Booking).group_by(Court.sport_type).order_by(
            desc('booking_count')
        ).limit(6).all()
        
        # Prepare featured facilities data
        featured_data = []
        for facility in featured_facilities:
            # Get average rating
            avg_rating = 0
            total_reviews = 0
            if facility.reviews.count() > 0:
                avg_rating = facility.reviews.with_entities(
                    func.avg(Review.rating)
                ).scalar() or 0
                total_reviews = facility.reviews.count()
            
            # Get sports available
            sports = [court.sport_type for court in facility.courts.filter_by(is_active=True).all()]
            sports = list(set(sports))  # Remove duplicates
            
            facility_data = {
                'id': facility.id,
                'name': facility.name,
                'description': facility.description,
                'address': facility.address,
                'short_location': facility.short_location,
                'average_rating': round(avg_rating, 1),
                'total_reviews': total_reviews,
                'sports': sports,
                'featured': facility.featured
            }
            featured_data.append(facility_data)
        
        # Prepare popular sports data
        sports_data = [
            {
                'sport': sport.sport_type,
                'booking_count': sport.booking_count
            }
            for sport in popular_sports
        ]
        
        return success_response({
            'featured_venues': featured_data,
            'popular_sports': sports_data
        })
        
    except Exception as e:
        return error_response(f'Failed to get home data: {str(e)}', 500)

@bp.route('/popular-venues', methods=['GET'])
def get_popular_venues():
    """Get popular venues based on booking count and ratings"""
    try:
        # Get venues with highest average ratings and most bookings
        popular_venues = db.session.query(
            Facility,
            func.avg(Review.rating).label('avg_rating'),
            func.count(Review.id).label('review_count'),
            func.count(Booking.id).label('booking_count')
        ).outerjoin(Review).outerjoin(Court).outerjoin(Booking).filter(
            Facility.status == 'approved'
        ).group_by(Facility.id).order_by(
            desc('avg_rating'),
            desc('booking_count')
        ).limit(8).all()
        
        venues_data = []
        for venue, avg_rating, review_count, booking_count in popular_venues:
            # Get sports available
            sports = [court.sport_type for court in venue.courts.filter_by(is_active=True).all()]
            sports = list(set(sports))  # Remove duplicates
            
            venue_data = {
                'id': venue.id,
                'name': venue.name,
                'description': venue.description,
                'address': venue.address,
                'short_location': venue.short_location,
                'average_rating': round(avg_rating or 0, 1),
                'total_reviews': review_count or 0,
                'total_bookings': booking_count or 0,
                'sports': sports,
                'featured': venue.featured
            }
            venues_data.append(venue_data)
        
        return success_response({
            'venues': venues_data
        })
        
    except Exception as e:
        return error_response(f'Failed to get popular venues: {str(e)}', 500)

@bp.route('/popular-sports', methods=['GET'])
def get_popular_sports():
    """Get popular sports based on booking count"""
    try:
        # Get sports with most bookings
        popular_sports = db.session.query(
            Court.sport_type,
            func.count(Booking.id).label('booking_count'),
            func.avg(Court.price_per_hour).label('avg_price')
        ).join(Booking).group_by(Court.sport_type).order_by(
            desc('booking_count')
        ).limit(10).all()
        
        sports_data = [
            {
                'sport': sport.sport_type,
                'booking_count': sport.booking_count,
                'average_price': round(float(sport.avg_price or 0), 2)
            }
            for sport in popular_sports
        ]
        
        return success_response({
            'sports': sports_data
        })
        
    except Exception as e:
        return error_response(f'Failed to get popular sports: {str(e)}', 500)
