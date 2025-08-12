from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash

db = SQLAlchemy()

# Base model with common fields
class BaseModel(db.Model):
    __abstract__ = True
    
    id = db.Column(db.Integer, primary_key=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

# User Models for different databases
class User(BaseModel):
    __tablename__ = 'users'
    
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    full_name = db.Column(db.String(100), nullable=False)
    role = db.Column(db.String(20), default='user')  # user, facility_owner, admin
    avatar = db.Column(db.String(255))
    phone = db.Column(db.String(20))
    address = db.Column(db.String(255))
    is_verified = db.Column(db.Boolean, default=False)
    is_banned = db.Column(db.Boolean, default=False)
    last_login = db.Column(db.DateTime)
    login_count = db.Column(db.Integer, default=0)
    
    # Enhanced User Statistics
    total_bookings = db.Column(db.Integer, default=0)
    total_spent = db.Column(db.Float, default=0.0)
    favorite_sport = db.Column(db.String(50))
    preferred_time_slots = db.Column(db.Text)  # JSON string for time preferences
    membership_level = db.Column(db.String(20), default='basic')  # basic, premium, vip
    
    # Google OAuth fields
    google_id = db.Column(db.String(100), unique=True)
    google_email = db.Column(db.String(120))
    
    # Relationships
    bookings = db.relationship('Booking', backref='user', lazy=True, cascade='all, delete-orphan')
    reviews = db.relationship('Review', backref='user', lazy=True, cascade='all, delete-orphan')
    notifications = db.relationship('Notification', backref='user', lazy=True, cascade='all, delete-orphan')
    payment_history = db.relationship('PaymentHistory', backref='user', lazy=True, cascade='all, delete-orphan')
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)
    
    def update_booking_stats(self):
        """Update user booking statistics"""
        from sqlalchemy import func
        total_bookings = Booking.query.filter_by(user_id=self.id).count()
        total_spent = db.session.query(func.sum(Booking.total_amount)).filter_by(user_id=self.id).scalar() or 0.0
        
        self.total_bookings = total_bookings
        self.total_spent = total_spent
        db.session.commit()
    
    def to_dict(self):
        return {
            'id': self.id,
            'email': self.email,
            'full_name': self.full_name,
            'role': self.role,
            'avatar': self.avatar,
            'phone': self.phone,
            'address': self.address,
            'is_verified': self.is_verified,
            'is_banned': self.is_banned,
            'last_login': self.last_login.isoformat() if self.last_login else None,
            'login_count': self.login_count,
            'total_bookings': self.total_bookings,
            'total_spent': self.total_spent,
            'favorite_sport': self.favorite_sport,
            'preferred_time_slots': self.preferred_time_slots,
            'membership_level': self.membership_level,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }

