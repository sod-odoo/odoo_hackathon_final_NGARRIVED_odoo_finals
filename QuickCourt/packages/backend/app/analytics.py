"""
Analytics and statistics module for QuickCourt backend.
"""

from datetime import datetime, timedelta
from sqlalchemy import func, and_, extract
from app import db
from app.models import User, Facility, Court, Booking, Review, Amenity

class Analytics:
    """Analytics class for generating business intelligence."""
    
    @staticmethod
    def get_user_statistics():
        """Get user statistics."""
        total_users = User.query.count()
        new_users_today = User.query.filter(
            func.date(User.created_at) == func.date(func.now())
        ).count()
        
        new_users_this_week = User.query.filter(
            User.created_at >= func.date(func.now() - timedelta(days=7))
        ).count()
        
        new_users_this_month = User.query.filter(
            extract('month', User.created_at) == extract('month', func.now()),
            extract('year', User.created_at) == extract('year', func.now())
        ).count()
        
        role_distribution = db.session.query(
            User.role,
            func.count(User.id).label('count')
        ).group_by(User.role).all()
        
        return {
            'total_users': total_users,
            'new_users_today': new_users_today,
            'new_users_this_week': new_users_this_week,
            'new_users_this_month': new_users_this_month,
            'role_distribution': {role: count for role, count in role_distribution}
        }
    
    @staticmethod
    def get_facility_statistics():
        """Get facility statistics."""
        total_facilities = Facility.query.count()
        approved_facilities = Facility.query.filter_by(status='approved').count()
        pending_facilities = Facility.query.filter_by(status='pending').count()
        rejected_facilities = Facility.query.filter_by(status='rejected').count()
        
        total_courts = Court.query.count()
        active_courts = Court.query.filter_by(is_active=True).count()
        
        # Average rating by facility
        facility_ratings = db.session.query(
            Facility.id,
            Facility.name,
            func.avg(Review.rating).label('avg_rating'),
            func.count(Review.id).label('review_count')
        ).outerjoin(Review).group_by(Facility.id, Facility.name).all()
        
        return {
            'total_facilities': total_facilities,
            'approved_facilities': approved_facilities,
            'pending_facilities': pending_facilities,
            'rejected_facilities': rejected_facilities,
            'total_courts': total_courts,
            'active_courts': active_courts,
            'facility_ratings': [
                {
                    'facility_id': fid,
                    'name': name,
                    'avg_rating': float(avg_rating) if avg_rating else 0,
                    'review_count': review_count
                }
                for fid, name, avg_rating, review_count in facility_ratings
            ]
        }
    
    @staticmethod
    def get_booking_statistics():
        """Get booking statistics."""
        total_bookings = Booking.query.count()
        
        # Bookings by status
        bookings_by_status = db.session.query(
            Booking.status,
            func.count(Booking.id).label('count')
        ).group_by(Booking.status).all()
        
        # Bookings by date (last 30 days)
        thirty_days_ago = datetime.utcnow() - timedelta(days=30)
        recent_bookings = Booking.query.filter(
            Booking.created_at >= thirty_days_ago
        ).count()
        
        # Average booking value
        avg_booking_value = db.session.query(
            func.avg(Booking.total_price)
        ).scalar()
        
        return {
            'total_bookings': total_bookings,
            'recent_bookings_30_days': recent_bookings,
            'bookings_by_status': {status: count for status, count in bookings_by_status},
            'avg_booking_value': float(avg_booking_value) if avg_booking_value else 0
        }
    
    @staticmethod
    def get_revenue_statistics():
        """Get revenue statistics."""
        total_revenue = db.session.query(
            func.sum(Booking.total_price)
        ).filter_by(status='confirmed').scalar()
        
        # Revenue by month (last 12 months)
        revenue_by_month = []
        for i in range(12):
            month_start = datetime.utcnow().replace(day=1) - timedelta(days=30*i)
            month_end = month_start.replace(day=1) + timedelta(days=32)
            month_end = month_end.replace(day=1) - timedelta(days=1)
            
            monthly_revenue = db.session.query(
                func.sum(Booking.total_price)
            ).filter(
                and_(
                    Booking.created_at >= month_start,
                    Booking.created_at <= month_end,
                    Booking.status == 'confirmed'
                )
            ).scalar()
            
            revenue_by_month.append({
                'month': month_start.strftime('%Y-%m'),
                'revenue': float(monthly_revenue) if monthly_revenue else 0
            })
        
        return {
            'total_revenue': float(total_revenue) if total_revenue else 0,
            'revenue_by_month': revenue_by_month
        }
    
    @staticmethod
    def get_sport_statistics():
        """Get statistics by sport type."""
        sports_stats = db.session.query(
            Court.sport_type,
            func.count(Court.id).label('court_count'),
            func.avg(Court.price_per_hour).label('avg_price'),
            func.count(Booking.id).label('booking_count')
        ).outerjoin(Booking).group_by(Court.sport_type).all()
        
        return [
            {
                'sport': sport,
                'court_count': court_count,
                'avg_price': float(avg_price) if avg_price else 0,
                'booking_count': booking_count
            }
            for sport, court_count, avg_price, booking_count in sports_stats
        ]
    
    @staticmethod
    def get_location_statistics():
        """Get statistics by location."""
        location_stats = db.session.query(
            Facility.short_location,
            func.count(Facility.id).label('facility_count'),
            func.avg(Review.rating).label('avg_rating')
        ).outerjoin(Review).group_by(Facility.short_location).all()
        
        return [
            {
                'location': location,
                'facility_count': facility_count,
                'avg_rating': float(avg_rating) if avg_rating else 0
            }
            for location, facility_count, avg_rating in location_stats
            if location is not None
        ]
    
    @staticmethod
    def get_dashboard_summary():
        """Get summary statistics for dashboard."""
        user_stats = Analytics.get_user_statistics()
        facility_stats = Analytics.get_facility_statistics()
        booking_stats = Analytics.get_booking_statistics()
        revenue_stats = Analytics.get_revenue_statistics()
        
        return {
            'users': {
                'total': user_stats['total_users'],
                'new_today': user_stats['new_users_today'],
                'new_this_week': user_stats['new_users_this_week']
            },
            'facilities': {
                'total': facility_stats['total_facilities'],
                'approved': facility_stats['approved_facilities'],
                'pending': facility_stats['pending_facilities']
            },
            'bookings': {
                'total': booking_stats['total_bookings'],
                'recent_30_days': booking_stats['recent_bookings_30_days']
            },
            'revenue': {
                'total': revenue_stats['total_revenue']
            }
        }
    
    @staticmethod
    def get_trends(days=30):
        """Get trends over the specified number of days."""
        end_date = datetime.utcnow()
        start_date = end_date - timedelta(days=days)
        
        # User registration trend
        user_trend = db.session.query(
            func.date(User.created_at).label('date'),
            func.count(User.id).label('count')
        ).filter(
            User.created_at >= start_date
        ).group_by(func.date(User.created_at)).all()
        
        # Booking trend
        booking_trend = db.session.query(
            func.date(Booking.created_at).label('date'),
            func.count(Booking.id).label('count')
        ).filter(
            Booking.created_at >= start_date
        ).group_by(func.date(Booking.created_at)).all()
        
        return {
            'user_registrations': [
                {'date': date.strftime('%Y-%m-%d'), 'count': count}
                for date, count in user_trend
            ],
            'bookings': [
                {'date': date.strftime('%Y-%m-%d'), 'count': count}
                for date, count in booking_trend
            ]
        }

