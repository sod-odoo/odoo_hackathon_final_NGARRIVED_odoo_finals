from flask import Flask, request, jsonify, session, redirect, url_for
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
import jwt
import datetime
import os
import json
import requests
from functools import wraps
from dotenv import load_dotenv
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail, Email, To, Content, HtmlContent
import sqlite3

# Load environment variables
load_dotenv()

app = Flask(__name__)
app.config.from_object('config.DevelopmentConfig')

# Enable CORS for frontend
CORS(app, supports_credentials=True)

# Initialize database
db = SQLAlchemy(app)

# Import models
from models import *

# Google OAuth Configuration
GOOGLE_CLIENT_ID = app.config.get('GOOGLE_CLIENT_ID')
GOOGLE_CLIENT_SECRET = app.config.get('GOOGLE_CLIENT_SECRET')
GOOGLE_REDIRECT_URI = app.config.get('GOOGLE_REDIRECT_URI')

# SendGrid Configuration
SENDGRID_API_KEY = app.config.get('SENDGRID_API_KEY')
SENDGRID_FROM_EMAIL = app.config.get('SENDGRID_FROM_EMAIL')
SENDGRID_FROM_NAME = app.config.get('SENDGRID_FROM_NAME')

# JWT Token decorator
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'message': 'Token is missing'}), 401
        
        try:
            token = token.split(' ')[1]  # Remove 'Bearer ' prefix
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=['HS256'])
            current_user = User.query.get(data['user_id'])
            if not current_user:
                return jsonify({'message': 'Invalid token'}), 401
        except:
            return jsonify({'message': 'Invalid token'}), 401
        
        return f(current_user, *args, **kwargs)
    return decorated

# Admin decorator
def admin_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'message': 'Token is missing'}), 401
        
        try:
            token = token.split(' ')[1]
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=['HS256'])
            current_user = User.query.get(data['user_id'])
            if not current_user or current_user.role != 'admin':
                return jsonify({'message': 'Admin access required'}), 403
        except:
            return jsonify({'message': 'Invalid token'}), 401
        
        return f(current_user, *args, **kwargs)
    return decorated

# Email service
def send_email(to_email, subject, html_content):
    if not SENDGRID_API_KEY:
        print(f"Email would be sent to {to_email}: {subject}")
        return True
    
    try:
        message = Mail(
            from_email=Email(SENDGRID_FROM_EMAIL, SENDGRID_FROM_NAME),
            to_emails=To(to_email),
            subject=subject,
            html_content=HtmlContent(html_content)
        )
        
        sg = SendGridAPIClient(api_key=SENDGRID_API_KEY)
        response = sg.send(message)
        return response.status_code == 202
    except Exception as e:
        print(f"SendGrid error: {e}")
        return False

# Admin logging
def log_admin_action(admin_id, action, target_type=None, target_id=None, details=None):
    try:
        log = AdminLog(
            admin_id=admin_id,
            action=action,
            target_type=target_type,
            target_id=target_id,
            details=details,
            ip_address=request.remote_addr,
            user_agent=request.headers.get('User-Agent', '')
        )
        db.session.add(log)
        db.session.commit()
    except Exception as e:
        print(f"Error logging admin action: {e}")

# Authentication Routes
@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'message': 'Email already registered'}), 400
    
    # Create user
    new_user = User(
        email=data['email'],
        full_name=data['full_name'],
        role=data.get('role', 'user'),
        avatar=data.get('avatar'),
        phone=data.get('phone'),
        address=data.get('address')
    )
    
    if 'password' in data:
        new_user.set_password(data['password'])
    
    db.session.add(new_user)
    db.session.commit()
    
    # Send welcome email
    welcome_html = f"""
    <h2>Welcome to QuickCourt, {new_user.full_name}!</h2>
    <p>Your account has been successfully created.</p>
    <p>You can now:</p>
    <ul>
        <li>Browse sports facilities</li>
        <li>Book courts</li>
        <li>Connect with other players</li>
    </ul>
    <p>Best regards,<br>QuickCourt Team</p>
    """
    send_email(new_user.email, "Welcome to QuickCourt!", welcome_html)
    
    return jsonify({'message': 'User registered successfully'}), 201

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(email=data['email']).first()
    
    if user and user.check_password(data['password']):
        if user.is_banned:
            return jsonify({'message': 'Account is banned'}), 403
        
        # Update login stats
        user.last_login = datetime.datetime.utcnow()
        user.login_count += 1
        db.session.commit()
        
        token = jwt.encode({
            'user_id': user.id,
            'email': user.email,
            'role': user.role,
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
        }, app.config['SECRET_KEY'])
        
        return jsonify({
            'token': token,
            'user': user.to_dict()
        })
    
    return jsonify({'message': 'Invalid credentials'}), 401