class Facility(BaseModel):
    __tablename__ = 'facilities'
    
    name = db.Column(db.String(100), nullable=False, index=True)
    description = db.Column(db.Text)
    address = db.Column(db.String(255), nullable=False)
    city = db.Column(db.String(100))
    state = db.Column(db.String(100))
    zip_code = db.Column(db.String(20))
    country = db.Column(db.String(100), default='USA')
    latitude = db.Column(db.Float)
    longitude = db.Column(db.Float)
    owner_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    is_approved = db.Column(db.Boolean, default=False)
    approval_date = db.Column(db.DateTime)
    approval_admin_id = db.Column(db.Integer, db.ForeignKey('users.id'))
    status = db.Column(db.String(20), default='pending')  # pending, approved, rejected, suspended
    
    # Enhanced Business Information
    business_type = db.Column(db.String(50))  # sports_center, gym, club, etc.
    established_date = db.Column(db.Date)
    tax_id = db.Column(db.String(50))
    business_license = db.Column(db.String(100))
    
    # Contact Information
    phone = db.Column(db.String(20))
    email = db.Column(db.String(120))
    website = db.Column(db.String(255))
    emergency_contact = db.Column(db.String(20))
    
    # Business Hours & Operations
    business_hours = db.Column(db.Text)  # JSON string
    peak_hours = db.Column(db.Text)  # JSON string for peak time slots
    maintenance_schedule = db.Column(db.Text)  # JSON string
    holiday_schedule = db.Column(db.Text)  # JSON string
    
    # Amenities & Services
    amenities = db.Column(db.Text)  # JSON string
    additional_services = db.Column(db.Text)  # JSON string for extra services
    equipment_rental = db.Column(db.Boolean, default=False)
    coaching_services = db.Column(db.Boolean, default=False)
    event_hosting = db.Column(db.Boolean, default=False)
    
    # Rules & Policies
    rules = db.Column(db.Text)
    cancellation_policy = db.Column(db.Text)
    refund_policy = db.Column(db.Text)
    age_restrictions = db.Column(db.String(100))
    dress_code = db.Column(db.Text)
    
    # Financial & Pricing
    base_pricing = db.Column(db.Text)  # JSON string for base prices
    discount_policies = db.Column(db.Text)  # JSON string for discounts
    membership_options = db.Column(db.Text)  # JSON string for memberships
    payment_methods = db.Column(db.Text)  # JSON string for accepted payments
    
    # Marketing & Social
    social_media = db.Column(db.Text)  # JSON string for social links
    promotional_offers = db.Column(db.Text)  # JSON string for current offers
    featured_amenities = db.Column(db.Text)  # JSON string for highlight features
    
    # Analytics & Performance
    total_bookings = db.Column(db.Integer, default=0)
    total_revenue = db.Column(db.Float, default=0.0)
    average_rating = db.Column(db.Float, default=0.0)
    review_count = db.Column(db.Integer, default=0)
    peak_booking_hours = db.Column(db.Text)  # JSON string for analytics
    
    # Relationships
    owner = db.relationship('User', foreign_keys=[owner_id], backref='owned_facilities')
    approval_admin = db.relationship('User', foreign_keys=[approval_admin_id])
    courts = db.relationship('Court', backref='facility', lazy=True, cascade='all, delete-orphan')
    photos = db.relationship('FacilityPhoto', backref='facility', lazy=True, cascade='all, delete-orphan')
    reviews = db.relationship('Review', backref='facility', lazy=True, cascade='all, delete-orphan')
    operating_hours = db.relationship('FacilityOperatingHours', backref='facility', lazy=True, cascade='all, delete-orphan')
    
    def update_facility_stats(self):
        """Update facility statistics"""
        from sqlalchemy import func
        
        # Update total bookings
        total_bookings = db.session.query(func.count(Booking.id)).join(Court).filter(Court.facility_id == self.id).scalar() or 0
        
        # Update total revenue
        total_revenue = db.session.query(func.sum(Booking.total_amount)).join(Court).filter(Court.facility_id == self.id).scalar() or 0.0
        
        # Update average rating
        rating_data = db.session.query(func.avg(Review.rating), func.count(Review.id)).filter(Review.facility_id == self.id).first()
        avg_rating = rating_data[0] or 0.0
        review_count = rating_data[1] or 0
        
        self.total_bookings = total_bookings
        self.total_revenue = total_revenue
        self.average_rating = round(avg_rating, 2)
        self.review_count = review_count
        
        db.session.commit()
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'address': self.address,
            'city': self.city,
            'state': self.state,
            'zip_code': self.zip_code,
            'country': self.country,
            'latitude': self.latitude,
            'longitude': self.longitude,
            'owner_id': self.owner_id,
            'owner_name': self.owner.full_name if self.owner else None,
            'is_approved': self.is_approved,
            'approval_date': self.approval_date.isoformat() if self.approval_date else None,
            'status': self.status,
            'business_type': self.business_type,
            'established_date': self.established_date.isoformat() if self.established_date else None,
            'phone': self.phone,
            'email': self.email,
            'website': self.website,
            'emergency_contact': self.emergency_contact,
            'business_hours': self.business_hours,
            'peak_hours': self.peak_hours,
            'maintenance_schedule': self.maintenance_schedule,
            'holiday_schedule': self.holiday_schedule,
            'amenities': self.amenities,
            'additional_services': self.additional_services,
            'equipment_rental': self.equipment_rental,
            'coaching_services': self.coaching_services,
            'event_hosting': self.event_hosting,
            'rules': self.rules,
            'cancellation_policy': self.cancellation_policy,
            'refund_policy': self.refund_policy,
            'age_restrictions': self.age_restrictions,
            'dress_code': self.dress_code,
            'base_pricing': self.base_pricing,
            'discount_policies': self.discount_policies,
            'membership_options': self.membership_options,
            'payment_methods': self.payment_methods,
            'social_media': self.social_media,
            'promotional_offers': self.promotional_offers,
            'featured_amenities': self.featured_amenities,
            'total_bookings': self.total_bookings,
            'total_revenue': self.total_revenue,
            'average_rating': self.average_rating,
            'review_count': self.review_count,
            'peak_booking_hours': self.peak_booking_hours,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }

class Court(BaseModel):
    __tablename__ = 'courts'
    
    name = db.Column(db.String(100), nullable=False)
    sport_type = db.Column(db.String(50), nullable=False, index=True)
    price_per_hour = db.Column(db.Float, nullable=False)
    facility_id = db.Column(db.Integer, db.ForeignKey('facilities.id'), nullable=False)
    operating_hours = db.Column(db.String(100))
    is_active = db.Column(db.Boolean, default=True)
    surface_type = db.Column(db.String(50))  # indoor, outdoor, artificial grass, etc.
    court_size = db.Column(db.String(50))  # standard, professional, etc.
    max_players = db.Column(db.Integer)
    equipment_included = db.Column(db.Boolean, default=False)
    equipment_details = db.Column(db.Text)
    
    # Relationships
    time_slots = db.relationship('TimeSlot', backref='court', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'sport_type': self.sport_type,
            'price_per_hour': self.price_per_hour,
            'facility_id': self.facility_id,
            'facility_name': self.facility.name if self.facility else None,
            'operating_hours': self.operating_hours,
            'is_active': self.is_active,
            'surface_type': self.surface_type,
            'court_size': self.court_size,
            'max_players': self.max_players,
            'equipment_included': self.equipment_included,
            'equipment_details': self.equipment_details,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }

class TimeSlot(BaseModel):
    __tablename__ = 'time_slots'
    
    court_id = db.Column(db.Integer, db.ForeignKey('courts.id'), nullable=False)
    date = db.Column(db.Date, nullable=False, index=True)
    start_time = db.Column(db.Time, nullable=False)
    end_time = db.Column(db.Time, nullable=False)
    is_available = db.Column(db.Boolean, default=True)
    is_blocked = db.Column(db.Boolean, default=False)
    block_reason = db.Column(db.String(255))
    price_multiplier = db.Column(db.Float, default=1.0)  # For peak hours pricing
    
    def to_dict(self):
        return {
            'id': self.id,
            'court_id': self.court_id,
            'date': self.date.isoformat(),
            'start_time': self.start_time.isoformat(),
            'end_time': self.end_time.isoformat(),
            'is_available': self.is_available,
            'is_blocked': self.is_blocked,
            'block_reason': self.block_reason,
            'price_multiplier': self.price_multiplier,
            'created_at': self.created_at.isoformat()
        }

