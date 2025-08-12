from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.admin import bp
from app.models import User, Facility, Court, Booking, Review, UserRole, ApprovalStatus, BookingStatus
from app import db
from sqlalchemy import func, and_, or_
from datetime import datetime, timedelta

def admin_required(f):
    """Decorator to check if user is admin"""
    from functools import wraps
    @wraps(f)
    def decorated_function(*args, **kwargs):
        current_user_id = get_jwt_identity()
        # Convert string ID to integer for database query
        user_id = int(current_user_id) if current_user_id else None
        user = User.query.get(user_id)
        if not user or user.role != 'admin':  # Compare with string value
            return jsonify({'error': 'Admin access required'}), 403
        return f(*args, **kwargs)
    return decorated_function

@bp.route('/dashboard', methods=['GET'])
@jwt_required()
@admin_required
def admin_dashboard():
    """Get admin dashboard statistics"""
    try:
        # Get total counts
        total_users = User.query.count()
        total_facility_owners = User.query.filter_by(role='owner').count()  # Use string value
        total_facilities = Facility.query.count()
        total_bookings = Booking.query.count()
        
        # Get pending facility approvals
        pending_facilities = Facility.query.filter_by(status='pending').count()  # Use string value
        
        # Get recent activity (last 7 days)
        week_ago = datetime.utcnow() - timedelta(days=7)
        recent_users = User.query.filter(User.created_at >= week_ago).count()
        recent_bookings = Booking.query.filter(Booking.created_at >= week_ago).count()
        
        # Get revenue data (last 30 days)
        month_ago = datetime.utcnow() - timedelta(days=30)
        monthly_revenue = db.session.query(func.sum(Booking.total_price)).filter(
            and_(
                Booking.created_at >= month_ago,
                Booking.status == 'confirmed'  # Use string value
            )
        ).scalar() or 0
        
        # Get facility approval requests
        pending_facility_list = Facility.query.filter_by(status='pending').limit(5).all()  # Use string value
        pending_facilities_data = []
        for facility in pending_facility_list:
            owner = User.query.get(facility.owner_id)
            facility_dict = facility.to_dict()
            facility_dict['owner'] = owner.to_dict() if owner else None
            pending_facilities_data.append(facility_dict)
        
        return jsonify({
            'stats': {
                'total_users': total_users,
                'total_facility_owners': total_facility_owners,
                'total_facilities': total_facilities,
                'total_bookings': total_bookings,
                'pending_facilities': pending_facilities,
                'recent_users': recent_users,
                'recent_bookings': recent_bookings,
                'monthly_revenue': float(monthly_revenue)
            },
            'pending_facilities': pending_facilities_data
        }), 200
        
    except Exception as e:
        return jsonify({'error': 'Failed to get dashboard data', 'details': str(e)}), 500

