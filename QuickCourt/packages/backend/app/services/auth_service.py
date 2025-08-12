from app.models import User, UserRole
from app.schemas.auth import UserRegistrationSchema, UserLoginSchema
from app import db

class AuthService:
    """Service class for authentication operations"""
    
    @staticmethod
    def register_user(data):
        """Register a new user"""
        try:
            # Validate input data
            schema = UserRegistrationSchema()
            validated_data = schema.load(data)
            
            # Check if user already exists
            if User.query.filter_by(email=validated_data['email']).first():
                return False, "User with this email already exists"
            
            # Create new user with email already verified
            user = User(
                full_name=validated_data['full_name'],
                email=validated_data['email'],
                role=validated_data['role'],
                is_email_verified=True  # Set to true for direct activation
            )
            user.set_password(validated_data['password'])
            
            db.session.add(user)
            db.session.commit()
            
            return True, user
            
        except Exception as e:
            db.session.rollback()
            return False, f"Registration failed: {str(e)}"
    
    @staticmethod
    def authenticate_user(email, password):
        """Authenticate user with email and password"""
        try:
            user = User.query.filter_by(email=email).first()
            
            if not user:
                return False, "Invalid email or password"
            
            if not user.check_password(password):
                return False, "Invalid email or password"
            
            if not user.is_email_verified:
                return False, "Account not verified"
            
            if user.is_banned:
                return False, "Account is banned"
            
            return True, user
            
        except Exception as e:
            return False, f"Authentication failed: {str(e)}"
    
    @staticmethod
    def get_user_by_id(user_id):
        """Get user by ID"""
        try:
            return User.query.get(user_id)
        except Exception:
            return None
    
    @staticmethod
    def update_user_profile(user, data):
        """Update user profile"""
        try:
            if 'full_name' in data and data['full_name'].strip():
                user.full_name = data['full_name'].strip()
            
            if 'avatar_url' in data:
                user.avatar_url = data['avatar_url']
            
            db.session.commit()
            return True, "Profile updated successfully"
            
        except Exception as e:
            db.session.rollback()
            return False, f"Profile update failed: {str(e)}"
    
    @staticmethod
    def change_user_password(user, current_password, new_password):
        """Change user password"""
        try:
            if not user.check_password(current_password):
                return False, "Current password is incorrect"
            
            if not new_password or len(new_password) < 6:
                return False, "New password must be at least 6 characters long"
            
            user.set_password(new_password)
            db.session.commit()
            
            return True, "Password changed successfully"
            
        except Exception as e:
            db.session.rollback()
            return False, f"Password change failed: {str(e)}"