class Booking(BaseModel):
    __tablename__ = 'bookings'
    
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    court_id = db.Column(db.Integer, db.ForeignKey('courts.id'), nullable=False)
    facility_id = db.Column(db.Integer, db.ForeignKey('facilities.id'), nullable=False)
    date = db.Column(db.Date, nullable=False, index=True)
    start_time = db.Column(db.Time, nullable=False)
    end_time = db.Column(db.Time, nullable=False)
    duration_hours = db.Column(db.Float, nullable=False)
    total_amount = db.Column(db.Float, nullable=False)
    
    # Enhanced Booking Details
    sport_type = db.Column(db.String(50), nullable=False)
    player_count = db.Column(db.Integer, default=1)
    special_requests = db.Column(db.Text)
    equipment_rental = db.Column(db.Boolean, default=False)
    equipment_details = db.Column(db.Text)  # JSON string for equipment info
    equipment_cost = db.Column(db.Float, default=0.0)
    
    # Payment & Financial
    payment_status = db.Column(db.String(20), default='pending')  # pending, paid, failed, refunded
    payment_method = db.Column(db.String(50))  # credit_card, debit_card, paypal, cash
    transaction_id = db.Column(db.String(100))
    payment_date = db.Column(db.DateTime)
    tax_amount = db.Column(db.Float, default=0.0)
    discount_amount = db.Column(db.Float, default=0.0)
    final_amount = db.Column(db.Float, nullable=False)
    
    # Booking Status & Lifecycle
    status = db.Column(db.String(20), default='confirmed')  # confirmed, cancelled, completed, no_show
    cancellation_reason = db.Column(db.Text)
    cancelled_by = db.Column(db.String(20))  # user, facility_owner, admin, system
    cancelled_at = db.Column(db.DateTime)
    refund_amount = db.Column(db.Float, default=0.0)
    refund_date = db.Column(db.DateTime)
    
    # User Experience & Analytics
    check_in_time = db.Column(db.DateTime)
    check_out_time = db.Column(db.DateTime)
    actual_duration = db.Column(db.Float)  # Actual time used
    user_satisfaction = db.Column(db.Integer)  # 1-5 rating
    feedback_notes = db.Column(db.Text)
    
    # System Tracking
    booking_source = db.Column(db.String(50), default='web')  # web, mobile_app, phone, walk_in
    ip_address = db.Column(db.String(45))
    user_agent = db.Column(db.String(255))
    referral_source = db.Column(db.String(100))
    
    # Relationships
    time_slots = db.relationship('TimeSlot', secondary='booking_time_slots', backref='bookings')
    
    def calculate_total_amount(self):
        """Calculate total amount including equipment and discounts"""
        base_amount = self.total_amount
        equipment_total = self.equipment_cost or 0.0
        discount_total = self.discount_amount or 0.0
        tax_total = self.tax_amount or 0.0
        
        self.final_amount = base_amount + equipment_total + tax_total - discount_total
        return self.final_amount
    
    def cancel_booking(self, reason, cancelled_by_user):
        """Cancel a booking with reason and user tracking"""
        self.status = 'cancelled'
        self.cancellation_reason = reason
        self.cancelled_by = cancelled_by_user
        self.cancelled_at = datetime.datetime.utcnow()
        
        # Calculate refund if payment was made
        if self.payment_status == 'paid':
            self.refund_amount = self.final_amount
            self.refund_date = datetime.datetime.utcnow()
            self.payment_status = 'refunded'
        
        db.session.commit()
    
    def complete_booking(self):
        """Mark booking as completed"""
        self.status = 'completed'
        self.check_out_time = datetime.datetime.utcnow()
        
        # Calculate actual duration
        if self.check_in_time:
            duration = (self.check_out_time - self.check_in_time).total_seconds() / 3600
            self.actual_duration = round(duration, 2)
        
        db.session.commit()
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'court_id': self.court_id,
            'facility_id': self.facility_id,
            'date': self.date.isoformat() if self.date else None,
            'start_time': self.start_time.isoformat() if self.start_time else None,
            'end_time': self.end_time.isoformat() if self.end_time else None,
            'duration_hours': self.duration_hours,
            'total_amount': self.total_amount,
            'sport_type': self.sport_type,
            'player_count': self.player_count,
            'special_requests': self.special_requests,
            'equipment_rental': self.equipment_rental,
            'equipment_details': self.equipment_details,
            'equipment_cost': self.equipment_cost,
            'payment_status': self.payment_status,
            'payment_method': self.payment_method,
            'transaction_id': self.transaction_id,
            'payment_date': self.payment_date.isoformat() if self.payment_date else None,
            'tax_amount': self.tax_amount,
            'discount_amount': self.discount_amount,
            'final_amount': self.final_amount,
            'status': self.status,
            'cancellation_reason': self.cancellation_reason,
            'cancelled_by': self.cancelled_by,
            'cancelled_at': self.cancelled_at.isoformat() if self.cancelled_at else None,
            'refund_amount': self.refund_amount,
            'refund_date': self.refund_date.isoformat() if self.refund_date else None,
            'check_in_time': self.check_in_time.isoformat() if self.check_in_time else None,
            'check_out_time': self.check_out_time.isoformat() if self.check_out_time else None,
            'actual_duration': self.actual_duration,
            'user_satisfaction': self.user_satisfaction,
            'feedback_notes': self.feedback_notes,
            'booking_source': self.booking_source,
            'referral_source': self.referral_source,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }

