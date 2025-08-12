"""
Search routes for QuickCourt backend.
"""

from flask import request, jsonify
from app.search import bp
from app.models import Facility, Court, Review, Amenity, FacilityAmenity, Booking
from app import db
from sqlalchemy import func, and_, or_
from app.utils import success_response, error_response

@bp.route('/facilities', methods=['GET'])
def search_facilities_route():
    """Search and filter facilities with advanced options"""
    try:
        # Get query parameters
        query = request.args.get('q', '')  # General search query
        location = request.args.get('location', '')
        sport_type = request.args.get('sport_type', '')
        price_min = request.args.get('price_min', type=float)
        price_max = request.args.get('price_max', type=float)
        rating_min = request.args.get('rating_min', type=int)
        amenities = request.args.getlist('amenities[]')  # Multiple amenities
        featured = request.args.get('featured', type=bool)
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        sort_by = request.args.get('sort_by', 'rating')  # rating, price, name
        sort_order = request.args.get('sort_order', 'desc')  # asc, desc
        
        # Build base query for approved facilities
        base_query = Facility.query.filter(Facility.status == 'approved')
        
        # Apply text search
        if query:
            base_query = base_query.filter(
                or_(
                    Facility.name.ilike(f'%{query}%'),
                    Facility.description.ilike(f'%{query}%'),
                    Facility.address.ilike(f'%{query}%')
                )
            )
        
        # Apply location filter
        if location:
            base_query = base_query.filter(
                or_(
                    Facility.address.ilike(f'%{location}%'),
                    Facility.short_location.ilike(f'%{location}%')
                )
            )
        
        # Apply sport type filter
        if sport_type:
            base_query = base_query.join(Court).filter(
                Court.sport_type.ilike(f'%{sport_type}%')
            )
        
        # Apply price filter
        if price_min is not None or price_max is not None:
            base_query = base_query.join(Court)
            if price_min is not None:
                base_query = base_query.filter(Court.price_per_hour >= price_min)
            if price_max is not None:
                base_query = base_query.filter(Court.price_per_hour <= price_max)
        
        # Apply featured filter
        if featured is not None:
            base_query = base_query.filter(Facility.featured == featured)
        
        # Apply amenities filter
        if amenities:
            base_query = base_query.join(FacilityAmenity).join(Amenity).filter(
                Amenity.name.in_(amenities)
            )
        
        # Get facilities with their basic info
        facilities = base_query.distinct().all()
        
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
            
            # Get amenities
            facility_amenities = [
                {
                    'id': fa.amenity.id,
                    'name': fa.amenity.name,
                    'icon': fa.amenity.icon
                }
                for fa in facility.amenities.all()
            ]
            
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
                'amenities': facility_amenities,
                'created_at': facility.created_at.isoformat() if facility.created_at else None
            }
            venues_data.append(venue_data)
        
        # Apply sorting
        if sort_by == 'rating':
            venues_data.sort(key=lambda x: x['average_rating'], reverse=(sort_order == 'desc'))
        elif sort_by == 'price':
            venues_data.sort(key=lambda x: x['price_range']['min'], reverse=(sort_order == 'desc'))
        elif sort_by == 'name':
            venues_data.sort(key=lambda x: x['name'].lower(), reverse=(sort_order == 'desc'))
        
        # Apply pagination
        total = len(venues_data)
        start = (page - 1) * per_page
        end = start + per_page
        paginated_venues = venues_data[start:end]
        
        return success_response({
            'venues': paginated_venues,
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': total,
                'pages': (total + per_page - 1) // per_page
            },
            'filters': {
                'query': query,
                'location': location,
                'sport_type': sport_type,
                'price_min': price_min,
                'price_max': price_max,
                'rating_min': rating_min,
                'amenities': amenities,
                'featured': featured
            }
        })
        
    except Exception as e:
        return error_response(f'Failed to search facilities: {str(e)}', 500)

@bp.route('/popular-sports', methods=['GET'])
def popular_sports_route():
    """Get popular sports based on booking count"""
    try:
        # Get sports with most bookings
        popular_sports = db.session.query(
            Court.sport_type,
            func.count(Booking.id).label('booking_count'),
            func.avg(Court.price_per_hour).label('avg_price'),
            func.count(func.distinct(Facility.id)).label('facility_count')
        ).join(Facility).outerjoin(Booking).filter(
            Facility.status == 'approved'
        ).group_by(Court.sport_type).order_by(
            func.count(Booking.id).desc()
        ).limit(10).all()
        
        sports_data = [
            {
                'sport': sport.sport_type,
                'booking_count': sport.booking_count or 0,
                'average_price': round(float(sport.avg_price or 0), 2),
                'facility_count': sport.facility_count or 0
            }
            for sport in popular_sports
        ]
        
        return success_response({
            'sports': sports_data
        })
        
    except Exception as e:
        return error_response(f'Failed to get popular sports: {str(e)}', 500)