# Google OAuth Routes
@app.route('/api/auth/google/url', methods=['GET'])
def google_auth_url():
    """Get Google OAuth URL"""
    google_auth_url = f"https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id={GOOGLE_CLIENT_ID}&redirect_uri={GOOGLE_REDIRECT_URI}&scope=openid%20email%20profile"
    return jsonify({'auth_url': google_auth_url})

@app.route('/api/auth/google/callback', methods=['GET'])
def google_auth_callback():
    """Handle Google OAuth callback"""
    code = request.args.get('code')
    if not code:
        return jsonify({'message': 'Authorization code missing'}), 400
    
    try:
        # Exchange code for tokens
        token_url = "https://oauth2.googleapis.com/token"
        token_data = {
            'code': code,
            'client_id': GOOGLE_CLIENT_ID,
            'client_secret': GOOGLE_CLIENT_SECRET,
            'redirect_uri': GOOGLE_REDIRECT_URI,
            'grant_type': 'authorization_code'
        }
        
        response = requests.post(token_url, data=token_data)
        tokens = response.json()
        
        if 'error' in tokens:
            return jsonify({'message': 'Token exchange failed'}), 400
        
        # Get user info from Google
        user_info_url = "https://www.googleapis.com/oauth2/v2/userinfo"
        headers = {'Authorization': f"Bearer {tokens['access_token']}"}
        user_response = requests.get(user_info_url, headers=headers)
        user_info = user_response.json()
        
        # Check if user exists
        user = User.query.filter_by(google_id=user_info['id']).first()
        
        if not user:
            # Check if email exists
            user = User.query.filter_by(email=user_info['email']).first()
            if user:
                # Link Google account to existing user
                user.google_id = user_info['id']
                user.google_email = user_info['email']
            else:
                # Create new user
                user = User(
                    email=user_info['email'],
                    full_name=user_info['name'],
                    google_id=user_info['id'],
                    google_email=user_info['email'],
                    avatar=user_info.get('picture'),
                    is_verified=True
                )
                db.session.add(user)
        
        # Update login stats
        user.last_login = datetime.datetime.utcnow()
        user.login_count += 1
        db.session.commit()
        
        # Generate JWT token
        token = jwt.encode({
            'user_id': user.id,
            'email': user.email,
            'role': user.role,
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
        }, app.config['SECRET_KEY'])
        
        # Redirect to frontend with token
        frontend_url = f"http://localhost:3000/auth/callback?token={token}"
        return redirect(frontend_url)
        
    except Exception as e:
        print(f"Google OAuth error: {e}")
        return jsonify({'message': 'Authentication failed'}), 500

# User Routes
@app.route('/api/user/profile', methods=['GET'])
@token_required
def get_profile(current_user):
    return jsonify(current_user.to_dict())

@app.route('/api/user/profile', methods=['PUT'])
@token_required
def update_profile(current_user):
    data = request.get_json()
    
    # Update allowed fields
    allowed_fields = ['full_name', 'avatar', 'phone', 'address']
    for field in allowed_fields:
        if field in data:
            setattr(current_user, field, data[field])
    
    db.session.commit()
    return jsonify({'message': 'Profile updated successfully'})

