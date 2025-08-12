from flask import request, jsonify
from flask_jwt_extended import create_access_token, create_refresh_token, jwt_required, get_jwt_identity
from app.services.auth_service import AuthService
from app.schemas.auth import UserRegistrationSchema, UserLoginSchema

class AuthController:
    """Controller for authentication operations"""
    
    @staticmethod
    def register():
        """User registration endpoint"""
        try:
            data = request.get_json()
            
            # Register user
            success, result = AuthService.register_user(data)
            
            if not success:
                return jsonify({
                    'status': 'error',
                    'message': result
                }), 400
            
            user = result
            
            # Create tokens for immediate login
            access_token = create_access_token(identity=user.id)
            refresh_token = create_refresh_token(identity=user.id)
            
            return jsonify({
                'status': 'success',
                'message': 'User registered successfully and logged in.',
                'data': {
                    'user': user.to_dict(),
                    'access_token': access_token,
                    'refresh_token': refresh_token
                }
            }), 201
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Registration failed',
                'details': str(e)
            }), 500
    
    @staticmethod
    def login():
        """User login endpoint"""
        try:
            data = request.get_json()
            
            # Validate input
            schema = UserLoginSchema()
            validated_data = schema.load(data)
            
            # Authenticate user
            success, result = AuthService.authenticate_user(
                validated_data['email'],
                validated_data['password']
            )
            
            if not success:
                return jsonify({
                    'status': 'error',
                    'message': result
                }), 401
            
            user = result
            
            # Create tokens
            access_token = create_access_token(identity=user.id)
            refresh_token = create_refresh_token(identity=user.id)
            
            return jsonify({
                'status': 'success',
                'message': 'Login successful',
                'data': {
                    'user': user.to_dict(),
                    'access_token': access_token,
                    'refresh_token': refresh_token
                }
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Login failed',
                'details': str(e)
            }), 500
    
    @staticmethod
    def refresh():
        """Refresh access token"""
        try:
            current_user_id = get_jwt_identity()
            user = AuthService.get_user_by_id(current_user_id)
            
            if not user:
                return jsonify({
                    'status': 'error',
                    'message': 'User not found'
                }), 404
            
            # Create new access token
            access_token = create_access_token(identity=user.id)
            
            return jsonify({
                'status': 'success',
                'message': 'Token refreshed successfully',
                'data': {
                    'access_token': access_token
                }
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Token refresh failed',
                'details': str(e)
            }), 500
    
    @staticmethod
    def logout():
        """User logout endpoint"""
        try:
            # In a real application, you might want to blacklist the token
            # For now, we'll just return a success message
            return jsonify({
                'status': 'success',
                'message': 'Logout successful'
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Logout failed',
                'details': str(e)
            }), 500
    
    @staticmethod
    def get_profile():
        """Get user profile"""
        try:
            current_user_id = get_jwt_identity()
            user = AuthService.get_user_by_id(current_user_id)
            
            if not user:
                return jsonify({
                    'status': 'error',
                    'message': 'User not found'
                }), 404
            
            return jsonify({
                'status': 'success',
                'data': {
                    'user': user.to_dict()
                }
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Failed to get profile',
                'details': str(e)
            }), 500
    
    @staticmethod
    def update_profile():
        """Update user profile"""
        try:
            current_user_id = get_jwt_identity()
            user = AuthService.get_user_by_id(current_user_id)
            
            if not user:
                return jsonify({
                    'status': 'error',
                    'message': 'User not found'
                }), 404
            
            data = request.get_json()
            
            # Update user profile
            success, message = AuthService.update_user_profile(user, data)
            
            if not success:
                return jsonify({
                    'status': 'error',
                    'message': message
                }), 400
            
            return jsonify({
                'status': 'success',
                'message': 'Profile updated successfully',
                'data': {
                    'user': user.to_dict()
                }
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Profile update failed',
                'details': str(e)
            }), 500
    
    @staticmethod
    def change_password():
        """Change user password"""
        try:
            current_user_id = get_jwt_identity()
            user = AuthService.get_user_by_id(current_user_id)
            
            if not user:
                return jsonify({
                    'status': 'error',
                    'message': 'User not found'
                }), 404
            
            data = request.get_json()
            
            # Change password
            success, message = AuthService.change_user_password(
                user, 
                data.get('current_password'), 
                data.get('new_password')
            )
            
            if not success:
                return jsonify({
                    'status': 'error',
                    'message': message
                }), 400
            
            return jsonify({
                'status': 'success',
                'message': 'Password changed successfully'
            }), 200
            
        except Exception as e:
            return jsonify({
                'status': 'error',
                'message': 'Password change failed',
                'details': str(e)
            }), 500
