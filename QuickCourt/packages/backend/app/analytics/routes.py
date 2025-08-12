"""
Analytics routes for QuickCourt backend.
"""

from flask import request
from flask_jwt_extended import jwt_required
from app.analytics import bp
from app.analytics import Analytics, get_facility_owner_analytics
from app.utils import success_response, error_response, admin_required, user_required

@bp.route('/dashboard', methods=['GET'])
@jwt_required()
@admin_required
def dashboard_analytics():
    """Get dashboard analytics for admin."""
    try:
        summary = Analytics.get_dashboard_summary()
        trends = Analytics.get_trends(days=30)
        
        response_data = {
            'summary': summary,
            'trends': trends
        }
        
        return success_response(data=response_data)
        
    except Exception as e:
        return error_response(f"Failed to get dashboard analytics: {str(e)}")

@bp.route('/users', methods=['GET'])
@jwt_required()
@admin_required
def user_analytics():
    """Get user analytics."""
    try:
        user_stats = Analytics.get_user_statistics()
        return success_response(data=user_stats)
        
    except Exception as e:
        return error_response(f"Failed to get user analytics: {str(e)}")

@bp.route('/facilities', methods=['GET'])
@jwt_required()
@admin_required
def facility_analytics():
    """Get facility analytics."""
    try:
        facility_stats = Analytics.get_facility_statistics()
        return success_response(data=facility_stats)
        
    except Exception as e:
        return error_response(f"Failed to get facility analytics: {str(e)}")

@bp.route('/bookings', methods=['GET'])
@jwt_required()
@admin_required
def booking_analytics():
    """Get booking analytics."""
    try:
        booking_stats = Analytics.get_booking_statistics()
        return success_response(data=booking_stats)
        
    except Exception as e:
        return error_response(f"Failed to get booking analytics: {str(e)}")

@bp.route('/revenue', methods=['GET'])
@jwt_required()
@admin_required
def revenue_analytics():
    """Get revenue analytics."""
    try:
        revenue_stats = Analytics.get_revenue_statistics()
        return success_response(data=revenue_stats)
        
    except Exception as e:
        return error_response(f"Failed to get revenue analytics: {str(e)}")

@bp.route('/sports', methods=['GET'])
@jwt_required()
@admin_required
def sports_analytics():
    """Get sports analytics."""
    try:
        sports_stats = Analytics.get_sport_statistics()
        return success_response(data=sports_stats)
        
    except Exception as e:
        return error_response(f"Failed to get sports analytics: {str(e)}")

@bp.route('/locations', methods=['GET'])
@jwt_required()
@admin_required
def location_analytics():
    """Get location analytics."""
    try:
        location_stats = Analytics.get_location_statistics()
        return success_response(data=location_stats)
        
    except Exception as e:
        return error_response(f"Failed to get location analytics: {str(e)}")

@bp.route('/trends', methods=['GET'])
@jwt_required()
@admin_required
def trends_analytics():
    """Get trends analytics."""
    try:
        days = request.args.get('days', 30, type=int)
        trends = Analytics.get_trends(days=days)
        return success_response(data=trends)
        
    except Exception as e:
        return error_response(f"Failed to get trends analytics: {str(e)}")

@bp.route('/facility-owner/<int:owner_id>', methods=['GET'])
@jwt_required()
@user_required
def facility_owner_analytics(owner_id):
    """Get analytics for a specific facility owner."""
    try:
        # Check if current user is the owner or admin
        from flask_jwt_extended import get_jwt_identity
        from app.models import User
        
        current_user_id = get_jwt_identity()
        current_user = User.query.get(current_user_id)
        
        if current_user.role != 'admin' and current_user_id != owner_id:
            return error_response("Access denied", status_code=403)
        
        analytics = get_facility_owner_analytics(owner_id)
        return success_response(data=analytics)
        
    except Exception as e:
        return error_response(f"Failed to get facility owner analytics: {str(e)}")

@bp.route('/my-facilities', methods=['GET'])
@jwt_required()
@user_required
def my_facility_analytics():
    """Get analytics for current user's facilities."""
    try:
        from flask_jwt_extended import get_jwt_identity
        
        current_user_id = get_jwt_identity()
        analytics = get_facility_owner_analytics(current_user_id)
        return success_response(data=analytics)
        
    except Exception as e:
        return error_response(f"Failed to get facility analytics: {str(e)}")

@bp.route('/export', methods=['GET'])
@jwt_required()
@admin_required
def export_analytics():
    """Export analytics data."""
    try:
        # Get export parameters
        data_type = request.args.get('type', 'summary')
        format_type = request.args.get('format', 'json')
        date_from = request.args.get('from')
        date_to = request.args.get('to')
        
        # This would implement actual data export functionality
        # For now, return a placeholder response
        
        return success_response(
            data={
                'message': 'Export functionality to be implemented',
                'parameters': {
                    'type': data_type,
                    'format': format_type,
                    'from': date_from,
                    'to': date_to
                }
            }
        )
        
    except Exception as e:
        return error_response(f"Failed to export analytics: {str(e)}")
