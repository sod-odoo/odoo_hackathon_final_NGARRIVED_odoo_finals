from flask import Flask, request, jsonify, session
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
import jwt
import datetime
import os
from functools import wraps

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key-here'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///quickcourt.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Enable CORS for frontend
CORS(app, supports_credentials=True)

db = SQLAlchemy(app)

# Database Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    full_name = db.Column(db.String(100), nullable=False)
    role = db.Column(db.String(20), default='user')  # user, facility_owner, admin
    avatar = db.Column(db.String(255))
    is_verified = db.Column(db.Boolean, default=False)
    is_banned = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.datetime.utcnow)

class Facility(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text)
    address = db.Column(db.String(255), nullable=False)
    owner_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    is_approved = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.datetime.utcnow)
    
    # Relationships
    owner = db.relationship('User', backref='facilities')
    courts = db.relationship('Court', backref='facility', lazy=True)
    photos = db.relationship('FacilityPhoto', backref='facility', lazy=True)

class Court(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    sport_type = db.Column(db.String(50), nullable=False)
    price_per_hour = db.Column(db.Float, nullable=False)
    facility_id = db.Column(db.Integer, db.ForeignKey('facility.id'), nullable=False)
    operating_hours = db.Column(db.String(100))
    is_active = db.Column(db.Boolean, default=True)
    
    # Relationships
    bookings = db.relationship('Booking', backref='court', lazy=True)

class FacilityPhoto(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    facility_id = db.Column(db.Integer, db.ForeignKey('facility.id'), nullable=False)
    photo_url = db.Column(db.String(255), nullable=False)
    caption = db.Column(db.String(100))

class Booking(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    court_id = db.Column(db.Integer, db.ForeignKey('court.id'), nullable=False)
    date = db.Column(db.Date, nullable=False)
    start_time = db.Column(db.Time, nullable=False)
    end_time = db.Column(db.Time, nullable=False)
    total_price = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(20), default='confirmed')  # confirmed, cancelled, completed
    created_at = db.Column(db.DateTime, default=datetime.datetime.utcnow)
    
    # Relationships
    user = db.relationship('User', backref='bookings')

class Review(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    facility_id = db.Column(db.Integer, db.ForeignKey('facility.id'), nullable=False)
    rating = db.Column(db.Integer, nullable=False)
    comment = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.datetime.utcnow)
    
    # Relationships
    user = db.relationship('User', backref='reviews')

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

# Health Check
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'message': 'QuickCourt Backend is running!'})

# Authentication Routes
@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'message': 'Email already registered'}), 400
    
    hashed_password = generate_password_hash(data['password'])
    new_user = User(
        email=data['email'],
        password_hash=hashed_password,
        full_name=data['full_name'],
        role=data.get('role', 'user'),
        avatar=data.get('avatar')
    )
    
    db.session.add(new_user)
    db.session.commit()
    
    # For now, just return success (you can implement email OTP later)
    return jsonify({'message': 'User registered successfully. Please verify your email with OTP: 123456'}), 201

@app.route('/api/auth/verify-otp', methods=['POST'])
def verify_otp():
    data = request.get_json()
    email = data.get('email')
    otp_code = data.get('otp_code')
    
    if not email or not otp_code:
        return jsonify({'error': 'Email and OTP code are required'}), 400
    
    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({'error': 'User not found'}), 404
    
    # For now, accept any OTP (you can implement proper OTP validation later)
    # In a real app, you'd verify the OTP against a stored/emailed code
    user.is_verified = True
    db.session.commit()
    
    return jsonify({'message': 'Email verified successfully'}), 200

@app.route('/api/auth/google/url', methods=['GET'])
def get_google_oauth_url():
    # For now, return a placeholder URL
    # In production, this would generate the actual Google OAuth URL
    return jsonify({
        'auth_url': 'https://accounts.google.com/oauth/authorize?client_id=placeholder&redirect_uri=http://localhost:5000/api/auth/google/callback&scope=email profile'
    })

