"""
Reviews module for QuickCourt backend.
"""

from datetime import datetime
from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models import Review, User, Facility, Court
from app.utils import validate_json_request, success_response, error_response, user_required
from app.notifications import create_in_app_notification, NotificationType

def create_review():
    """Create a new review for a facility."""
    try:
        data = request.get_json()
        current_user_id = get_jwt_identity()
        
        # Validate required fields
        required_fields = ['facility_id', 'rating', 'comment']
        for field in required_fields:
            if field not in data:
                return error_response(f"Missing required field: {field}")
        
        facility_id = data['facility_id']
        rating = data['rating']
        comment = data.get('comment', '').strip()
        
        # Validate rating
        if not isinstance(rating, int) or rating < 1 or rating > 5:
            return error_response("Rating must be an integer between 1 and 5")
        
        # Check if facility exists
        facility = Facility.query.get(facility_id)
        if not facility:
            return error_response("Facility not found")
        
        # Check if user has already reviewed this facility
        existing_review = Review.query.filter_by(
            user_id=current_user_id,
            facility_id=facility_id
        ).first()
        
        if existing_review:
            return error_response("You have already reviewed this facility")
        
        # Check if user has booked this facility (optional validation)
        # This could be enhanced to only allow reviews from users who have booked
        
        # Create review
        review = Review(
            user_id=current_user_id,
            facility_id=facility_id,
            rating=rating,
            comment=comment
        )
        
        db.session.add(review)
        db.session.commit()
        
        # Notify facility owner
        if facility.owner_id:
            create_in_app_notification(
                facility.owner_id,
                NotificationType.REVIEW_RECEIVED,
                "New Review Received",
                f"Your facility '{facility.name}' received a new {rating}-star review",
                {'facility_id': facility_id, 'rating': rating}
            )
        
        return success_response(
            data=review.to_dict(),
            message="Review created successfully",
            status_code=201
        )
        
    except Exception as e:
        db.session.rollback()
        return error_response(f"Failed to create review: {str(e)}")

def get_facility_reviews(facility_id):
    """Get all reviews for a specific facility."""
    try:
        # Check if facility exists
        facility = Facility.query.get(facility_id)
        if not facility:
            return error_response("Facility not found")
        
        # Get page and per_page from query parameters
        page = request.args.get('page', 1, type=int)
        per_page = min(request.args.get('per_page', 10, type=int), 50)
        
        # Query reviews with pagination
        reviews_query = Review.query.filter_by(facility_id=facility_id).order_by(
            Review.created_at.desc()
        )
        
        # Get total count
        total_reviews = reviews_query.count()
        
        # Paginate
        reviews = reviews_query.offset((page - 1) * per_page).limit(per_page).all()
        
        # Calculate average rating
        avg_rating = db.session.query(
            db.func.avg(Review.rating)
        ).filter_by(facility_id=facility_id).scalar()
        
        # Prepare response data
        reviews_data = []
        for review in reviews:
            user = User.query.get(review.user_id)
            review_data = review.to_dict()
            review_data['user_name'] = user.full_name if user else 'Anonymous'
            review_data['user_avatar'] = user.avatar_url if user else None
            reviews_data.append(review_data)
        
        response_data = {
            'reviews': reviews_data,
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': total_reviews,
                'pages': (total_reviews + per_page - 1) // per_page
            },
            'summary': {
                'total_reviews': total_reviews,
                'average_rating': float(avg_rating) if avg_rating else 0,
                'rating_distribution': get_rating_distribution(facility_id)
            }
        }
        
        return success_response(data=response_data)
        
    except Exception as e:
        return error_response(f"Failed to get reviews: {str(e)}")

def get_user_reviews():
    """Get reviews written by the current user."""
    try:
        current_user_id = get_jwt_identity()
        
        # Get page and per_page from query parameters
        page = request.args.get('page', 1, type=int)
        per_page = min(request.args.get('per_page', 10, type=int), 50)
        
        # Query user's reviews
        reviews_query = Review.query.filter_by(user_id=current_user_id).order_by(
            Review.created_at.desc()
        )
        
        # Paginate
        reviews = reviews_query.offset((page - 1) * per_page).limit(per_page).all()
        
        # Prepare response data
        reviews_data = []
        for review in reviews:
            facility = Facility.query.get(review.facility_id)
            review_data = review.to_dict()
            review_data['facility_name'] = facility.name if facility else 'Unknown Facility'
            reviews_data.append(review_data)
        
        return success_response(data=reviews_data)
        
    except Exception as e:
        return error_response(f"Failed to get user reviews: {str(e)}")

