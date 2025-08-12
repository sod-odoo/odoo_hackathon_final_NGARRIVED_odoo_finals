from functools import wraps
from flask import request, jsonify
from flask_jwt_extended import get_jwt_identity, verify_jwt_in_request
from app.models import User
from app.utils.exceptions import UnauthorizedError

def owner_required(fn):
    """Decorator to ensure user has facility_owner role"""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        verify_jwt_in_request()
        owner_id = get_jwt_identity()
        
        # Check if user exists and has correct role
        user = User.query.get(owner_id)
        if not user or user.role != 'facility_owner':
            return jsonify({
                "status": "error",
                "message": "Access denied. Facility owner role required."
            }), 403
        
        return fn(*args, **kwargs)
    return wrapper

def verified_owner_required(fn):
    """Decorator to ensure user has facility_owner role and is email verified"""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        verify_jwt_in_request()
        owner_id = get_jwt_identity()
        
        # Check if user exists, has correct role, and is verified
        user = User.query.get(owner_id)
        if not user or user.role != 'facility_owner':
            return jsonify({
                "status": "error",
                "message": "Access denied. Facility owner role required."
            }), 403
        
        if not user.is_email_verified:
            return jsonify({
                "status": "error",
                "message": "Email verification required. Please verify your email before accessing this resource."
            }), 403
        
        return fn(*args, **kwargs)
    return wrapper

def admin_required(fn):
    """Decorator to ensure user has admin role"""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        verify_jwt_in_request()
        admin_id = get_jwt_identity()
        
        # Check if user exists and has admin role
        user = User.query.get(admin_id)
        if not user or user.role != 'admin':
            return jsonify({
                "status": "error",
                "message": "Access denied. Admin role required."
            }), 403
        
        return fn(*args, **kwargs)
    return wrapper

def verified_user_required(fn):
    """Decorator to ensure user is email verified"""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        verify_jwt_in_request()
        user_id = get_jwt_identity()
        
        # Check if user exists and is verified
        user = User.query.get(user_id)
        if not user:
            return jsonify({
                "status": "error",
                "message": "User not found."
            }), 404
        
        if not user.is_email_verified:
            return jsonify({
                "status": "error",
                "message": "Email verification required. Please verify your email before accessing this resource."
            }), 403
        
        return fn(*args, **kwargs)
    return wrapper

def role_required(allowed_roles):
    """Decorator to ensure user has one of the allowed roles"""
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            verify_jwt_in_request()
            user_id = get_jwt_identity()
            
            # Check if user exists and has allowed role
            user = User.query.get(user_id)
            if not user or user.role not in allowed_roles:
                return jsonify({
                    "status": "error",
                    "message": f"Access denied. Required roles: {', '.join(allowed_roles)}"
                }), 403
            
            return fn(*args, **kwargs)
        return wrapper
    return decorator

def facility_owner_or_admin_required(fn):
    """Decorator to ensure user has either facility_owner or admin role"""
    return role_required(['facility_owner', 'admin'])(fn)

def any_verified_user_required(fn):
    """Decorator to ensure user is any verified user (user, facility_owner, or admin)"""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        verify_jwt_in_request()
        user_id = get_jwt_identity()
        
        # Check if user exists and is verified
        user = User.query.get(user_id)
        if not user:
            return jsonify({
                "status": "error",
                "message": "User not found."
            }), 404
        
        if not user.is_email_verified:
            return jsonify({
                "status": "error",
                "message": "Email verification required. Please verify your email before accessing this resource."
            }), 403
        
        return fn(*args, **kwargs)
    return wrapper
