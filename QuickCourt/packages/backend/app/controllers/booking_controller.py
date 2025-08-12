from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.services.booking_service import BookingService

class BookingController:
    """Controller for booking operations"""
    
    @staticmethod
    @jwt_required()
    def create_booking():
        """Create a new booking"""
        try:
            current_user_id = get_jwt_identity()
            data = request.get_json()
            
            # Create booking
            success, result = BookingService.create_booking(current_user_id, data)
            
            if not success:
                return jsonify({
                    'status': 'error',
                    'message': result
                }), 400
            
            booking = result
            
            # Automatically complete payment for now
            payment_success, payment_message = BookingService.simulate_payment(booking.id)
            
            if not payment_success:
                # If payment fails, update booking status
                from app import db
                booking.payment_status = 'failed'
                db.session.commit()
                
                return jsonify({
                    'status': 'error',
                    'message': 'Payment failed. Please try again.',
                    'data': {
                        'booking': booking.to_dict(),
                        'payment_status': 'failed'
                    }
                }), 400
            
            return jsonify({
                'status': 'success',
                'message': 'Booking created successfully (payment automatically completed)',
                'data': {
                    'booking': booking.to_dict(),
                    'payment_status': 'completed'
                }
            }), 201
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Failed to create booking',
                'details': str(e)
            }), 500
    
    @staticmethod
    @jwt_required()
    def get_user_bookings():
        """Get all bookings for the current user"""
        try:
            current_user_id = get_jwt_identity()
            
            # Get pagination parameters
            page = request.args.get('page', 1, type=int)
            per_page = request.args.get('per_page', 20, type=int)
            
            result = BookingService.get_user_bookings(current_user_id, page, per_page)
            
            return jsonify({
                'status': 'success',
                'message': 'User bookings retrieved successfully',
                'data': result
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Failed to get user bookings',
                'details': str(e)
            }), 500
    
    @staticmethod
    @jwt_required()
    def get_booking_details(booking_id):
        """Get detailed booking information"""
        try:
            current_user_id = get_jwt_identity()
            
            booking_details = BookingService.get_booking_details(current_user_id, booking_id)
            
            if not booking_details:
                return jsonify({
                    'status': 'error',
                    'message': 'Booking not found'
                }), 404
            
            return jsonify({
                'status': 'success',
                'message': 'Booking details retrieved successfully',
                'data': booking_details
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Failed to get booking details',
                'details': str(e)
            }), 500
    
    @staticmethod
    @jwt_required()
    def cancel_booking(booking_id):
        """Cancel a user's booking"""
        try:
            current_user_id = get_jwt_identity()
            data = request.get_json() or {}
            
            success, message = BookingService.cancel_booking(current_user_id, booking_id, data)
            
            if not success:
                return jsonify({
                    'status': 'error',
                    'message': message
                }), 400
            
            return jsonify({
                'status': 'success',
                'message': message
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Failed to cancel booking',
                'details': str(e)
            }), 500
