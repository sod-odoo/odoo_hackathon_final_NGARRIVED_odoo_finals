from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.owner import bp
from app.owner.controllers.owner_controller import OwnerController
from app.owner.schemas.owner_schemas import (
    CreateFacilitySchema, UpdateFacilitySchema, CreateCourtSchema, 
    UpdateCourtSchema, AvailabilitySchema, BlockTimeSlotSchema,
    UpdateProfileSchema
)
from marshmallow import ValidationError
from app.utils.auth_decorators import owner_required, verified_owner_required

# Initialize controller
owner_controller = OwnerController()

# Dashboard APIs
@bp.route('/dashboard', methods=['GET'])
@jwt_required()
@verified_owner_required
def get_dashboard():
    """Get facility owner dashboard with KPIs and charts data"""
    try:
        owner_id = get_jwt_identity()
        dashboard_data = owner_controller.get_dashboard_data(owner_id)
        return jsonify({
            "status": "success",
            "message": "Dashboard data retrieved successfully",
            "data": dashboard_data
        }), 200
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

# Facility Management APIs
@bp.route('/facilities', methods=['POST'])
@jwt_required()
@verified_owner_required
def create_facility():
    """Create a new facility"""
    try:
        owner_id = get_jwt_identity()
        schema = CreateFacilitySchema()
        data = schema.load(request.json)
        
        facility = owner_controller.create_facility(owner_id, data)
        return jsonify({
            "status": "success",
            "message": "Facility created successfully",
            "data": facility
        }), 201
    except ValidationError as e:
        return jsonify({
            "status": "error",
            "message": "Validation error",
            "errors": e.messages
        }), 400
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

@bp.route('/facilities', methods=['GET'])
@jwt_required()
@verified_owner_required
def get_facilities():
    """List facilities owned by logged-in owner"""
    try:
        owner_id = get_jwt_identity()
        facilities = owner_controller.get_owner_facilities(owner_id)
        return jsonify({
            "status": "success",
            "message": "Facilities retrieved successfully",
            "data": facilities
        }), 200
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

@bp.route('/facilities/<int:facility_id>', methods=['PATCH'])
@jwt_required()
@verified_owner_required
def update_facility(facility_id):
    """Edit existing facility details"""
    try:
        owner_id = get_jwt_identity()
        schema = UpdateFacilitySchema()
        data = schema.load(request.json)
        
        facility = owner_controller.update_facility(owner_id, facility_id, data)
        return jsonify({
            "status": "success",
            "message": "Facility updated successfully",
            "data": facility
        }), 200
    except ValidationError as e:
        return jsonify({
            "status": "error",
            "message": "Validation error",
            "errors": e.messages
        }), 400
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

@bp.route('/facilities/<int:facility_id>', methods=['DELETE'])
@jwt_required()
@verified_owner_required
def delete_facility(facility_id):
    """Delete facility (soft delete)"""
    try:
        owner_id = get_jwt_identity()
        owner_controller.delete_facility(owner_id, facility_id)
        return jsonify({
            "status": "success",
            "message": "Facility deleted successfully"
        }), 200
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

# Court Management APIs
@bp.route('/facilities/<int:facility_id>/courts', methods=['POST'])
@jwt_required()
@verified_owner_required
def create_court(facility_id):
    """Add court to facility"""
    try:
        owner_id = get_jwt_identity()
        schema = CreateCourtSchema()
        data = schema.load(request.json)
        
        court = owner_controller.create_court(owner_id, facility_id, data)
        return jsonify({
            "status": "success",
            "message": "Court created successfully",
            "data": court
        }), 201
    except ValidationError as e:
        return jsonify({
            "status": "error",
            "message": "Validation error",
            "errors": e.messages
        }), 400
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

@bp.route('/courts/<int:court_id>', methods=['PATCH'])
@jwt_required()
@verified_owner_required
def update_court(court_id):
    """Edit court details"""
    try:
        owner_id = get_jwt_identity()
        schema = UpdateCourtSchema()
        data = schema.load(request.json)
        
        court = owner_controller.update_court(owner_id, court_id, data)
        return jsonify({
            "status": "success",
            "message": "Court updated successfully",
            "data": court
        }), 200
    except ValidationError as e:
        return jsonify({
            "status": "error",
            "message": "Validation error",
            "errors": e.messages
        }), 400
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