@app.route('/api/auth/google/callback', methods=['GET'])
def google_oauth_callback():
    # For now, return a placeholder response
    # In production, this would handle the actual OAuth callback
    return jsonify({
        'message': 'Google OAuth callback received',
        'token': 'placeholder_token'
    })

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(email=data['email']).first()
    
    if user and check_password_hash(user.password_hash, data['password']):
        if user.is_banned:
            return jsonify({'message': 'Account is banned'}), 403
        
        token = jwt.encode({
            'user_id': user.id,
            'email': user.email,
            'role': user.role,
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
        }, app.config['SECRET_KEY'])
        
        return jsonify({
            'token': token,
            'user': {
                'id': user.id,
                'email': user.email,
                'full_name': user.full_name,
                'role': user.role,
                'avatar': user.avatar
            }
        })
    
    return jsonify({'message': 'Invalid credentials'}), 401

# User Routes
@app.route('/api/user/profile', methods=['GET'])
@token_required
def get_profile(current_user):
    return jsonify({
        'id': current_user.id,
        'email': current_user.email,
        'full_name': current_user.full_name,
        'role': current_user.role,
        'avatar': current_user.avatar,
        'is_verified': current_user.is_verified
    })

@app.route('/api/user/profile', methods=['PUT'])
@token_required
def update_profile(current_user):
    data = request.get_json()
    
    if 'full_name' in data:
        current_user.full_name = data['full_name']
    if 'avatar' in data:
        current_user.avatar = data['avatar']
    
    db.session.commit()
    return jsonify({'message': 'Profile updated successfully'})

@app.route('/api/user/change-password', methods=['PUT'])
@token_required
def change_password(current_user):
    data = request.get_json()
    current_password = data.get('current_password')
    new_password = data.get('new_password')
    
    if not current_password or not new_password:
        return jsonify({'message': 'Current and new password are required'}), 400
    
    if not check_password_hash(current_user.password_hash, current_password):
        return jsonify({'message': 'Current password is incorrect'}), 400
    
    if len(new_password) < 6:
        return jsonify({'message': 'New password must be at least 6 characters long'}), 400
    
    current_user.password_hash = generate_password_hash(new_password)
    db.session.commit()
    
    return jsonify({'message': 'Password changed successfully'})

# Facility Routes
@app.route('/api/facilities', methods=['GET'])
def get_facilities():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    sport_type = request.args.get('sport_type')
    price_min = request.args.get('price_min', type=float)
    price_max = request.args.get('price_max', type=float)
    
    query = Facility.query.filter_by(is_approved=True)
    
    if sport_type:
        query = query.join(Court).filter(Court.sport_type == sport_type)
    if price_min is not None:
        query = query.join(Court).filter(Court.price_per_hour >= price_min)
    if price_max is not None:
        query = query.join(Court).filter(Court.price_per_hour <= price_max)
    
    facilities = query.paginate(page=page, per_page=per_page, error_out=False)
    
    result = []
    for facility in facilities.items:
        # Get minimum price from courts
        min_price = db.session.query(db.func.min(Court.price_per_hour)).filter_by(facility_id=facility.id).scalar()
        
        # Get average rating
        avg_rating = db.session.query(db.func.avg(Review.rating)).filter_by(facility_id=facility.id).scalar()
        
        result.append({
            'id': facility.id,
            'name': facility.name,
            'description': facility.description,
            'address': facility.address,
            'min_price': min_price or 0,
            'avg_rating': round(avg_rating, 1) if avg_rating else 0,
            'sport_types': [court.sport_type for court in facility.courts]
        })
    
    return jsonify({
        'facilities': result,
        'total': facilities.total,
        'pages': facilities.pages,
        'current_page': page
    })

@app.route('/api/facilities/<int:facility_id>', methods=['GET'])
def get_facility(facility_id):
    facility = Facility.query.get_or_404(facility_id)
    
    if not facility.is_approved:
        return jsonify({'message': 'Facility not found'}), 404
    
    # Get average rating
    avg_rating = db.session.query(db.func.avg(Review.rating)).filter_by(facility_id=facility.id).scalar()
    
    # Get reviews
    reviews = Review.query.filter_by(facility_id=facility.id).order_by(Review.created_at.desc()).limit(10).all()
    
    return jsonify({
        'id': facility.id,
        'name': facility.name,
        'description': facility.description,
        'address': facility.address,
        'avg_rating': round(avg_rating, 1) if avg_rating else 0,
        'courts': [{
            'id': court.id,
            'name': court.name,
            'sport_type': court.sport_type,
            'price_per_hour': court.price_per_hour,
            'operating_hours': court.operating_hours
        } for court in facility.courts],
        'photos': [{
            'id': photo.id,
            'url': photo.photo_url,
            'caption': photo.caption
        } for photo in facility.photos],
        'reviews': [{
            'id': review.id,
            'user_name': review.user.full_name,
            'rating': review.rating,
            'comment': review.comment,
            'created_at': review.created_at.isoformat()
        } for review in reviews]
    })