# Enhanced Admin Routes
@app.route('/api/admin/dashboard', methods=['GET'])
@admin_required
def admin_dashboard(current_user):
    """Enhanced admin dashboard with comprehensive statistics"""
    
    # User statistics
    total_users = User.query.filter_by(role='user').count()
    total_owners = User.query.filter_by(role='facility_owner').count()
    total_admins = User.query.filter_by(role='admin').count()
    banned_users = User.query.filter_by(is_banned=True).count()
    unverified_users = User.query.filter_by(is_verified=False).count()
    
    # Facility statistics
    total_facilities = Facility.query.count()
    pending_facilities = Facility.query.filter_by(status='pending').count()
    approved_facilities = Facility.query.filter_by(status='approved').count()
    rejected_facilities = Facility.query.filter_by(status='rejected').count()
    
    # Booking statistics
    total_bookings = Booking.query.count()
    confirmed_bookings = Booking.query.filter_by(status='confirmed').count()
    completed_bookings = Booking.query.filter_by(status='completed').count()
    cancelled_bookings = Booking.query.filter_by(status='cancelled').count()
    
    # Revenue statistics (simulated)
    total_revenue = db.session.query(db.func.sum(Booking.total_price)).filter_by(status='completed').scalar() or 0
    monthly_revenue = db.session.query(db.func.sum(Booking.total_price)).filter(
        Booking.status == 'completed',
        Booking.created_at >= datetime.datetime.utcnow() - datetime.timedelta(days=30)
    ).scalar() or 0
    
    # Recent activity
    recent_users = User.query.order_by(User.created_at.desc()).limit(5).all()
    recent_facilities = Facility.query.order_by(Facility.created_at.desc()).limit(5).all()
    recent_bookings = Booking.query.order_by(Booking.created_at.desc()).limit(5).all()
    
    # System health
    system_health = {
        'database_size': 'Healthy',
        'api_response_time': 'Good',
        'error_rate': 'Low',
        'active_sessions': 'Normal'
    }
    
    return jsonify({
        'user_stats': {
            'total_users': total_users,
            'total_owners': total_owners,
            'total_admins': total_admins,
            'banned_users': banned_users,
            'unverified_users': unverified_users
        },
        'facility_stats': {
            'total_facilities': total_facilities,
            'pending_facilities': pending_facilities,
            'approved_facilities': approved_facilities,
            'rejected_facilities': rejected_facilities
        },
        'booking_stats': {
            'total_bookings': total_bookings,
            'confirmed_bookings': confirmed_bookings,
            'completed_bookings': completed_bookings,
            'cancelled_bookings': cancelled_bookings
        },
        'revenue_stats': {
            'total_revenue': total_revenue,
            'monthly_revenue': monthly_revenue
        },
        'recent_activity': {
            'users': [user.to_dict() for user in recent_users],
            'facilities': [facility.to_dict() for facility in recent_facilities],
            'bookings': [booking.to_dict() for booking in recent_bookings]
        },
        'system_health': system_health
    })

@app.route('/api/admin/users', methods=['GET'])
@admin_required
def get_users(current_user):
    """Get all users with pagination and filtering"""
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 25, type=int)
    role = request.args.get('role')
    status = request.args.get('status')
    search = request.args.get('search')
    
    query = User.query
    
    if role:
        query = query.filter_by(role=role)
    if status:
        if status == 'banned':
            query = query.filter_by(is_banned=True)
        elif status == 'unverified':
            query = query.filter_by(is_verified=False)
    if search:
        query = query.filter(
            db.or_(
                User.full_name.contains(search),
                User.email.contains(search)
            )
        )
    
    users = query.paginate(page=page, per_page=per_page, error_out=False)
    
    return jsonify({
        'users': [user.to_dict() for user in users.items],
        'total': users.total,
        'pages': users.pages,
        'current_page': page,
        'per_page': per_page
    })

@app.route('/api/admin/users/<int:user_id>', methods=['GET'])
@admin_required
def get_user_details(current_user, user_id):
    """Get detailed user information"""
    user = User.query.get_or_404(user_id)
    
    # Get user's bookings
    bookings = Booking.query.filter_by(user_id=user_id).order_by(Booking.created_at.desc()).limit(10).all()
    
    # Get user's reviews
    reviews = Review.query.filter_by(user_id=user_id).order_by(Review.created_at.desc()).limit(10).all()
    
    # Get user's facilities (if owner)
    facilities = []
    if user.role == 'facility_owner':
        facilities = Facility.query.filter_by(owner_id=user_id).all()
    
    return jsonify({
        'user': user.to_dict(),
        'bookings': [booking.to_dict() for booking in bookings],
        'reviews': [review.to_dict() for review in reviews],
        'facilities': [facility.to_dict() for facility in facilities]
    })

