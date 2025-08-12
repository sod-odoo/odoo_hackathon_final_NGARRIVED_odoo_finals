"""
Review routes for QuickCourt backend.
"""

from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.reviews import bp
from app.models import Review, Facility, User
from app import db
from app.utils import success_response, error_response
from datetime import datetime

@bp.route('/', methods=['POST'])
@jwt_required()
def create_review_route():
    """Create a new review for a facility"""
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()
        
        # Validate required fields
        if not data.get('facility_id') or not data.get('rating'):
            return error_response('Facility ID and rating are required', 400)
        
        facility_id = data['facility_id']
        rating = data['rating']
        comment = data.get('comment', '')
        
        # Validate rating range
        if not (1 <= rating <= 5):
            return error_response('Rating must be between 1 and 5', 400)
        
        # Check if facility exists
        facility = Facility.query.filter_by(
            id=facility_id, 
            status='approved'
        ).first()
        
        if not facility:
            return error_response('Facility not found', 404)
        
        # Check if user has already reviewed this facility
        existing_review = Review.query.filter_by(
            user_id=current_user_id,
            facility_id=facility_id
        ).first()
        
        if existing_review:
            return error_response('You have already reviewed this facility', 400)
        
        # Create new review
        review = Review(
            user_id=current_user_id,
            facility_id=facility_id,
            rating=rating,
            comment=comment
        )
        
        db.session.add(review)
        db.session.commit()
        
        return success_response({
            'message': 'Review created successfully',
            'review': review.to_dict()
        }, 201)
        
    except Exception as e:
        db.session.rollback()
        return error_response(f'Failed to create review: {str(e)}', 500)

@bp.route('/facility/<int:facility_id>', methods=['GET'])
def get_facility_reviews_route(facility_id):
    """Get all reviews for a specific facility"""
    try:
        # Check if facility exists
        facility = Facility.query.filter_by(
            id=facility_id, 
            status='approved'
        ).first()
        
        if not facility:
            return error_response('Facility not found', 404)
        
        # Get query parameters
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        
        # Get reviews with pagination
        query = Review.query.filter_by(facility_id=facility_id).order_by(
            Review.created_at.desc()
        )
        
        total = query.count()
        reviews = query.offset((page - 1) * per_page).limit(per_page).all()
        
        # Prepare response data
        reviews_data = []
        for review in reviews:
            review_data = {
                'id': review.id,
                'rating': review.rating,
                'comment': review.comment,
                'created_at': review.created_at.isoformat() if review.created_at else None,
                'user': {
                    'name': review.user.full_name,
                    'avatar': review.user.avatar_url
                }
            }
            reviews_data.append(review_data)
        
        return success_response({
            'reviews': reviews_data,
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': total,
                'pages': (total + per_page - 1) // per_page
            }
        })
        
    except Exception as e:
        return error_response(f'Failed to get facility reviews: {str(e)}', 500)

@bp.route('/my-reviews', methods=['GET'])
@jwt_required()
def get_user_reviews_route():
    """Get current user's reviews"""
    try:
        current_user_id = get_jwt_identity()
        
        # Get query parameters
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        
        # Get user's reviews with pagination
        query = Review.query.filter_by(user_id=current_user_id).order_by(
            Review.created_at.desc()
        )
        
        total = query.count()
        reviews = query.offset((page - 1) * per_page).limit(per_page).all()
        
        # Prepare response data
        reviews_data = []
        for review in reviews:
            review_data = {
                'id': review.id,
                'rating': review.rating,
                'comment': review.comment,
                'created_at': review.created_at.isoformat() if review.created_at else None,
                'facility': {
                    'id': review.facility.id,
                    'name': review.facility.name,
                    'address': review.facility.address
                }
            }
            reviews_data.append(review_data)
        
        return success_response({
            'reviews': reviews_data,
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': total,
                'pages': (total + per_page - 1) // per_page
            }
        })
        
    except Exception as e:
        return error_response(f'Failed to get user reviews: {str(e)}', 500)

@bp.route('/<int:review_id>', methods=['PUT'])
@jwt_required()
def update_review_route(review_id):
    """Update a user's review"""
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()
        
        # Find review
        review = Review.query.filter_by(
            id=review_id,
            user_id=current_user_id
        ).first()
        
        if not review:
            return error_response('Review not found', 404)
        
        # Update fields
        if 'rating' in data:
            rating = data['rating']
            if not (1 <= rating <= 5):
                return error_response('Rating must be between 1 and 5', 400)
            review.rating = rating
        
        if 'comment' in data:
            review.comment = data['comment']
        
        db.session.commit()
        
        return success_response({
            'message': 'Review updated successfully',
            'review': review.to_dict()
        })
        
    except Exception as e:
        db.session.rollback()
        return error_response(f'Failed to update review: {str(e)}', 500)

@bp.route('/<int:review_id>', methods=['DELETE'])
@jwt_required()
def delete_review_route(review_id):
    """Delete a user's review"""
    try:
        current_user_id = get_jwt_identity()
        
        # Find review
        review = Review.query.filter_by(
            id=review_id,
            user_id=current_user_id
        ).first()
        
        if not review:
            return error_response('Review not found', 404)
        
        db.session.delete(review)
        db.session.commit()
        
        return success_response({
            'message': 'Review deleted successfully'
        })
        
    except Exception as e:
        db.session.rollback()
        return error_response(f'Failed to delete review: {str(e)}', 500)

@bp.route('/recent', methods=['GET'])
def get_recent_reviews_route():
    """Get recent reviews across all facilities"""
    try:
        # Get recent reviews
        reviews = Review.query.order_by(
            Review.created_at.desc()
        ).limit(10).all()
        
        # Prepare response data
        reviews_data = []
        for review in reviews:
            review_data = {
                'id': review.id,
                'rating': review.rating,
                'comment': review.comment,
                'created_at': review.created_at.isoformat() if review.created_at else None,
                'user': {
                    'name': review.user.full_name,
                    'avatar': review.user.avatar_url
                },
                'facility': {
                    'id': review.facility.id,
                    'name': review.facility.name
                }
            }
            reviews_data.append(review_data)
        
        return success_response({
            'reviews': reviews_data
        })
        
    except Exception as e:
        return error_response(f'Failed to get recent reviews: {str(e)}', 500)

@bp.route('/top-facilities', methods=['GET'])
def get_top_rated_facilities_route():
    """Get top-rated facilities based on average rating"""
    try:
        from sqlalchemy import func, desc
        
        # Get facilities with highest average ratings
        top_facilities = db.session.query(
            Facility,
            func.avg(Review.rating).label('avg_rating'),
            func.count(Review.id).label('review_count')
        ).join(Review).filter(
            Facility.status == 'approved'
        ).group_by(Facility.id).having(
            func.count(Review.id) >= 3  # At least 3 reviews
        ).order_by(
            func.avg(Review.rating).desc() # Changed to desc() for average rating
        ).limit(10).all()
        
        facilities_data = []
        for facility, avg_rating, review_count in top_facilities:
            facility_data = {
                'id': facility.id,
                'name': facility.name,
                'address': facility.address,
                'average_rating': round(avg_rating, 1),
                'total_reviews': review_count
            }
            facilities_data.append(facility_data)
        
        return success_response({
            'facilities': facilities_data
        })
        
    except Exception as e:
        return error_response(f'Failed to get top facilities: {str(e)}', 500)
