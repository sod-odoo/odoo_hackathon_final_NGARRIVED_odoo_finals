from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import User
from app.schemas.auth import ProfileUpdateSchema
from app.services.booking_service import BookingService
from app import db

class ProfileController:
    """Controller for user profile operations"""
    
    @staticmethod
    @jwt_required()
    def get_profile():
        """Get current user profile"""
        try:
            current_user_id = get_jwt_identity()
            user = User.query.get(current_user_id)
            
            if not user:
                return jsonify({
                    'status': 'error',
                    'message': 'User not found'
                }), 404
            
            return jsonify({
                'status': 'success',
                'message': 'Profile retrieved successfully',
                'data': user.to_dict()
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Failed to get profile',
                'details': str(e)
            }), 500
    
    @staticmethod
    @jwt_required()
    def update_profile():
        """Update current user profile"""
        try:
            current_user_id = get_jwt_identity()
            user = User.query.get(current_user_id)
            
            if not user:
                return jsonify({
                    'status': 'error',
                    'message': 'User not found'
                }), 404
            
            data = request.get_json()
            
            # Validate input data
            schema = ProfileUpdateSchema()
            validated_data = schema.load(data)
            
            # Update allowed fields
            if 'full_name' in validated_data:
                user.full_name = validated_data['full_name']
            
            if 'avatar_url' in validated_data:
                user.avatar_url = validated_data['avatar_url']
            
            db.session.commit()
            
            return jsonify({
                'status': 'success',
                'message': 'Profile updated successfully',
                'data': user.to_dict()
            }), 200
            
        except Exception as e:
            db.session.rollback()
            return jsonify({
                'status': 'error',
                'message': 'Failed to update profile',
                'details': str(e)
            }), 500
    
    @staticmethod
    @jwt_required()
    def get_profile_bookings():
        """Get user's bookings (same as /bookings/my)"""
        try:
            current_user_id = get_jwt_identity()
            
            # Get pagination parameters
            page = request.args.get('page', 1, type=int)
            per_page = request.args.get('per_page', 20, type=int)
            
            result = BookingService.get_user_bookings(current_user_id, page, per_page)
            
            return jsonify({
                'status': 'success',
                'message': 'Profile bookings retrieved successfully',
                'data': result
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Failed to get profile bookings',
                'details': str(e)
            }), 500