@bp.route('/popular-locations', methods=['GET'])
def popular_locations_route():
    """Get popular locations based on facility count and bookings"""
    try:
        # Get locations with most facilities and bookings
        popular_locations = db.session.query(
            Facility.short_location,
            func.count(func.distinct(Facility.id)).label('facility_count'),
            func.count(Booking.id).label('booking_count')
        ).outerjoin(Court).outerjoin(Booking).filter(
            Facility.status == 'approved',
            Facility.short_location.isnot(None)
        ).group_by(Facility.short_location).order_by(
            func.count(func.distinct(Facility.id)).desc()
        ).limit(10).all()
        
        locations_data = [
            {
                'location': location.short_location,
                'facility_count': location.facility_count or 0,
                'booking_count': location.booking_count or 0
            }
            for location in popular_locations
        ]
        
        return success_response({
            'locations': locations_data
        })
        
    except Exception as e:
        return error_response(f'Failed to get popular locations: {str(e)}', 500)

@bp.route('/facility/<int:facility_id>/stats', methods=['GET'])
def facility_stats_route(facility_id):
    """Get statistics for a specific facility"""
    try:
        facility = Facility.query.filter_by(
            id=facility_id, 
            status='approved'
        ).first()
        
        if not facility:
            return error_response('Facility not found', 404)
        
        # Get booking statistics
        total_bookings = facility.courts.join(Booking).count()
        upcoming_bookings = facility.courts.join(Booking).filter(
            Booking.start_time > func.now()
        ).count()
        
        # Get revenue statistics
        total_revenue = db.session.query(
            func.sum(Booking.total_price)
        ).join(Court).filter(
            Court.facility_id == facility_id
        ).scalar() or 0
        
        # Get sport distribution
        sport_distribution = db.session.query(
            Court.sport_type,
            func.count(Booking.id).label('booking_count')
        ).outerjoin(Booking).filter(
            Court.facility_id == facility_id
        ).group_by(Court.sport_type).all()
        
        stats = {
            'total_bookings': total_bookings,
            'upcoming_bookings': upcoming_bookings,
            'total_revenue': float(total_revenue),
            'sport_distribution': [
                {
                    'sport': sport.sport_type,
                    'booking_count': sport.booking_count or 0
                }
                for sport in sport_distribution
            ]
        }
        
        return success_response(stats)
        
    except Exception as e:
        return error_response(f'Failed to get facility stats: {str(e)}', 500)

@bp.route('/suggestions', methods=['GET'])
def search_suggestions_route():
    """Get search suggestions for autocomplete"""
    try:
        query = request.args.get('q', '')
        
        if not query or len(query) < 2:
            return success_response({'suggestions': []})
        
        # Get facility name suggestions
        facility_suggestions = Facility.query.filter(
            Facility.name.ilike(f'%{query}%'),
            Facility.status == 'approved'
        ).limit(5).all()
        
        # Get location suggestions
        location_suggestions = Facility.query.filter(
            Facility.short_location.ilike(f'%{query}%'),
            Facility.status == 'approved'
        ).limit(5).all()
        
        # Get sport suggestions
        sport_suggestions = Court.query.filter(
            Court.sport_type.ilike(f'%{query}%')
        ).limit(5).all()
        
        suggestions = []
        
        # Add facility names
        for facility in facility_suggestions:
            suggestions.append({
                'type': 'facility',
                'text': facility.name,
                'id': facility.id
            })
        
        # Add locations
        for location in location_suggestions:
            if location.short_location not in [s['text'] for s in suggestions]:
                suggestions.append({
                    'type': 'location',
                    'text': location.short_location,
                    'id': location.id
                })
        
        # Add sports
        for sport in sport_suggestions:
            if sport.sport_type not in [s['text'] for s in suggestions]:
                suggestions.append({
                    'type': 'sport',
                    'text': sport.sport_type,
                    'id': sport.id
                })
        
        return success_response({
            'suggestions': suggestions[:10]  # Limit to 10 suggestions
        })
        
    except Exception as e:
        return error_response(f'Failed to get search suggestions: {str(e)}', 500)