@bp.route('/courts/<int:court_id>', methods=['DELETE'])
@jwt_required()
@verified_owner_required
def delete_court(court_id):
    """Delete court"""
    try:
        owner_id = get_jwt_identity()
        owner_controller.delete_court(owner_id, court_id)
        return jsonify({
            "status": "success",
            "message": "Court deleted successfully"
        }), 200
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

# Time Slot Management APIs
@bp.route('/courts/<int:court_id>/availability', methods=['POST'])
@jwt_required()
@verified_owner_required
def set_availability(court_id):
    """Set availability for court"""
    try:
        owner_id = get_jwt_identity()
        schema = AvailabilitySchema()
        data = schema.load(request.json)
        
        availability = owner_controller.set_court_availability(owner_id, court_id, data)
        return jsonify({
            "status": "success",
            "message": "Availability set successfully",
            "data": availability
        }), 201
    except ValidationError as e:
        return jsonify({
            "status": "error",
            "message": "Validation error",
            "errors": e.messages
        }), 400
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

@bp.route('/courts/<int:court_id>/availability', methods=['PATCH'])
@jwt_required()
@verified_owner_required
def update_availability(court_id):
    """Update court availability"""
    try:
        owner_id = get_jwt_identity()
        schema = AvailabilitySchema()
        data = schema.load(request.json)
        
        availability = owner_controller.update_court_availability(owner_id, court_id, data)
        return jsonify({
            "status": "success",
            "message": "Availability updated successfully",
            "data": availability
        }), 200
    except ValidationError as e:
        return jsonify({
            "status": "error",
            "message": "Validation error",
            "errors": e.messages
        }), 400
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

@bp.route('/courts/<int:court_id>/block', methods=['POST'])
@jwt_required()
@verified_owner_required
def block_time_slot(court_id):
    """Block specific time slots for maintenance"""
    try:
        owner_id = get_jwt_identity()
        schema = BlockTimeSlotSchema()
        data = schema.load(request.json)
        
        blocked_slot = owner_controller.block_time_slot(owner_id, court_id, data)
        return jsonify({
            "status": "success",
            "message": "Time slot blocked successfully",
            "data": blocked_slot
        }), 201
    except ValidationError as e:
        return jsonify({
            "status": "error",
            "message": "Validation error",
            "errors": e.messages
        }), 400
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

# Booking Overview APIs
@bp.route('/bookings/upcoming', methods=['GET'])
@jwt_required()
@verified_owner_required
def get_upcoming_bookings():
    """List upcoming bookings for owned courts"""
    try:
        owner_id = get_jwt_identity()
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        
        bookings = owner_controller.get_upcoming_bookings(owner_id, page, per_page)
        return jsonify({
            "status": "success",
            "message": "Upcoming bookings retrieved successfully",
            "data": bookings
        }), 200
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

@bp.route('/bookings/past', methods=['GET'])
@jwt_required()
@verified_owner_required
def get_past_bookings():
    """List past bookings for owned courts"""
    try:
        owner_id = get_jwt_identity()
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        
        bookings = owner_controller.get_past_bookings(owner_id, page, per_page)
        return jsonify({
            "status": "success",
            "message": "Past bookings retrieved successfully",
            "data": bookings
        }), 200
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

# Profile APIs
@bp.route('/profile', methods=['GET'])
@jwt_required()
@verified_owner_required
def get_profile():
    """Fetch logged-in owner profile details"""
    try:
        owner_id = get_jwt_identity()
        profile = owner_controller.get_owner_profile(owner_id)
        return jsonify({
            "status": "success",
            "message": "Profile retrieved successfully",
            "data": profile
        }), 200
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

@bp.route('/profile', methods=['PATCH'])
@jwt_required()
@verified_owner_required
def update_profile():
    """Update owner profile"""
    try:
        owner_id = get_jwt_identity()
        schema = UpdateProfileSchema()
        data = schema.load(request.json)
        
        profile = owner_controller.update_owner_profile(owner_id, data)
        return jsonify({
            "status": "success",
            "message": "Profile updated successfully",
            "data": profile
        }), 200
    except ValidationError as e:
        return jsonify({
            "status": "error",
            "message": "Validation error",
            "errors": e.messages
        }), 400
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500
