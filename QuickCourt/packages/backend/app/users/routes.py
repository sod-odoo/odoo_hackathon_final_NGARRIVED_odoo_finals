from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.users import bp
from app.models import User, UserRole
from app import db

@bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():
    """Get current user profile"""
    try:
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        return jsonify({
            'user': user.to_dict()
        }), 200
        
    except Exception as e:
        return jsonify({'error': 'Failed to get user profile', 'details': str(e)}), 500

@bp.route('/me', methods=['PUT'])
@jwt_required()
def update_current_user():
    """Update current user profile"""
    try:
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        data = request.get_json()
        
        # Update allowed fields
        allowed_fields = ['full_name', 'avatar_url']
        
        for field in allowed_fields:
            if field in data:
                setattr(user, field, data[field])
        
        db.session.commit()
        
        return jsonify({
            'message': 'Profile updated successfully',
            'user': user.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to update profile', 'details': str(e)}), 500

@bp.route('/me/facilities', methods=['GET'])
@jwt_required()
def get_user_facilities():
    """Get facilities owned by current user (facility owners only)"""
    try:
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        if user.role != UserRole.OWNER:
            return jsonify({'error': 'Only facility owners can access this endpoint'}), 403
        
        # Get user's facilities
        facilities = user.facilities.all()
        facilities_data = [facility.to_dict() for facility in facilities]
        
        return jsonify({
            'facilities': facilities_data
        }), 200
        
    except Exception as e:
        return jsonify({'error': 'Failed to get user facilities', 'details': str(e)}), 500