# Facility Owner Routes
@app.route('/api/facility-owner/facilities', methods=['POST'])
@token_required
def create_facility(current_user):
    if current_user.role != 'facility_owner':
        return jsonify({'message': 'Access denied'}), 403
    
    data = request.get_json()
    
    new_facility = Facility(
        name=data['name'],
        description=data['description'],
        address=data['address'],
        owner_id=current_user.id
    )
    
    db.session.add(new_facility)
    db.session.commit()
    
    return jsonify({'message': 'Facility created successfully', 'id': new_facility.id}), 201

@app.route('/api/facility-owner/facilities/<int:facility_id>/courts', methods=['POST'])
@token_required
def add_court(current_user, facility_id):
    if current_user.role != 'facility_owner':
        return jsonify({'message': 'Access denied'}), 403
    
    facility = Facility.query.get_or_404(facility_id)
    if facility.owner_id != current_user.id:
        return jsonify({'message': 'Access denied'}), 403
    
    data = request.get_json()
    
    new_court = Court(
        name=data['name'],
        sport_type=data['sport_type'],
        price_per_hour=data['price_per_hour'],
        facility_id=facility_id,
        operating_hours=data.get('operating_hours')
    )
    
    db.session.add(new_court)
    db.session.commit()
    
    return jsonify({'message': 'Court added successfully', 'id': new_court.id}), 201

@app.route('/api/facility-owner/dashboard', methods=['GET'])
@token_required
def facility_owner_dashboard(current_user):
    if current_user.role != 'facility_owner':
        return jsonify({'message': 'Access denied'}), 403
    
    # Get total bookings
    total_bookings = db.session.query(Booking).join(Court).join(Facility).filter(
        Facility.owner_id == current_user.id
    ).count()
    
    # Get active courts
    active_courts = db.session.query(Court).join(Facility).filter(
        Facility.owner_id == current_user.id,
        Court.is_active == True
    ).count()
    
    # Get earnings (simulated)
    earnings = db.session.query(db.func.sum(Booking.total_price)).join(Court).join(Facility).filter(
        Facility.owner_id == current_user.id,
        Booking.status == 'completed'
    ).scalar() or 0
    
    # Get upcoming bookings
    upcoming_bookings = db.session.query(Booking).join(Court).join(Facility).filter(
        Facility.owner_id == current_user.id,
        Booking.date >= datetime.date.today(),
        Booking.status == 'confirmed'
    ).order_by(Booking.date, Booking.start_time).limit(10).all()
    
    return jsonify({
        'total_bookings': total_bookings,
        'active_courts': active_courts,
        'earnings': earnings,
        'upcoming_bookings': [{
            'id': booking.id,
            'user_name': booking.user.full_name,
            'court_name': booking.court.name,
            'date': booking.date.isoformat(),
            'start_time': booking.start_time.isoformat(),
            'end_time': booking.end_time.isoformat(),
            'total_price': booking.total_price
        } for booking in upcoming_bookings]
    })