def get_facility_owner_analytics(owner_id):
    """Get analytics for a specific facility owner."""
    facilities = Facility.query.filter_by(owner_id=owner_id).all()
    facility_ids = [f.id for f in facilities]
    
    if not facility_ids:
        return {}
    
    # Court statistics
    courts = Court.query.filter(Court.facility_id.in_(facility_ids)).all()
    total_courts = len(courts)
    active_courts = len([c for c in courts if c.is_active])
    
    # Booking statistics
    total_bookings = Booking.query.filter(
        Booking.court_id.in_([c.id for c in courts])
    ).count()
    
    confirmed_bookings = Booking.query.filter(
        and_(
            Booking.court_id.in_([c.id for c in courts]),
            Booking.status == 'confirmed'
        )
    ).count()
    
    # Revenue statistics
    total_revenue = db.session.query(
        func.sum(Booking.total_price)
    ).filter(
        and_(
            Booking.court_id.in_([c.id for c in courts]),
            Booking.status == 'confirmed'
        )
    ).scalar()
    
    # Review statistics
    total_reviews = Review.query.filter(
        Review.facility_id.in_(facility_ids)
    ).count()
    
    avg_rating = db.session.query(
        func.avg(Review.rating)
    ).filter(
        Review.facility_id.in_(facility_ids)
    ).scalar()
    
    return {
        'facilities': len(facilities),
        'courts': {
            'total': total_courts,
            'active': active_courts
        },
        'bookings': {
            'total': total_bookings,
            'confirmed': confirmed_bookings,
            'confirmation_rate': (confirmed_bookings / total_bookings * 100) if total_bookings > 0 else 0
        },
        'revenue': {
            'total': float(total_revenue) if total_revenue else 0
        },
        'reviews': {
            'total': total_reviews,
            'avg_rating': float(avg_rating) if avg_rating else 0
        }
    }