@bp.route('/facilities/pending', methods=['GET'])
@jwt_required()
@admin_required
def get_pending_facilities():
    """Get all pending facility approvals"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        
        pending_facilities = Facility.query.filter_by(status='pending').paginate(  # Use string value
            page=page, per_page=per_page, error_out=False
        )
        
        facilities_data = []
        for facility in pending_facilities.items:
            facility_dict = facility.to_dict()
            owner = User.query.get(facility.owner_id)
            facility_dict['owner'] = owner.to_dict() if owner else None
            facilities_data.append(facility_dict)
        
        return jsonify({
            'facilities': facilities_data,
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': pending_facilities.total,
                'pages': pending_facilities.pages,
                'has_next': pending_facilities.has_next,
                'has_prev': pending_facilities.has_prev
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': 'Failed to get pending facilities', 'details': str(e)}), 500

@bp.route('/facilities/<int:facility_id>/approve', methods=['POST'])
@jwt_required()
@admin_required
def approve_facility(facility_id):
    """Approve a facility"""
    try:
        facility = Facility.query.get_or_404(facility_id)
        
        if facility.status != 'pending':  # Use string value
            return jsonify({'error': 'Facility is not pending approval'}), 400
        
        data = request.get_json()
        comment = data.get('comment', '')
        
        # Approve facility
        facility.status = 'approved'  # Use string value
        db.session.commit()
        
        return jsonify({
            'message': 'Facility approved successfully',
            'facility': facility.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to approve facility', 'details': str(e)}), 500

@bp.route('/facilities/<int:facility_id>/reject', methods=['POST'])
@jwt_required()
@admin_required
def reject_facility(facility_id):
    """Reject a facility"""
    try:
        facility = Facility.query.get_or_404(facility_id)
        
        if facility.status != 'pending':  # Use string value
            return jsonify({'error': 'Facility is not pending approval'}), 400
        
        data = request.get_json()
        comment = data.get('comment', '')
        
        if not comment:
            return jsonify({'error': 'Rejection reason is required'}), 400
        
        # Reject facility
        facility.status = 'rejected'  # Use string value
        db.session.commit()
        
        return jsonify({
            'message': 'Facility rejected successfully',
            'facility': facility.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to reject facility', 'details': str(e)}), 500

@bp.route('/users', methods=['GET'])
@jwt_required()
@admin_required
def get_users():
    """Get all users with pagination and filtering"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        role = request.args.get('role', '')
        search = request.args.get('search', '')
        
        # Base query
        query = User.query
        
        # Apply role filter
        if role:
            query = query.filter_by(role=role)
        
        # Apply search filter
        if search:
            query = query.filter(
                or_(
                    User.full_name.ilike(f'%{search}%'),
                    User.email.ilike(f'%{search}%')
                )
            )
        
        # Order by creation date
        query = query.order_by(User.created_at.desc())
        
        # Paginate results
        users = query.paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        users_data = [user.to_dict() for user in users.items]
        
        return jsonify({
            'users': users_data,
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': users.total,
                'pages': users.pages,
                'has_next': users.has_next,
                'has_prev': users.has_prev
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': 'Failed to get users', 'details': str(e)}), 500

@bp.route('/users/<int:user_id>/ban', methods=['POST'])
@jwt_required()
@admin_required
def ban_user(user_id):
    """Ban a user"""
    try:
        user = User.query.get_or_404(user_id)
        
        if user.role == 'admin':  # Use string value
            return jsonify({'error': 'Cannot ban admin users'}), 400
        
        if user.is_banned:
            return jsonify({'error': 'User is already banned'}), 400
        
        data = request.get_json()
        reason = data.get('reason', '')
        
        # Ban user
        user.is_banned = True
        db.session.commit()
        
        return jsonify({
            'message': 'User banned successfully',
            'user': user.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to ban user', 'details': str(e)}), 500

@bp.route('/users/<int:user_id>/unban', methods=['POST'])
@jwt_required()
@admin_required
def unban_user(user_id):
    """Unban a user"""
    try:
        user = User.query.get_or_404(user_id)
        
        if not user.is_banned:
            return jsonify({'error': 'User is not banned'}), 400
        
        # Unban user
        user.is_banned = False
        db.session.commit()
        
        return jsonify({
            'message': 'User unbanned successfully',
            'user': user.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to unban user', 'details': str(e)}), 500

@bp.route('/analytics/revenue', methods=['GET'])
@jwt_required()
@admin_required
def get_revenue_analytics():
    """Get revenue analytics"""
    try:
        # Get date range from query parameters
        days = request.args.get('days', 30, type=int)
        end_date = datetime.utcnow()
        start_date = end_date - timedelta(days=days)
        
        # Get daily revenue
        daily_revenue = db.session.query(
            func.date(Booking.created_at).label('date'),
            func.sum(Booking.total_price).label('revenue'),
            func.count(Booking.id).label('bookings')
        ).filter(
            and_(
                Booking.created_at >= start_date,
                Booking.status == 'confirmed'  # Use string value
            )
        ).group_by(func.date(Booking.created_at)).all()
        
        # Format data
        revenue_data = []
        for item in daily_revenue:
            revenue_data.append({
                'date': item.date.strftime('%Y-%m-%d'),
                'revenue': float(item.revenue),
                'bookings': item.bookings
            })
        
        # Calculate totals
        total_revenue = sum(item['revenue'] for item in revenue_data)
        total_bookings = sum(item['bookings'] for item in revenue_data)
        
        return jsonify({
            'period': f'Last {days} days',
            'total_revenue': total_revenue,
            'total_bookings': total_bookings,
            'daily_data': revenue_data
        }), 200
        
    except Exception as e:
        return jsonify({'error': 'Failed to get revenue analytics', 'details': str(e)}), 500

@bp.route('/analytics/facilities', methods=['GET'])
@jwt_required()
@admin_required
def get_facility_analytics():
    """Get facility analytics"""
    try:
        # Get facility statistics
        total_facilities = Facility.query.count()
        approved_facilities = Facility.query.filter_by(status='approved').count()  # Use string value
        pending_facilities = Facility.query.filter_by(status='pending').count()  # Use string value
        rejected_facilities = Facility.query.filter_by(status='rejected').count()  # Use string value
        
        # Get facilities by sport type
        sport_stats = db.session.query(
            Court.sport_type,
            func.count(Court.id).label('count')
        ).group_by(Court.sport_type).all()
        
        sport_data = [{'sport': item.sport_type, 'count': item.count} for item in sport_stats]
        
        # Get top performing facilities (by number of bookings)
        top_facilities = db.session.query(
            Facility.id,
            Facility.name,
            func.count(Booking.id).label('bookings')
        ).join(Court).join(Booking).filter(
            Facility.status == 'approved'  # Use string value
        ).group_by(Facility.id, Facility.name).order_by(
            func.count(Booking.id).desc()
        ).limit(10).all()
        
        top_facilities_data = [
            {'id': item.id, 'name': item.name, 'bookings': item.bookings}
            for item in top_facilities
        ]
        
        return jsonify({
            'facility_stats': {
                'total': total_facilities,
                'approved': approved_facilities,
                'pending': pending_facilities,
                'rejected': rejected_facilities
            },
            'sport_distribution': sport_data,
            'top_facilities': top_facilities_data
        }), 200
        
    except Exception as e:
        return jsonify({'error': 'Failed to get facility analytics', 'details': str(e)}), 500