@app.route('/api/admin/users/<int:user_id>/ban', methods=['PUT'])
@admin_required
def ban_user(current_user, user_id):
    """Ban a user"""
    user = User.query.get_or_404(user_id)
    
    if user.role == 'admin':
        return jsonify({'message': 'Cannot ban admin users'}), 400
    
    user.is_banned = True
    db.session.commit()
    
    # Log admin action
    log_admin_action(current_user.id, 'ban_user', 'user', user_id, f'User {user.email} banned')
    
    # Send notification email
    ban_html = f"""
    <h2>Account Suspended</h2>
    <p>Dear {user.full_name},</p>
    <p>Your QuickCourt account has been suspended due to violations of our terms of service.</p>
    <p>If you believe this is an error, please contact our support team.</p>
    <p>Best regards,<br>QuickCourt Team</p>
    """
    send_email(user.email, "Account Suspended - QuickCourt", ban_html)
    
    return jsonify({'message': 'User banned successfully'})

@app.route('/api/admin/users/<int:user_id>/unban', methods=['PUT'])
@admin_required
def unban_user(current_user, user_id):
    """Unban a user"""
    user = User.query.get_or_404(user_id)
    user.is_banned = False
    db.session.commit()
    
    # Log admin action
    log_admin_action(current_user.id, 'unban_user', 'user', user_id, f'User {user.email} unbanned')
    
    # Send notification email
    unban_html = f"""
    <h2>Account Restored</h2>
    <p>Dear {user.full_name},</p>
    <p>Your QuickCourt account has been restored. You can now access all features again.</p>
    <p>Welcome back!</p>
    <p>Best regards,<br>QuickCourt Team</p>
    """
    send_email(user.email, "Account Restored - QuickCourt", unban_html)
    
    return jsonify({'message': 'User unbanned successfully'})

@app.route('/api/admin/facilities/pending', methods=['GET'])
@admin_required
def get_pending_facilities(current_user):
    """Get pending facility approvals"""
    facilities = Facility.query.filter_by(status='pending').all()
    
    return jsonify([facility.to_dict() for facility in facilities])

@app.route('/api/admin/facilities/<int:facility_id>/approve', methods=['PUT'])
@admin_required
def approve_facility(current_user, facility_id):
    """Approve a facility"""
    facility = Facility.query.get_or_404(facility_id)
    facility.status = 'approved'
    facility.is_approved = True
    facility.approval_date = datetime.datetime.utcnow()
    facility.approval_admin_id = current_user.id
    db.session.commit()
    
    # Log admin action
    log_admin_action(current_user.id, 'approve_facility', 'facility', facility_id, f'Facility {facility.name} approved')
    
    # Send notification email to facility owner
    owner = User.query.get(facility.owner_id)
    if owner:
        approve_html = f"""
        <h2>Facility Approved!</h2>
        <p>Dear {owner.full_name},</p>
        <p>Congratulations! Your facility "{facility.name}" has been approved.</p>
        <p>You can now start accepting bookings and managing your courts.</p>
        <p>Best regards,<br>QuickCourt Team</p>
        """
        send_email(owner.email, f"Facility Approved: {facility.name}", approve_html)
    
    return jsonify({'message': 'Facility approved successfully'})

@app.route('/api/admin/facilities/<int:facility_id>/reject', methods=['PUT'])
@admin_required
def reject_facility(current_user, facility_id):
    """Reject a facility"""
    data = request.get_json()
    facility = Facility.query.get_or_404(facility_id)
    
    facility.status = 'rejected'
    db.session.commit()
    
    # Log admin action
    log_admin_action(current_user.id, 'reject_facility', 'facility', facility_id, f'Facility {facility.name} rejected')
    
    # Send notification email to facility owner
    owner = User.query.get(facility.owner_id)
    if owner:
        reject_html = f"""
        <h2>Facility Application Update</h2>
        <p>Dear {owner.full_name},</p>
        <p>We regret to inform you that your facility "{facility.name}" application has not been approved.</p>
        <p>Reason: {data.get('reason', 'Does not meet our requirements')}</p>
        <p>You may submit a new application with the necessary improvements.</p>
        <p>Best regards,<br>QuickCourt Team</p>
        """
        send_email(owner.email, f"Facility Application Update: {facility.name}", reject_html)
    
    return jsonify({'message': 'Facility rejected successfully'})