# Booking Routes
@app.route('/api/bookings', methods=['POST'])
@token_required
def create_booking(current_user):
    data = request.get_json()
    
    # Check if court is available
    existing_booking = Booking.query.filter_by(
        court_id=data['court_id'],
        date=data['date']
    ).filter(
        db.or_(
            db.and_(
                Booking.start_time <= data['start_time'],
                Booking.end_time > data['start_time']
            ),
            db.and_(
                Booking.start_time < data['end_time'],
                Booking.end_time >= data['end_time']
            )
        )
    ).first()
    
    if existing_booking:
        return jsonify({'message': 'Court is not available for selected time'}), 400
    
    # Calculate total price
    court = Court.query.get_or_404(data['court_id'])
    start_time = datetime.datetime.strptime(data['start_time'], '%H:%M').time()
    end_time = datetime.datetime.strptime(data['end_time'], '%H:%M').time()
    
    # Calculate hours difference
    start_dt = datetime.datetime.combine(datetime.date.today(), start_time)
    end_dt = datetime.datetime.combine(datetime.date.today(), end_time)
    hours = (end_dt - start_dt).total_seconds() / 3600
    
    total_price = court.price_per_hour * hours
    
    new_booking = Booking(
        user_id=current_user.id,
        court_id=data['court_id'],
        date=datetime.datetime.strptime(data['date'], '%Y-%m-%d').date(),
        start_time=start_time,
        end_time=end_time,
        total_price=total_price
    )
    
    db.session.add(new_booking)
    db.session.commit()
    
    return jsonify({
        'message': 'Booking created successfully',
        'id': new_booking.id,
        'total_price': total_price
    }), 201

@app.route('/api/bookings', methods=['GET'])
@token_required
def get_user_bookings(current_user):
    bookings = Booking.query.filter_by(user_id=current_user.id).order_by(Booking.date.desc()).all()
    
    return jsonify([{
        'id': booking.id,
        'facility_name': booking.court.facility.name,
        'court_name': booking.court.name,
        'sport_type': booking.court.sport_type,
        'date': booking.date.isoformat(),
        'start_time': booking.start_time.isoformat(),
        'end_time': booking.end_time.isoformat(),
        'total_price': booking.total_price,
        'status': booking.status
    } for booking in bookings])

@app.route('/api/bookings/<int:booking_id>/cancel', methods=['PUT'])
@token_required
def cancel_booking(current_user, booking_id):
    booking = Booking.query.get_or_404(booking_id)
    
    if booking.user_id != current_user.id:
        return jsonify({'message': 'Access denied'}), 403
    
    if booking.status != 'confirmed':
        return jsonify({'message': 'Booking cannot be cancelled'}), 400
    
    booking.status = 'cancelled'
    db.session.commit()
    
    return jsonify({'message': 'Booking cancelled successfully'})

# Admin Routes
@app.route('/api/admin/dashboard', methods=['GET'])
@token_required
def admin_dashboard(current_user):
    if current_user.role != 'admin':
        return jsonify({'message': 'Access denied'}), 403
    
    total_users = User.query.filter_by(role='user').count()
    total_owners = User.query.filter_by(role='facility_owner').count()
    total_bookings = Booking.query.count()
    total_courts = Court.query.count()
    
    return jsonify({
        'total_users': total_users,
        'total_owners': total_owners,
        'total_bookings': total_bookings,
        'total_courts': total_courts
    })

@app.route('/api/admin/facilities/pending', methods=['GET'])
@token_required
def get_pending_facilities(current_user):
    if current_user.role != 'admin':
        return jsonify({'message': 'Access denied'}), 403
    
    pending_facilities = Facility.query.filter_by(is_approved=False).all()
    
    return jsonify([{
        'id': facility.id,
        'name': facility.name,
        'description': facility.description,
        'address': facility.address,
        'owner_name': facility.owner.full_name,
        'owner_email': facility.owner.email,
        'created_at': facility.created_at.isoformat()
    } for facility in pending_facilities])

@app.route('/api/admin/facilities/<int:facility_id>/approve', methods=['PUT'])
@token_required
def approve_facility(current_user, facility_id):
    if current_user.role != 'admin':
        return jsonify({'message': 'Access denied'}), 403
    
    facility = Facility.query.get_or_404(facility_id)
    facility.is_approved = True
    db.session.commit()
    
    return jsonify({'message': 'Facility approved successfully'})

@app.route('/api/admin/facilities/<int:facility_id>/reject', methods=['PUT'])
@token_required
def reject_facility(current_user, facility_id):
    if current_user.role != 'admin':
        return jsonify({'message': 'Access denied'}), 403
    
    facility = Facility.query.get_or_404(facility_id)
    db.session.delete(facility)
    db.session.commit()
    
    return jsonify({'message': 'Facility rejected and deleted'})

