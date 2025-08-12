from flask import request, jsonify
from app.venues import bp
from app.models import Facility, Court, Review, Amenity, FacilityAmenity
from app import db
from sqlalchemy import func, and_
from app.utils import paginate_query, success_response, error_response

# Venue routes
@bp.route('/', methods=['GET'])
def search_venues():
    """Search and filter venues"""
    try:
        # Get query parameters
        name = request.args.get('name')
        location = request.args.get('location')
        sport_type = request.args.get('sport_type')
        price_min = request.args.get('price_min', type=float)
        price_max = request.args.get('price_max', type=float)
        rating_min = request.args.get('rating_min', type=int)
        page = request.args.get('page', 1, type=int)
        # Handle both 'limit' and 'per_page' parameters for frontend compatibility
        per_page = request.args.get('limit', request.args.get('per_page', 20, type=int), type=int)
        
        # Build base query for approved facilities
        query = Facility.query.filter(Facility.status == 'approved')
        
        # Apply filters
        if name:
            query = query.filter(Facility.name.ilike(f'%{name}%'))
        
        if location:
            query = query.filter(
                Facility.address.ilike(f'%{location}%') | 
                Facility.short_location.ilike(f'%{location}%')
            )
        
        if sport_type:
            query = query.join(Court).filter(Court.sport_type.ilike(f'%{sport_type}%'))
        
        if price_min is not None:
            query = query.join(Court).filter(Court.price_per_hour >= price_min)
        
        if price_max is not None:
            query = query.join(Court).filter(Court.price_per_hour <= price_max)
        
        # Get facilities with their courts and basic info
        facilities = query.distinct().all()
        
        # Filter by rating if specified
        if rating_min:
            facilities = [
                f for f in facilities 
                if f.average_rating and f.average_rating >= rating_min
            ]
        
        # Prepare response data
        venues_data = []
        for facility in facilities:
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
            
            # Get price range
            prices = [float(court.price_per_hour) for court in facility.courts.filter_by(is_active=True).all()]
            price_range = {
                'min': min(prices) if prices else 0,
                'max': max(prices) if prices else 0
            }
            
            venue_data = {
                'id': facility.id,
                'name': facility.name,
                'description': facility.description,
                'address': facility.address,
                'short_location': facility.short_location,
                'contact_phone': facility.contact_phone,
                'contact_email': facility.contact_email,
                'open_hours': facility.open_hours,
                'featured': facility.featured,
                'average_rating': round(avg_rating, 1),
                'total_reviews': total_reviews,
                'sports': sports,
                'price_range': price_range,
                'created_at': facility.created_at.isoformat() if facility.created_at else None
            }
            venues_data.append(venue_data)
        
        # Apply pagination
        total = len(venues_data)
        start = (page - 1) * per_page
        end = start + per_page
        paginated_venues = venues_data[start:end]
        
        return jsonify({
            'venues': paginated_venues,
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': total,
                'pages': (total + per_page - 1) // per_page
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': 'Failed to fetch venues', 'details': str(e)}), 500

@bp.route('/<int:venue_id>', methods=['GET'])
def get_venue_details(venue_id):
    """Get detailed venue information"""
    try:
        facility = Facility.query.filter_by(
            id=venue_id, 
            status='approved'
        ).first()
        
        if not facility:
            return error_response('Venue not found', 404)
        
        # Get average rating and total reviews
        avg_rating = 0
        total_reviews = 0
        if facility.reviews.count() > 0:
            avg_rating = facility.reviews.with_entities(
                func.avg(Review.rating)
            ).scalar() or 0
            total_reviews = facility.reviews.count()
        
        # Get courts with details
        courts = []
        for court in facility.courts.filter_by(is_active=True).all():
            court_data = {
                'id': court.id,
                'name': court.name,
                'sport_type': court.sport_type,
                'price_per_hour': float(court.price_per_hour),
                'description': court.description,
                'court_number': court.court_number,
                'is_active': court.is_active
            }
            courts.append(court_data)
        
        # Get amenities
        amenities = []
        for fa in facility.amenities.all():
            amenity_data = {
                'id': fa.amenity.id,
                'name': fa.amenity.name,
                'description': fa.amenity.description,
                'icon': fa.amenity.icon
            }
            amenities.append(amenity_data)
        
        # Get recent reviews
        recent_reviews = []
        for review in facility.reviews.order_by(Review.created_at.desc()).limit(5).all():
            review_data = {
                'id': review.id,
                'rating': review.rating,
                'comment': review.comment,
                'created_at': review.created_at.isoformat() if review.created_at else None,
                'user': {
                    'name': review.user.full_name,
                    'avatar': review.user.avatar_url
                }
            }
            recent_reviews.append(review_data)
        
        venue_details = {
            'id': facility.id,
            'name': facility.name,
            'description': facility.description,
            'address': facility.address,
            'short_location': facility.short_location,
            'contact_phone': facility.contact_phone,
            'contact_email': facility.contact_email,
            'open_hours': facility.open_hours,
            'featured': facility.featured,
            'average_rating': round(avg_rating, 1),
            'total_reviews': total_reviews,
            'courts': courts,
            'amenities': amenities,
            'recent_reviews': recent_reviews,
            'created_at': facility.created_at.isoformat() if facility.created_at else None
        }
        
        return success_response(venue_details)
        
    except Exception as e:
        return error_response(f'Failed to get venue details: {str(e)}', 500)