class Review(BaseModel):
    __tablename__ = 'reviews'
    
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    facility_id = db.Column(db.Integer, db.ForeignKey('facilities.id'), nullable=False)
    rating = db.Column(db.Integer, nullable=False)  # 1-5 stars
    comment = db.Column(db.Text)
    is_verified = db.Column(db.Boolean, default=False)  # Verified booking
    is_helpful = db.Column(db.Integer, default=0)  # Helpful votes count
    is_reported = db.Column(db.Boolean, default=False)
    report_reason = db.Column(db.Text)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'user_name': self.user.full_name if self.user else None,
            'facility_id': self.facility_id,
            'facility_name': self.facility.name if self.facility else None,
            'rating': self.rating,
            'comment': self.comment,
            'is_verified': self.is_verified,
            'is_helpful': self.is_helpful,
            'is_reported': self.is_reported,
            'report_reason': self.report_reason,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }

class FacilityPhoto(BaseModel):
    __tablename__ = 'facility_photos'
    
    facility_id = db.Column(db.Integer, db.ForeignKey('facilities.id'), nullable=False)
    photo_url = db.Column(db.String(255), nullable=False)
    caption = db.Column(db.String(100))
    is_primary = db.Column(db.Boolean, default=False)
    is_approved = db.Column(db.Boolean, default=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'facility_id': self.facility_id,
            'photo_url': self.photo_url,
            'caption': self.caption,
            'is_primary': self.is_primary,
            'is_approved': self.is_approved,
            'created_at': self.created_at.isoformat()
        }

class Notification(BaseModel):
    __tablename__ = 'notifications'
    
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    title = db.Column(db.String(100), nullable=False)
    message = db.Column(db.Text, nullable=False)
    type = db.Column(db.String(20), default='info')  # info, success, warning, error
    is_read = db.Column(db.Boolean, default=False)
    read_at = db.Column(db.DateTime)
    action_url = db.Column(db.String(255))
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'title': self.title,
            'message': self.message,
            'type': self.type,
            'is_read': self.is_read,
            'read_at': self.read_at.isoformat() if self.read_at else None,
            'action_url': self.action_url,
            'created_at': self.created_at.isoformat()
        }

class AdminLog(BaseModel):
    __tablename__ = 'admin_logs'
    
    admin_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    action = db.Column(db.String(100), nullable=False)
    target_type = db.Column(db.String(50))  # user, facility, booking, etc.
    target_id = db.Column(db.Integer)
    details = db.Column(db.Text)
    ip_address = db.Column(db.String(45))
    user_agent = db.Column(db.String(255))
    
    # Relationships
    admin = db.relationship('User', backref='admin_actions')
    
    def to_dict(self):
        return {
            'id': self.id,
            'admin_id': self.admin_id,
            'admin_name': self.admin.full_name if self.admin else None,
            'action': self.action,
            'target_type': self.target_type,
            'target_id': self.target_id,
            'details': self.details,
            'ip_address': self.ip_address,
            'user_agent': self.user_agent,
            'created_at': self.created_at.isoformat()
        }

