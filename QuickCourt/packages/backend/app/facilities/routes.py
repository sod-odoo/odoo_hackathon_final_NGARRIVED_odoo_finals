from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.facilities import bp
from app.models import Facility, Court, User, UserRole, ApprovalStatus
from app import db
from sqlalchemy import or_, and_
from datetime import datetime

def admin_required(f):
    """Decorator to check if user is admin"""
    from functools import wraps
    @wraps(f)
    def decorated_function(*args, **kwargs):
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        if not user or user.role != UserRole.ADMIN:
            return jsonify({'error': 'Admin access required'}), 403
        return f(*args, **kwargs)
    return decorated_function

def owner_required(f):
    """Decorator to check if user is facility owner"""
    from functools import wraps
    @wraps(f)
    def decorated_function(*args, **kwargs):
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        if not user or user.role != UserRole.OWNER:
            return jsonify({'error': 'Facility owner access required'}), 403
        return f(*args, **kwargs)
    return decorated_function

@bp.route('/', methods=['GET'])
def get_facilities():
    """Get all approved facilities with optional filtering"""
    try:
        # Query parameters
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        search = request.args.get('search', '')
        sport_type = request.args.get('sport_type', '')
        location = request.args.get('location', '')
        min_price = request.args.get('min_price', type=float)
        max_price = request.args.get('max_price', type=float)
        min_rating = request.args.get('min_rating', type=float)
        
        # Base query for approved facilities
        query = Facility.query.filter_by(status=ApprovalStatus.APPROVED)
        
        # Apply search filter
        if search:
            query = query.filter(
                or_(
                    Facility.name.ilike(f'%{search}%'),
                    Facility.description.ilike(f'%{search}%'),
                    Facility.short_location.ilike(f'%{search}%')
                )
            )
        
        # Apply location filter
        if location:
            query = query.filter(Facility.short_location.ilike(f'%{location}%'))
        
        # Apply sport type filter
        if sport_type:
            query = query.join(Court).filter(Court.sport_type.ilike(f'%{sport_type}%'))
        
        # Apply price filter
        if min_price is not None or max_price is not None:
            query = query.join(Court)
            if min_price is not None:
                query = query.filter(Court.price_per_hour >= min_price)
            if max_price is not None:
                query = query.filter(Court.price_per_hour <= max_price)
        
        # Get paginated results
        facilities = query.paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        # Prepare response data
        facilities_data = []
        for facility in facilities.items:
            facility_dict = facility.to_dict()
            
            # Get courts for this facility
            courts = Court.query.filter_by(facility_id=facility.id, is_active=True).all()
            facility_dict['courts'] = [court.to_dict() for court in courts]
            
            # Get starting price
            if courts:
                facility_dict['starting_price'] = min(court.price_per_hour for court in courts)
            else:
                facility_dict['starting_price'] = 0
            
            # Get sports available
            facility_dict['sports'] = list(set(court.sport_type for court in courts))
            
            facilities_data.append(facility_dict)
        
        return jsonify({
            'facilities': facilities_data,
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': facilities.total,
                'pages': facilities.pages,
                'has_next': facilities.has_next,
                'has_prev': facilities.has_prev
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': 'Failed to get facilities', 'details': str(e)}), 500

@bp.route('/<int:facility_id>', methods=['GET'])
def get_facility(facility_id):
    """Get detailed information about a specific facility"""
    try:
        facility = Facility.query.get_or_404(facility_id)
        
        if facility.status != ApprovalStatus.APPROVED:
            return jsonify({'error': 'Facility not found or not approved'}), 404
        
        facility_dict = facility.to_dict()
        
        # Get courts
        courts = Court.query.filter_by(facility_id=facility_id, is_active=True).all()
        facility_dict['courts'] = [court.to_dict() for court in courts]
        
        # Get owner information
        owner = User.query.get(facility.owner_id)
        if owner:
            facility_dict['owner'] = {
                'id': owner.id,
                'full_name': owner.full_name,
                'email': owner.email
            }
        
        # Get amenities
        amenities = []
        for fa in facility.amenities:
            amenities.append(fa.amenity.to_dict())
        facility_dict['amenities'] = amenities
        
        return jsonify({'facility': facility_dict}), 200
        
    except Exception as e:
        return jsonify({'error': 'Failed to get facility', 'details': str(e)}), 500

@bp.route('/', methods=['POST'])
@jwt_required()
@owner_required
def create_facility():
    """Create a new facility (facility owners only)"""
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['name', 'description', 'address']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'{field} is required'}), 400
        
        # Create facility
        facility = Facility(
            owner_id=current_user_id,
            name=data['name'],
            description=data['description'],
            address=data['address'],
            short_location=data.get('short_location'),
            contact_phone=data.get('contact_phone'),
            contact_email=data.get('contact_email'),
            open_hours=data.get('open_hours'),
            status=ApprovalStatus.PENDING
        )
        
        db.session.add(facility)
        db.session.commit()
        
        return jsonify({
            'message': 'Facility created successfully and pending approval',
            'facility': facility.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to create facility', 'details': str(e)}), 500

@bp.route('/<int:facility_id>', methods=['PUT'])
@jwt_required()
@owner_required
def update_facility(facility_id):
    """Update facility information (owner only)"""
    try:
        current_user_id = get_jwt_identity()
        facility = Facility.query.get_or_404(facility_id)
        
        # Check ownership
        if facility.owner_id != current_user_id:
            return jsonify({'error': 'You can only update your own facilities'}), 403
        
        data = request.get_json()
        
        # Update allowed fields
        allowed_fields = ['name', 'description', 'address', 'short_location', 
                         'contact_phone', 'contact_email', 'open_hours']
        
        for field in allowed_fields:
            if field in data:
                setattr(facility, field, data[field])
        
        db.session.commit()
        
        return jsonify({
            'message': 'Facility updated successfully',
            'facility': facility.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to update facility', 'details': str(e)}), 500

@bp.route('/<int:facility_id>/courts', methods=['POST'])
@jwt_required()
@owner_required
def add_court(facility_id):
    """Add a new court to a facility (owner only)"""
    try:
        current_user_id = get_jwt_identity()
        facility = Facility.query.get_or_404(facility_id)
        
        # Check ownership
        if facility.owner_id != current_user_id:
            return jsonify({'error': 'You can only add courts to your own facilities'}), 403
        
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['name', 'sport_type', 'price_per_hour']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'{field} is required'}), 400
        
        # Create court
        court = Court(
            facility_id=facility_id,
            name=data['name'],
            sport_type=data['sport_type'],
            price_per_hour=data['price_per_hour'],
            description=data.get('description'),
            court_number=data.get('court_number')
        )
        
        db.session.add(court)
        db.session.commit()
        
        return jsonify({
            'message': 'Court added successfully',
            'court': court.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to add court', 'details': str(e)}), 500

@bp.route('/<int:facility_id>/courts/<int:court_id>', methods=['PUT'])
@jwt_required()
@owner_required
def update_court(facility_id, court_id):
    """Update court information (owner only)"""
    try:
        current_user_id = get_jwt_identity()
        facility = Facility.query.get_or_404(facility_id)
        
        # Check ownership
        if facility.owner_id != current_user_id:
            return jsonify({'error': 'You can only update courts in your own facilities'}), 403
        
        court = Court.query.get_or_404(court_id)
        
        # Verify court belongs to this facility
        if court.facility_id != facility_id:
            return jsonify({'error': 'Court not found in this facility'}), 404
        
        data = request.get_json()
        
        # Update allowed fields
        allowed_fields = ['name', 'sport_type', 'price_per_hour', 'description', 
                         'court_number', 'is_active']
        
        for field in allowed_fields:
            if field in data:
                setattr(court, field, data[field])
        
        db.session.commit()
        
        return jsonify({
            'message': 'Court updated successfully',
            'court': court.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to update court', 'details': str(e)}), 500

@bp.route('/<int:facility_id>/courts/<int:court_id>', methods=['DELETE'])
@jwt_required()
@owner_required
def delete_court(facility_id, court_id):
    """Delete a court (owner only)"""
    try:
        current_user_id = get_jwt_identity()
        facility = Facility.query.get_or_404(facility_id)
        
        # Check ownership
        if facility.owner_id != current_user_id:
            return jsonify({'error': 'You can only delete courts in your own facilities'}), 403
        
        court = Court.query.get_or_404(court_id)
        
        # Verify court belongs to this facility
        if court.facility_id != facility_id:
            return jsonify({'error': 'Court not found in this facility'}), 404
        
        db.session.delete(court)
        db.session.commit()
        
        return jsonify({
            'message': 'Court deleted successfully'
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Failed to delete court', 'details': str(e)}), 500

@bp.route('/featured', methods=['GET'])
def get_featured_facilities():
    """Get featured facilities"""
    try:
        featured_facilities = Facility.query.filter_by(
            status=ApprovalStatus.APPROVED,
            featured=True
        ).limit(6).all()
        
        facilities_data = []
        for facility in featured_facilities:
            facility_dict = facility.to_dict()
            
            # Get courts for starting price
            courts = Court.query.filter_by(facility_id=facility.id, is_active=True).all()
            if courts:
                facility_dict['starting_price'] = min(court.price_per_hour for court in courts)
                facility_dict['sports'] = list(set(court.sport_type for court in courts))
            else:
                facility_dict['starting_price'] = 0
                facility_dict['sports'] = []
            
            facilities_data.append(facility_dict)
        
        return jsonify({'featured_facilities': facilities_data}), 200
        
    except Exception as e:
        return jsonify({'error': 'Failed to get featured facilities', 'details': str(e)}), 500
