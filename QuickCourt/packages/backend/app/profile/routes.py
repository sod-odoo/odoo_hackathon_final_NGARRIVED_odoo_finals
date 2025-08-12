from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.profile import bp
from app.models import User, Booking
from app import db
from app.utils import success_response, error_response

@bp.route('/', methods=['GET'])
@jwt_required()
def get_profile():
    """Get current user profile"""
    try:
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        
        if not user:
            return error_response('User not found', 404)
        
        return success_response({
            'user': user.to_dict()
        })
        
    except Exception as e:
        return error_response(f'Failed to get profile: {str(e)}', 500)

@bp.route('/', methods=['PATCH'])
@jwt_required()
def update_profile():
    """Update current user profile"""
    try:
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        
        if not user:
            return error_response('User not found', 404)
        
        data = request.get_json()
        
        # Update allowed fields
        if 'full_name' in data:
            user.full_name = data['full_name']
        
        if 'avatar_url' in data:
            user.avatar_url = data['avatar_url']
        
        db.session.commit()
        
        return success_response({
            'message': 'Profile updated successfully',
            'user': user.to_dict()
        })
        
    except Exception as e:
        db.session.rollback()
        return error_response(f'Failed to update profile: {str(e)}', 500)

@bp.route('/bookings', methods=['GET'])
@jwt_required()
def get_profile_bookings():
    """Get current user's bookings"""
    try:
        current_user_id = get_jwt_identity()
        
        # Get query parameters
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        status = request.args.get('status')  # upcoming, past, all
        
        # Build query
        query = Booking.query.filter_by(user_id=current_user_id)
        
        # Apply status filter
        if status == 'upcoming':
            from datetime import datetime
            query = query.filter(Booking.start_time > datetime.utcnow())
        elif status == 'past':
            from datetime import datetime
            query = query.filter(Booking.start_time <= datetime.utcnow())
        
        # Order by start time (upcoming first, then past)
        query = query.order_by(Booking.start_time.desc())
        
        # Apply pagination
        total = query.count()
        bookings = query.offset((page - 1) * per_page).limit(per_page).all()
        
        # Prepare response data
        bookings_data = []
        for booking in bookings:
            booking_data = {
                'id': booking.id,
                'court_name': booking.court.name,
                'facility_name': booking.court.facility.name,
                'sport_type': booking.court.sport_type,
                'start_time': booking.start_time.isoformat() if booking.start_time else None,
                'end_time': booking.end_time.isoformat() if booking.end_time else None,
                'total_price': float(booking.total_price) if booking.total_price else 0,
                'status': booking.status,
                'payment_status': booking.payment_status,
                'notes': booking.notes,
                'created_at': booking.created_at.isoformat() if booking.created_at else None
            }
            bookings_data.append(booking_data)
        
        return success_response({
            'bookings': bookings_data,
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': total,
                'pages': (total + per_page - 1) // per_page
            }
        })
        
    except Exception as e:
        return error_response(f'Failed to get profile bookings: {str(e)}', 500)