class SystemSettings(BaseModel):
    __tablename__ = 'system_settings'
    
    key = db.Column(db.String(100), primary_key=True)
    value = db.Column(db.Text)
    description = db.Column(db.Text)
    is_public = db.Column(db.Boolean, default=False)
    
    def to_dict(self):
        return {
            'key': self.key,
            'value': self.value,
            'description': self.description,
            'is_public': self.is_public,
            'updated_at': self.updated_at.isoformat()
        }

# New Models for Enhanced Tracking and Facilitator Control

class PaymentHistory(BaseModel):
    __tablename__ = 'payment_history'
    
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    booking_id = db.Column(db.Integer, db.ForeignKey('bookings.id'), nullable=False)
    amount = db.Column(db.Float, nullable=False)
    payment_method = db.Column(db.String(50), nullable=False)
    transaction_id = db.Column(db.String(100), unique=True)
    payment_status = db.Column(db.String(20), default='pending')  # pending, successful, failed, refunded
    gateway_response = db.Column(db.Text)  # JSON string for payment gateway response
    failure_reason = db.Column(db.Text)
    
    # Payment Details
    currency = db.Column(db.String(3), default='USD')
    processing_fee = db.Column(db.Float, default=0.0)
    tax_amount = db.Column(db.Float, default=0.0)
    discount_amount = db.Column(db.Float, default=0.0)
    
    # Relationships
    booking = db.relationship('Booking', backref='payments')
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'booking_id': self.booking_id,
            'amount': self.amount,
            'payment_method': self.payment_method,
            'transaction_id': self.transaction_id,
            'payment_status': self.payment_status,
            'gateway_response': self.gateway_response,
            'failure_reason': self.failure_reason,
            'currency': self.currency,
            'processing_fee': self.processing_fee,
            'tax_amount': self.tax_amount,
            'discount_amount': self.discount_amount,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }

class FacilityOperatingHours(BaseModel):
    __tablename__ = 'facility_operating_hours'
    
    facility_id = db.Column(db.Integer, db.ForeignKey('facilities.id'), nullable=False)
    day_of_week = db.Column(db.Integer, nullable=False)  # 0=Monday, 6=Sunday
    open_time = db.Column(db.Time, nullable=False)
    close_time = db.Column(db.Time, nullable=False)
    is_24_hours = db.Column(db.Boolean, default=False)
    is_closed = db.Column(db.Boolean, default=False)
    special_notes = db.Column(db.Text)  # For holidays, special events
    
    # Peak Hours Configuration
    peak_start_time = db.Column(db.Time)
    peak_end_time = db.Column(db.Time)
    peak_multiplier = db.Column(db.Float, default=1.0)  # Price multiplier for peak hours
    
    def to_dict(self):
        return {
            'id': self.id,
            'facility_id': self.facility_id,
            'day_of_week': self.day_of_week,
            'open_time': self.open_time.isoformat() if self.open_time else None,
            'close_time': self.close_time.isoformat() if self.close_time else None,
            'is_24_hours': self.is_24_hours,
            'is_closed': self.is_closed,
            'special_notes': self.special_notes,
            'peak_start_time': self.peak_start_time.isoformat() if self.peak_start_time else None,
            'peak_end_time': self.peak_end_time.isoformat() if self.peak_end_time else None,
            'peak_multiplier': self.peak_multiplier,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }

class BookingTimeSlots(BaseModel):
    __tablename__ = 'booking_time_slots'
    
    booking_id = db.Column(db.Integer, db.ForeignKey('bookings.id'), primary_key=True)
    time_slot_id = db.Column(db.Integer, db.ForeignKey('time_slots.id'), primary_key=True)
    
    # Additional booking slot details
    slot_price = db.Column(db.Float, nullable=False)
    is_peak_hour = db.Column(db.Boolean, default=False)
    peak_multiplier = db.Column(db.Float, default=1.0)
    
    def to_dict(self):
        return {
            'booking_id': self.booking_id,
            'time_slot_id': self.time_slot_id,
            'slot_price': self.slot_price,
            'is_peak_hour': self.is_peak_hour,
            'peak_multiplier': self.peak_multiplier
        }

class UserActivityLog(BaseModel):
    __tablename__ = 'user_activity_logs'
    
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    activity_type = db.Column(db.String(50), nullable=False)  # login, booking, review, payment, etc.
    activity_details = db.Column(db.Text)  # JSON string for detailed activity info
    ip_address = db.Column(db.String(45))
    user_agent = db.Column(db.String(255))
    location_data = db.Column(db.Text)  # JSON string for location info if available
    
    # Session tracking
    session_id = db.Column(db.String(100))
    page_visited = db.Column(db.String(255))
    time_spent = db.Column(db.Integer)  # Time spent in seconds
    
    # Relationships
    user = db.relationship('User', backref='activity_logs')
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'activity_type': self.activity_type,
            'activity_details': self.activity_details,
            'ip_address': self.ip_address,
            'user_agent': self.user_agent,
            'location_data': self.location_data,
            'session_id': self.session_id,
            'page_visited': self.page_visited,
            'time_spent': self.time_spent,
            'created_at': self.created_at.isoformat()
        }

class FacilityAnalytics(BaseModel):
    __tablename__ = 'facility_analytics'
    
    facility_id = db.Column(db.Integer, db.ForeignKey('facilities.id'), nullable=False)
    date = db.Column(db.Date, nullable=False, index=True)
    
    # Daily Statistics
    total_bookings = db.Column(db.Integer, default=0)
    total_revenue = db.Column(db.Float, default=0.0)
    average_rating = db.Column(db.Float, default=0.0)
    review_count = db.Column(db.Integer, default=0)
    
    # Peak Hours Analysis
    peak_hour_1 = db.Column(db.String(10))  # e.g., "14:00-16:00"
    peak_hour_2 = db.Column(db.String(10))
    peak_hour_3 = db.Column(db.String(10))
    peak_hour_bookings = db.Column(db.Integer, default=0)
    
    # Sport Type Analysis
    most_popular_sport = db.Column(db.String(50))
    sport_bookings = db.Column(db.Text)  # JSON string for sport-wise breakdown
    
    # User Behavior
    new_users = db.Column(db.Integer, default=0)
    returning_users = db.Column(db.Integer, default=0)
    average_session_duration = db.Column(db.Float, default=0.0)
    
    # Financial Metrics
    equipment_rental_revenue = db.Column(db.Float, default=0.0)
    coaching_revenue = db.Column(db.Float, default=0.0)
    discount_amount = db.Column(db.Float, default=0.0)
    
    # Relationships
    facility = db.relationship('Facility', backref='analytics')
    
    def to_dict(self):
        return {
            'id': self.id,
            'facility_id': self.facility_id,
            'date': self.date.isoformat() if self.date else None,
            'total_bookings': self.total_bookings,
            'total_revenue': self.total_revenue,
            'average_rating': self.average_rating,
            'review_count': self.review_count,
            'peak_hour_1': self.peak_hour_1,
            'peak_hour_2': self.peak_hour_2,
            'peak_hour_3': self.peak_hour_3,
            'peak_hour_bookings': self.peak_hour_bookings,
            'most_popular_sport': self.most_popular_sport,
            'sport_bookings': self.sport_bookings,
            'new_users': self.new_users,
            'returning_users': self.returning_users,
            'average_session_duration': self.average_session_duration,
            'equipment_rental_revenue': self.equipment_rental_revenue,
            'coaching_revenue': self.coaching_revenue,
            'discount_amount': self.discount_amount,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }
