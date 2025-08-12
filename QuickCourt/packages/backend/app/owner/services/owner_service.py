from datetime import datetime, timedelta
from sqlalchemy import func, and_, or_
from app import db
from app.models import User, Facility, Court, Booking, Review, Amenity, FacilityAmenity
from app.utils.exceptions import BusinessLogicError

class OwnerService:
    """Service layer for facility owner operations"""
    
    def __init__(self):
        pass
    
    def validate_facility_ownership(self, owner_id, facility_id):
        """Validate that a facility belongs to the specified owner"""
        facility = Facility.query.filter_by(
            id=facility_id, owner_id=owner_id
        ).first()
        
        if not facility:
            raise BusinessLogicError("Facility not found or access denied")
        
        return facility
    
    def validate_court_ownership(self, owner_id, court_id):
        """Validate that a court belongs to a facility owned by the specified owner"""
        court = Court.query.join(Facility).filter(
            and_(
                Court.id == court_id,
                Facility.owner_id == owner_id
            )
        ).first()
        
        if not court:
            raise BusinessLogicError("Court not found or access denied")
        
        return court
    
    def get_facility_statistics(self, facility_id):
        """Get comprehensive statistics for a specific facility"""
        try:
            # Get court count
            court_count = Court.query.filter_by(facility_id=facility_id).count()
            
            # Get active court count
            active_court_count = Court.query.filter_by(
                facility_id=facility_id, is_active=True
            ).count()
            
            # Get total bookings
            total_bookings = Booking.query.join(Court).filter(
                Court.facility_id == facility_id
            ).count()
            
            # Get completed bookings
            completed_bookings = Booking.query.join(Court).filter(
                and_(
                    Court.facility_id == facility_id,
                    Booking.status == 'completed'
                )
            ).count()
            
            # Get total revenue
            total_revenue = db.session.query(func.sum(Booking.total_price)).join(Court).filter(
                and_(
                    Court.facility_id == facility_id,
                    Booking.status == 'completed'
                )
            ).scalar()
            
            return {
                "court_count": court_count,
                "active_court_count": active_court_count,
                "total_bookings": total_bookings,
                "completed_bookings": completed_bookings,
                "total_revenue": float(total_revenue) if total_revenue else 0.0
            }
        except Exception as e:
            raise BusinessLogicError(f"Failed to get facility statistics: {str(e)}")
    
    def get_court_utilization(self, court_id, days=30):
        """Get court utilization statistics"""
        try:
            end_date = datetime.utcnow()
            start_date = end_date - timedelta(days=days)
            
            # Get total possible hours (assuming 24-hour availability for simplicity)
            total_possible_hours = days * 24
            
            # Get booked hours
            booked_hours = db.session.query(
                func.sum(
                    func.extract('epoch', Booking.end_time - Booking.start_time) / 3600
                )
            ).filter(
                and_(
                    Booking.court_id == court_id,
                    Booking.start_time >= start_date,
                    Booking.status.in_(['confirmed', 'completed'])
                )
            ).scalar()
            
            booked_hours = float(booked_hours) if booked_hours else 0.0
            utilization_percentage = (booked_hours / total_possible_hours) * 100 if total_possible_hours > 0 else 0
            
            return {
                "total_possible_hours": total_possible_hours,
                "booked_hours": booked_hours,
                "utilization_percentage": round(utilization_percentage, 2),
                "period_days": days
            }
        except Exception as e:
            raise BusinessLogicError(f"Failed to get court utilization: {str(e)}")
    
    def get_booking_analytics(self, owner_id, period='month'):
        """Get booking analytics for the owner's facilities"""
        try:
            if period == 'week':
                start_date = datetime.utcnow() - timedelta(weeks=1)
            elif period == 'month':
                start_date = datetime.utcnow() - timedelta(days=30)
            elif period == 'year':
                start_date = datetime.utcnow() - timedelta(days=365)
            else:
                start_date = datetime.utcnow() - timedelta(days=30)
            
            # Get courts owned by the owner
            owner_courts = Court.query.join(Facility).filter(
                Facility.owner_id == owner_id
            ).all()
            court_ids = [court.id for court in owner_courts]
            
            if not court_ids:
                return {
                    "total_bookings": 0,
                    "total_revenue": 0.0,
                    "average_booking_value": 0.0,
                    "top_courts": [],
                    "booking_status_distribution": {}
                }
            
            # Get total bookings and revenue
            bookings_data = db.session.query(
                func.count(Booking.id).label('total_bookings'),
                func.sum(Booking.total_price).label('total_revenue')
            ).filter(
                and_(
                    Booking.court_id.in_(court_ids),
                    Booking.start_time >= start_date
                )
            ).first()
            
            total_bookings = bookings_data.total_bookings or 0
            total_revenue = float(bookings_data.total_revenue) if bookings_data.total_revenue else 0.0
            average_booking_value = total_revenue / total_bookings if total_bookings > 0 else 0.0
            
            # Get top performing courts
            top_courts = db.session.query(
                Court.name.label('court_name'),
                func.count(Booking.id).label('booking_count'),
                func.sum(Booking.total_price).label('revenue')
            ).join(Booking).filter(
                and_(
                    Court.id.in_(court_ids),
                    Booking.start_time >= start_date
                )
            ).group_by(Court.id, Court.name).order_by(
                func.count(Booking.id).desc()
            ).limit(5).all()
            
            top_courts_data = [
                {
                    "court_name": court.court_name,
                    "booking_count": court.booking_count,
                    "revenue": float(court.revenue) if court.revenue else 0.0
                }
                for court in top_courts
            ]
            
            # Get booking status distribution
            status_distribution = db.session.query(
                Booking.status,
                func.count(Booking.id).label('count')
            ).filter(
                and_(
                    Booking.court_id.in_(court_ids),
                    Booking.start_time >= start_date
                )
            ).group_by(Booking.status).all()
            
            status_dist = {
                status.status: status.count for status in status_distribution
            }
            
            return {
                "total_bookings": total_bookings,
                "total_revenue": total_revenue,
                "average_booking_value": round(average_booking_value, 2),
                "top_courts": top_courts_data,
                "booking_status_distribution": status_dist,
                "period": period
            }
        except Exception as e:
            raise BusinessLogicError(f"Failed to get booking analytics: {str(e)}")
    
    def get_revenue_forecast(self, owner_id, days=30):
        """Get revenue forecast based on historical data"""
        try:
            # Get historical revenue data
            end_date = datetime.utcnow()
            start_date = end_date - timedelta(days=days)
            
            owner_courts = Court.query.join(Facility).filter(
                Facility.owner_id == owner_id
            ).all()
            court_ids = [court.id for court in owner_courts]
            
            if not court_ids:
                return {
                    "forecasted_revenue": 0.0,
                    "confidence_level": "low",
                    "factors": []
                }
            
            # Get daily revenue
            daily_revenue = db.session.query(
                func.date(Booking.start_time).label('date'),
                func.sum(Booking.total_price).label('revenue')
            ).filter(
                and_(
                    Booking.court_id.in_(court_ids),
                    Booking.start_time >= start_date,
                    Booking.status == 'completed'
                )
            ).group_by(func.date(Booking.start_time)).all()
            
            if not daily_revenue:
                return {
                    "forecasted_revenue": 0.0,
                    "confidence_level": "low",
                    "factors": ["No historical data available"]
                }
            
            # Calculate average daily revenue
            total_revenue = sum(float(day.revenue) for day in daily_revenue)
            avg_daily_revenue = total_revenue / len(daily_revenue)
            
            # Simple forecast: average daily revenue * number of days
            forecasted_revenue = avg_daily_revenue * days
            
            # Determine confidence level based on data consistency
            revenue_values = [float(day.revenue) for day in daily_revenue]
            variance = sum((x - avg_daily_revenue) ** 2 for x in revenue_values) / len(revenue_values)
            std_dev = variance ** 0.5
            
            if std_dev < avg_daily_revenue * 0.2:
                confidence_level = "high"
            elif std_dev < avg_daily_revenue * 0.5:
                confidence_level = "medium"
            else:
                confidence_level = "low"
            
            factors = [
                f"Based on {len(daily_revenue)} days of historical data",
                f"Average daily revenue: ${avg_daily_revenue:.2f}",
                f"Revenue variance: ${std_dev:.2f}"
            ]
            
            return {
                "forecasted_revenue": round(forecasted_revenue, 2),
                "confidence_level": confidence_level,
                "factors": factors,
                "forecast_period_days": days
            }
        except Exception as e:
            raise BusinessLogicError(f"Failed to get revenue forecast: {str(e)}")
    
    def get_maintenance_schedule(self, court_id):
        """Get maintenance schedule for a court"""
        try:
            # This would typically involve a MaintenanceSchedule model
            # For now, return a placeholder structure
            return {
                "court_id": court_id,
                "last_maintenance": None,
                "next_maintenance": None,
                "maintenance_history": [],
                "recommended_schedule": "Every 6 months"
            }
        except Exception as e:
            raise BusinessLogicError(f"Failed to get maintenance schedule: {str(e)}")
    
    def update_maintenance_schedule(self, court_id, maintenance_data):
        """Update maintenance schedule for a court"""
        try:
            # This would typically involve updating a MaintenanceSchedule model
            # For now, return a success message
            return {
                "court_id": court_id,
                "message": "Maintenance schedule updated successfully",
                "data": maintenance_data
            }
        except Exception as e:
            raise BusinessLogicError(f"Failed to update maintenance schedule: {str(e)}")
    
    def get_facility_performance_metrics(self, facility_id):
        """Get comprehensive performance metrics for a facility"""
        try:
            # Get basic stats
            basic_stats = self.get_facility_statistics(facility_id)
            
            # Get courts in the facility
            courts = Court.query.filter_by(facility_id=facility_id).all()
            
            # Get court-specific metrics
            court_metrics = []
            for court in courts:
                utilization = self.get_court_utilization(court.id)
                court_metrics.append({
                    "court_id": court.id,
                    "court_name": court.name,
                    "utilization": utilization,
                    "is_active": court.is_active
                })
            
            # Calculate facility-wide metrics
            total_courts = len(courts)
            active_courts = sum(1 for court in courts if court.is_active)
            overall_utilization = sum(
                metric["utilization"]["utilization_percentage"] 
                for metric in court_metrics
            ) / total_courts if total_courts > 0 else 0
            
            return {
                "facility_id": facility_id,
                "basic_stats": basic_stats,
                "court_metrics": court_metrics,
                "facility_metrics": {
                    "total_courts": total_courts,
                    "active_courts": active_courts,
                    "overall_utilization": round(overall_utilization, 2),
                    "performance_score": self._calculate_performance_score(basic_stats, overall_utilization)
                }
            }
        except Exception as e:
            raise BusinessLogicError(f"Failed to get facility performance metrics: {str(e)}")
    
    def _calculate_performance_score(self, basic_stats, utilization):
        """Calculate a performance score based on various metrics"""
        try:
            # Simple scoring algorithm
            score = 0
            
            # Revenue score (0-40 points)
            if basic_stats["total_revenue"] > 0:
                revenue_score = min(40, (basic_stats["total_revenue"] / 1000) * 10)
                score += revenue_score
            
            # Utilization score (0-30 points)
            utilization_score = min(30, utilization)
            score += utilization_score
            
            # Court efficiency score (0-20 points)
            if basic_stats["total_courts"] > 0:
                efficiency = (basic_stats["completed_bookings"] / basic_stats["total_bookings"]) * 100
                efficiency_score = min(20, efficiency / 5)
                score += efficiency_score
            
            # Activity score (0-10 points)
            if basic_stats["total_bookings"] > 0:
                activity_score = min(10, basic_stats["total_bookings"] / 10)
                score += activity_score
            
            return round(score, 1)
        except:
            return 0.0
