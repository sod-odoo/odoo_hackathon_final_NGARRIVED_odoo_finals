"""
Utility functions and decorators for QuickCourt backend.
"""

import re
from functools import wraps
from flask import request, jsonify
from flask_jwt_extended import get_jwt_identity, verify_jwt_in_request
from app.models import User, UserRole

def validate_email(email):
    """Validate email format."""
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

def validate_phone(phone):
    """Validate phone number format."""
    # Remove all non-digit characters
    digits = re.sub(r'\D', '', phone)
    # Check if it's a valid length (7-15 digits)
    return 7 <= len(digits) <= 15



def sanitize_input(text):
    """Basic input sanitization."""
    if not text:
        return text
    
    # Remove potentially dangerous characters
    dangerous_chars = ['<', '>', '"', "'", '&']
    for char in dangerous_chars:
        text = text.replace(char, '')
    
    return text.strip()

def paginate_query(query, page, per_page):
    """Paginate a SQLAlchemy query."""
    page = max(1, page)
    per_page = min(100, max(1, per_page))  # Limit per_page to 100
    
    total = query.count()
    items = query.offset((page - 1) * per_page).limit(per_page).all()
    
    return {
        'items': items,
        'pagination': {
            'page': page,
            'per_page': per_page,
            'total': total,
            'pages': (total + per_page - 1) // per_page,
            'has_next': page * per_page < total,
            'has_prev': page > 1
        }
    }

def format_datetime(dt):
    """Format datetime for API responses."""
    if dt:
        return dt.isoformat()
    return None

def validate_json_request():
    """Decorator to validate JSON request."""
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            if not request.is_json:
                return jsonify({'error': 'Content-Type must be application/json'}), 400
            return f(*args, **kwargs)
        return decorated_function
    return decorator

def role_required(required_role):
    """Decorator to check if user has required role."""
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            verify_jwt_in_request()
            current_user_id = get_jwt_identity()
            user = User.query.get(current_user_id)
            
            if not user:
                return jsonify({'error': 'User not found'}), 404
            
            if user.role != required_role:
                return jsonify({'error': 'Insufficient permissions'}), 403
            
            return f(*args, **kwargs)
        return decorated_function
    return decorator

def admin_required(f):
    """Decorator to check if user is admin."""
    return role_required(UserRole.ADMIN.value)(f)

def owner_required(f):
    """Decorator to check if user is facility owner."""
    return role_required(UserRole.OWNER.value)(f)

def user_required(f):
    """Decorator to check if user is authenticated."""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        verify_jwt_in_request()
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        if user.is_banned:
            return jsonify({'error': 'Account is banned'}), 403
        
        return f(*args, **kwargs)
    return decorated_function

def handle_validation_error(error):
    """Handle validation errors and return appropriate response."""
    if hasattr(error, 'messages'):
        return jsonify({'error': 'Validation failed', 'details': error.messages}), 400
    return jsonify({'error': 'Validation failed', 'message': str(error)}), 400

def success_response(data=None, message="Success", status_code=200):
    """Create a standardized success response."""
    response = {
        'success': True,
        'message': message
    }
    if data is not None:
        response['data'] = data
    
    return jsonify(response), status_code

def error_response(message="Error occurred", status_code=400, details=None):
    """Create a standardized error response."""
    response = {
        'success': False,
        'error': message
    }
    if details:
        response['details'] = details
    
    return jsonify(response), status_code