def update_review(review_id):
    """Update a user's own review."""
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()
        
        # Get review
        review = Review.query.get(review_id)
        if not review:
            return error_response("Review not found")
        
        # Check ownership
        if review.user_id != current_user_id:
            return error_response("You can only update your own reviews")
        
        # Update fields
        if 'rating' in data:
            rating = data['rating']
            if not isinstance(rating, int) or rating < 1 or rating > 5:
                return error_response("Rating must be an integer between 1 and 5")
            review.rating = rating
        
        if 'comment' in data:
            review.comment = data['comment'].strip()
        
        review.updated_at = datetime.utcnow()
        
        db.session.commit()
        
        return success_response(
            data=review.to_dict(),
            message="Review updated successfully"
        )
        
    except Exception as e:
        db.session.rollback()
        return error_response(f"Failed to update review: {str(e)}")

def delete_review(review_id):
    """Delete a user's own review."""
    try:
        current_user_id = get_jwt_identity()
        
        # Get review
        review = Review.query.get(review_id)
        if not review:
            return error_response("Review not found")
        
        # Check ownership
        if review.user_id != current_user_id:
            return error_response("You can only delete your own reviews")
        
        db.session.delete(review)
        db.session.commit()
        
        return success_response(message="Review deleted successfully")
        
    except Exception as e:
        db.session.rollback()
        return error_response(f"Failed to delete review: {str(e)}")

def get_rating_distribution(facility_id):
    """Get rating distribution for a facility."""
    try:
        distribution = db.session.query(
            Review.rating,
            db.func.count(Review.id).label('count')
        ).filter_by(facility_id=facility_id).group_by(Review.rating).all()
        
        # Initialize distribution with all ratings
        rating_dist = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0}
        
        # Fill in actual counts
        for rating, count in distribution:
            rating_dist[rating] = count
        
        return rating_dist
        
    except Exception as e:
        return {1: 0, 2: 0, 3: 0, 4: 0, 5: 0}

def get_recent_reviews(limit=10):
    """Get recent reviews across all facilities."""
    try:
        reviews = Review.query.order_by(Review.created_at.desc()).limit(limit).all()
        
        reviews_data = []
        for review in reviews:
            user = User.query.get(review.user_id)
            facility = Facility.query.get(review.facility_id)
            
            review_data = review.to_dict()
            review_data['user_name'] = user.full_name if user else 'Anonymous'
            review_data['facility_name'] = facility.name if facility else 'Unknown Facility'
            reviews_data.append(review_data)
        
        return success_response(data=reviews_data)
        
    except Exception as e:
        return error_response(f"Failed to get recent reviews: {str(e)}")

def get_top_rated_facilities(limit=10):
    """Get top-rated facilities based on average rating."""
    try:
        # Query facilities with their average ratings
        top_facilities = db.session.query(
            Facility.id,
            Facility.name,
            Facility.short_location,
            db.func.avg(Review.rating).label('avg_rating'),
            db.func.count(Review.id).label('review_count')
        ).outerjoin(Review).group_by(
            Facility.id, Facility.name, Facility.short_location
        ).filter(
            Facility.status == 'approved'
        ).having(
            db.func.count(Review.id) >= 3  # Minimum 3 reviews
        ).order_by(
            db.func.avg(Review.rating).desc(),
            db.func.count(Review.id).desc()
        ).limit(limit).all()
        
        facilities_data = []
        for fid, name, location, avg_rating, review_count in top_facilities:
            facilities_data.append({
                'facility_id': fid,
                'name': name,
                'location': location,
                'average_rating': float(avg_rating) if avg_rating else 0,
                'review_count': review_count
            })
        
        return success_response(data=facilities_data)
        
    except Exception as e:
        return error_response(f"Failed to get top-rated facilities: {str(e)}")
