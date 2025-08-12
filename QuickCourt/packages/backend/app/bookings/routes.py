from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.bookings import bp
from app.models import Booking, Court, Facility, User, BookingStatus
from app import db
from datetime import datetime, timedelta
from sqlalchemy import and_, or_
from app.controllers.booking_controller import BookingController

def check_booking_conflict(court_id, start_time, end_time, exclude_booking_id=None):
    """Check if there's a time conflict for a court booking"""
    query = Booking.query.filter(
        and_(
            Booking.court_id == court_id,
            Booking.status != BookingStatus.CANCELLED,
            or_(
                and_(Booking.start_time < end_time, Booking.end_time > start_time)
            )
        )
    )
    
    if exclude_booking_id:
        query = query.filter(Booking.id != exclude_booking_id)
    
    return query.first() is not None

@bp.route('/', methods=['POST'])
@jwt_required()
def create_booking():
    """Create a new booking"""
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['court_id', 'start_time', 'end_time']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'{field} is required'}), 400
        
        # Parse datetime strings
        try:
            start_time = datetime.fromisoformat(data['start_time'].replace('Z', '+00:00'))
            end_time = datetime.fromisoformat(data['end_time'].replace('Z', '+00:00'))
        except ValueError:
            return jsonify({'error': 'Invalid datetime format. Use ISO format.'}), 400
        
        # Validate time logic
        if start_time >= end_time:
            return jsonify({'error': 'Start time must be before end time'}), 400
        
        if start_time < datetime.utcnow():
            return jsonify({'error': 'Cannot book in the past'}), 400
        
        # Check if court exists and is active
        court = Court.query.get(data['court_id'])
        if not court:
            return jsonify({'error': 'Court not found'}), 404
        
        if not court.is_active:
            return jsonify({'error': 'Court is not available for booking'}), 400
        
        # Check if facility is approved
        facility = Facility.query.get(court.facility_id)
        if not facility or facility.status.value != 'approved':
            return jsonify({'error': 'Facility is not available for booking'}), 400
        
        # Check for booking conflicts
        if check_booking_conflict(court.id, start_time, end_time):
            return jsonify({'error': 'Time slot is not available'}), 409
        
        # Calculate duration and total price
        duration = (end_time - start_time).total_seconds() / 3600  # hours
        total_price = court.price_per_hour * duration
        
        # Create booking
        booking = Booking(
            user_id=current_user_id,
            court_id=court.id,
            start_time=start_time,
            end_time=end_time,
            total_price=total_price,
            notes=data.get('notes'),
            payment_status='pending'
        )
        
        db.session.add(booking)
        db.session.commit()
        
        # Get full booking details for response
        booking_dict = booking.to_dict()
        booking_dict['court'] = court.to_dict()
        booking_dict['facility'] = facility.to_dict()
        
        return jsonify({
            'message': 'Booking created successfully',
            'booking': booking_dict
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to create booking', 'details': str(e)}), 500

@bp.route('/', methods=['GET'])
@jwt_required()
def get_user_bookings():
    """Get all bookings for the current user"""
    try:
        current_user_id = get_jwt_identity()
        
        # Query parameters
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        status = request.args.get('status', '')
        upcoming = request.args.get('upcoming', 'false').lower() == 'true'
        
        # Base query
        query = Booking.query.filter_by(user_id=current_user_id)
        
        # Apply status filter
        if status:
            try:
                booking_status = BookingStatus(status)
                query = query.filter_by(status=booking_status)
            except ValueError:
                return jsonify({'error': 'Invalid status'}), 400
        
        # Apply upcoming filter
        if upcoming:
            query = query.filter(Booking.start_time > datetime.utcnow())
        
        # Order by start time (newest first)
        query = query.order_by(Booking.start_time.desc())
        
        # Paginate results
        bookings = query.paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        # Prepare response data
        bookings_data = []
        for booking in bookings.items:
            booking_dict = booking.to_dict()
            
            # Get court and facility information
            court = Court.query.get(booking.court_id)
            if court:
                facility = Facility.query.get(court.facility_id)
                booking_dict['court'] = court.to_dict()
                booking_dict['facility'] = facility.to_dict() if facility else None
            
            bookings_data.append(booking_dict)
        
        return jsonify({
            'bookings': bookings_data,
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': bookings.total,
                'pages': bookings.pages,
                'has_next': bookings.has_next,
                'has_prev': bookings.has_prev
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': 'Failed to get bookings', 'details': str(e)}), 500

@bp.route('/<int:booking_id>', methods=['GET'])
@jwt_required()
def get_booking(booking_id):
    """Get a specific booking by ID"""
    try:
        current_user_id = get_jwt_identity()
        booking = Booking.query.get_or_404(booking_id)
        
        # Check if user owns this booking or is admin
        if booking.user_id != current_user_id:
            user = User.query.get(current_user_id)
            if not user or user.role.value != 'admin':
                return jsonify({'error': 'Access denied'}), 403
        
        booking_dict = booking.to_dict()
        
        # Get court and facility information
        court = Court.query.get(booking.court_id)
        if court:
            facility = Facility.query.get(court.facility_id)
            booking_dict['court'] = court.to_dict()
            booking_dict['facility'] = facility.to_dict() if facility else None
        
        return jsonify({'booking': booking_dict}), 200
        
    except Exception as e:
        return jsonify({'error': 'Failed to get booking', 'details': str(e)}), 500

@bp.route('/<int:booking_id>', methods=['PUT'])
@jwt_required()
def update_booking(booking_id):
    """Update a booking (only notes for now)"""
    try:
        current_user_id = get_jwt_identity()
        booking = Booking.query.get_or_404(booking_id)
        
        # Check if user owns this booking
        if booking.user_id != current_user_id:
            return jsonify({'error': 'You can only update your own bookings'}), 403
        
        # Only allow updates if booking is confirmed
        if booking.status != BookingStatus.CONFIRMED:
            return jsonify({'error': 'Cannot update non-confirmed bookings'}), 400
        
        data = request.get_json()
        
        # Only allow updating notes
        if 'notes' in data:
            booking.notes = data['notes']
            db.session.commit()
        
        return jsonify({
            'message': 'Booking updated successfully',
            'booking': booking.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to update booking', 'details': str(e)}), 500

@bp.route('/<int:booking_id>/cancel', methods=['POST'])
@jwt_required()
def cancel_booking(booking_id):
    """Cancel a booking"""
    try:
        current_user_id = get_jwt_identity()
        booking = Booking.query.get_or_404(booking_id)
        
        # Check if user owns this booking
        if booking.user_id != current_user_id:
            return jsonify({'error': 'You can only cancel your own bookings'}), 403
        
        # Check if booking can be cancelled
        if booking.status != BookingStatus.CONFIRMED:
            return jsonify({'error': 'Only confirmed bookings can be cancelled'}), 400
        
        # Check if booking is in the future
        if booking.start_time <= datetime.utcnow():
            return jsonify({'error': 'Cannot cancel past or ongoing bookings'}), 400
        
        # Cancel booking
        booking.status = BookingStatus.CANCELLED
        db.session.commit()
        
        return jsonify({
            'message': 'Booking cancelled successfully',
            'booking': booking.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to cancel booking', 'details': str(e)}), 500

@bp.route('/<int:booking_id>/complete', methods=['POST'])
@jwt_required()
def complete_booking(booking_id):
    """Mark a booking as completed (admin or facility owner only)"""
    try:
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        booking = Booking.query.get_or_404(booking_id)
        
        # Check permissions
        if user.role.value == 'admin':
            # Admin can complete any booking
            pass
        elif user.role.value == 'owner':
            # Facility owner can complete bookings at their facilities
            court = Court.query.get(booking.court_id)
            if not court or court.facility.owner_id != current_user_id:
                return jsonify({'error': 'Access denied'}), 403
        else:
            return jsonify({'error': 'Access denied'}), 403
        
        # Check if booking can be completed
        if booking.status != BookingStatus.CONFIRMED:
            return jsonify({'error': 'Only confirmed bookings can be completed'}), 400
        
        # Complete booking
        booking.status = BookingStatus.COMPLETED
        db.session.commit()
        
        return jsonify({
            'message': 'Booking marked as completed',
            'booking': booking.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to complete booking', 'details': str(e)}), 500

@bp.route('/availability/<int:court_id>', methods=['GET'])
def get_court_availability(court_id):
    """Get availability for a specific court on a specific date"""
    try:
        date_str = request.args.get('date')
        if not date_str:
            return jsonify({'error': 'Date parameter is required'}), 400
        
        try:
            target_date = datetime.strptime(date_str, '%Y-%m-%d').date()
        except ValueError:
            return jsonify({'error': 'Invalid date format. Use YYYY-MM-DD'}), 400
        
        # Get court
        court = Court.query.get_or_404(court_id)
        if not court.is_active:
            return jsonify({'error': 'Court is not available'}), 400
        
        # Get facility
        facility = Facility.query.get(court.facility_id)
        if not facility or facility.status.value != 'approved':
            return jsonify({'error': 'Facility is not available'}), 400
        
        # Get all bookings for this court on the target date
        start_of_day = datetime.combine(target_date, datetime.min.time())
        end_of_day = datetime.combine(target_date, datetime.max.time())
        
        bookings = Booking.query.filter(
            and_(
                Booking.court_id == court_id,
                Booking.status != BookingStatus.CANCELLED,
                Booking.start_time >= start_of_day,
                Booking.start_time < end_of_day
            )
        ).all()
        
        # Generate time slots (assuming 1-hour slots from 6 AM to 10 PM)
        time_slots = []
        start_hour = 6
        end_hour = 22
        
        for hour in range(start_hour, end_hour):
            slot_start = datetime.combine(target_date, datetime.min.time()) + timedelta(hours=hour)
            slot_end = slot_start + timedelta(hours=1)
            
            # Check if slot is available
            is_available = True
            for booking in bookings:
                if (slot_start < booking.end_time and slot_end > booking.start_time):
                    is_available = False
                    break
            
            time_slots.append({
                'time': slot_start.strftime('%H:%M'),
                'available': is_available,
                'price': float(court.price_per_hour)
            })
        
        return jsonify({
            'court': court.to_dict(),
            'facility': facility.to_dict(),
            'date': date_str,
            'time_slots': time_slots
        }), 200
        
    except Exception as e:
        return jsonify({'error': 'Failed to get availability', 'details': str(e)}), 500