@app.route('/api/admin/users', methods=['GET'])
@token_required
def get_users(current_user):
    if current_user.role != 'admin':
        return jsonify({'message': 'Access denied'}), 403
    
    users = User.query.all()
    
    return jsonify([{
        'id': user.id,
        'email': user.email,
        'full_name': user.full_name,
        'role': user.role,
        'is_verified': user.is_verified,
        'is_banned': user.is_banned,
        'created_at': user.created_at.isoformat()
    } for user in users])

@app.route('/api/admin/users/<int:user_id>/ban', methods=['PUT'])
@token_required
def ban_user(current_user, user_id):
    if current_user.role != 'admin':
        return jsonify({'message': 'Access denied'}), 403
    
    user = User.query.get_or_404(user_id)
    user.is_banned = True
    db.session.commit()
    
    return jsonify({'message': 'User banned successfully'})

@app.route('/api/admin/users/<int:user_id>/unban', methods=['PUT'])
@token_required
def unban_user(current_user, user_id):
    if current_user.role != 'admin':
        return jsonify({'message': 'Access denied'}), 403
    
    user = User.query.get_or_404(user_id)
    user.is_banned = False
    db.session.commit()
    
    return jsonify({'message': 'User unbanned successfully'})

# Review Routes
@app.route('/api/facilities/<int:facility_id>/reviews', methods=['POST'])
@token_required
def add_review(current_user, facility_id):
    data = request.get_json()
    
    # Check if user has booked this facility
    has_booked = db.session.query(Booking).join(Court).filter(
        Booking.user_id == current_user.id,
        Court.facility_id == facility_id,
        Booking.status == 'completed'
    ).first()
    
    if not has_booked:
        return jsonify({'message': 'You can only review facilities you have booked'}), 400
    
    new_review = Review(
        user_id=current_user.id,
        facility_id=facility_id,
        rating=data['rating'],
        comment=data.get('comment', '')
    )
    
    db.session.add(new_review)
    db.session.commit()
    
    return jsonify({'message': 'Review added successfully'}), 201

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        
        # Create admin user if not exists
        admin_user = User.query.filter_by(role='admin').first()
        if not admin_user:
            admin_user = User(
                email='admin@quickcourt.com',
                password_hash=generate_password_hash('admin123'),
                full_name='Admin User',
                role='admin',
                is_verified=True
            )
            db.session.add(admin_user)
            db.session.commit()
            print("Admin user created: admin@quickcourt.com / admin123")

        # Create sample facility owner
        owner_user = User.query.filter_by(role='facility_owner').first()
        if not owner_user:
            owner_user = User(
                email='owner@quickcourt.com',
                password_hash=generate_password_hash('owner123'),
                full_name='Facility Owner',
                role='facility_owner',
                is_verified=True
            )
            db.session.add(owner_user)
            db.session.commit()
            print("Facility owner created: owner@quickcourt.com / owner123")

        # Create sample facilities and courts
        if not Facility.query.first():
            # Create sample facility
            sample_facility = Facility(
                name="Central Park Sports Center",
                description="Premium sports facility with multiple courts and amenities",
                address="123 Central Park, Downtown",
                owner_id=owner_user.id,
                is_approved=True
            )
            db.session.add(sample_facility)
            db.session.commit()

            # Create sample courts
            sample_courts = [
                Court(
                    name="Court 1",
                    sport_type="badminton",
                    price_per_hour=25.0,
                    facility_id=sample_facility.id,
                    operating_hours="6:00 AM - 10:00 PM"
                ),
                Court(
                    name="Court 2",
                    sport_type="tennis",
                    price_per_hour=35.0,
                    facility_id=sample_facility.id,
                    operating_hours="6:00 AM - 10:00 PM"
                ),
                Court(
                    name="Court 3",
                    sport_type="basketball",
                    price_per_hour=30.0,
                    facility_id=sample_facility.id,
                    operating_hours="6:00 AM - 10:00 PM"
                )
            ]
            
            for court in sample_courts:
                db.session.add(court)
            
            db.session.commit()
            print("Sample facilities and courts created")
    
    app.run(debug=True, host='0.0.0.0', port=5000)