@app.route('/api/admin/system/settings', methods=['GET'])
@admin_required
def get_system_settings(current_user):
    """Get system settings"""
    settings = SystemSettings.query.all()
    return jsonify([setting.to_dict() for setting in settings])

@app.route('/api/admin/system/settings', methods=['PUT'])
@admin_required
def update_system_settings(current_user):
    """Update system settings"""
    data = request.get_json()
    
    for key, value in data.items():
        setting = SystemSettings.query.get(key)
        if setting:
            setting.value = value
        else:
            setting = SystemSettings(key=key, value=value, description=f'Setting for {key}')
            db.session.add(setting)
    
    db.session.commit()
    
    # Log admin action
    log_admin_action(current_user.id, 'update_system_settings', 'system', None, f'Updated settings: {list(data.keys())}')
    
    return jsonify({'message': 'System settings updated successfully'})

@app.route('/api/admin/logs', methods=['GET'])
@admin_required
def get_admin_logs(current_user):
    """Get admin action logs"""
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 50, type=int)
    
    logs = AdminLog.query.order_by(AdminLog.created_at.desc()).paginate(
        page=page, per_page=per_page, error_out=False
    )
    
    return jsonify({
        'logs': [log.to_dict() for log in logs.items],
        'total': logs.total,
        'pages': logs.pages,
        'current_page': page
    })

# Facility Routes
@app.route('/api/facilities', methods=['GET'])
def get_facilities():
    """Get facilities with enhanced filtering"""
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    sport_type = request.args.get('sport_type')
    price_min = request.args.get('price_min', type=float)
    price_max = request.args.get('price_max', type=float)
    city = request.args.get('city')
    rating_min = request.args.get('rating_min', type=float)
    
    query = Facility.query.filter_by(status='approved')
    
    if sport_type:
        query = query.join(Court).filter(Court.sport_type == sport_type)
    if price_min is not None:
        query = query.join(Court).filter(Court.price_per_hour >= price_min)
    if price_max is not None:
        query = query.join(Court).filter(Court.price_per_hour <= price_max)
    if city:
        query = query.filter(Facility.city.ilike(f'%{city}%'))
    
    facilities = query.paginate(page=page, per_page=per_page, error_out=False)
    
    result = []
    for facility in facilities.items:
        # Get minimum price from courts
        min_price = db.session.query(db.func.min(Court.price_per_hour)).filter_by(facility_id=facility.id).scalar()
        
        # Get average rating
        avg_rating = db.session.query(db.func.avg(Review.rating)).filter_by(facility_id=facility.id).scalar()
        
        # Filter by rating if specified
        if rating_min and avg_rating and avg_rating < rating_min:
            continue
        
        result.append({
            **facility.to_dict(),
            'min_price': min_price or 0,
            'avg_rating': round(avg_rating, 1) if avg_rating else 0,
            'sport_types': [court.sport_type for court in facility.courts],
            'total_courts': len(facility.courts)
        })
    
    return jsonify({
        'facilities': result,
        'total': facilities.total,
        'pages': facilities.pages,
        'current_page': page
    })

# Initialize database and create admin user
def init_db():
    with app.app_context():
        db.create_all()
        
        # Create admin user if not exists
        admin_user = User.query.filter_by(role='admin').first()
        if not admin_user:
            admin_user = User(
                email='admin@quickcourt.com',
                full_name='Admin User',
                role='admin',
                is_verified=True
            )
            admin_user.set_password('admin123')
            db.session.add(admin_user)
            db.session.commit()
            print("Admin user created: admin@quickcourt.com / admin123")
        
        # Create default system settings
        default_settings = [
            {'key': 'site_name', 'value': 'QuickCourt', 'description': 'Website name'},
            {'key': 'maintenance_mode', 'value': 'false', 'description': 'Maintenance mode'},
            {'key': 'max_booking_days', 'value': '30', 'description': 'Maximum days in advance for booking'},
            {'key': 'cancellation_hours', 'value': '24', 'description': 'Hours before booking to allow cancellation'}
        ]
        
        for setting_data in default_settings:
            setting = SystemSettings.query.get(setting_data['key'])
            if not setting:
                setting = SystemSettings(**setting_data)
                db.session.add(setting)
        
        db.session.commit()
        print("Default system settings created")

if __name__ == '__main__':
    init_db()
    app.run(debug=True, host='0.0.0.0', port=5000)
