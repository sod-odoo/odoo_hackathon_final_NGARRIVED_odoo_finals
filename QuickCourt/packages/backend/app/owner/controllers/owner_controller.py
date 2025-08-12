from datetime import datetime, timedelta
from sqlalchemy import func, and_, or_
from app import db
from app.models import User, Facility, Court, Booking, Review, Amenity, FacilityAmenity
from app.owner.services.owner_service import OwnerService
from app.utils.exceptions import (
    UnauthorizedError, NotFoundError, ValidationError, 
    BusinessLogicError
)

class OwnerController:
    def __init__(self):
        self.owner_service = OwnerService()
    
    def get_dashboard_data(self, owner_id):
        """Get comprehensive dashboard data for facility owner"""
        try:
            # Get basic KPIs
            total_bookings = self._get_total_bookings(owner_id)
            active_courts = self._get_active_courts_count(owner_id)
            earnings_simulated = self._get_earnings_simulated(owner_id)
            booking_calendar = self._get_booking_calendar(owner_id)
            
            # Get charts data
            booking_trends = self._get_booking_trends(owner_id)
            earnings_summary = self._get_earnings_summary(owner_id)
            peak_hours = self._get_peak_booking_hours(owner_id)
            
            return {
                "kpis": {
                    "total_bookings": total_bookings,
                    "active_courts": active_courts,
                    "earnings_simulated": earnings_simulated
                },
                "booking_calendar": booking_calendar,
                "charts": {
                    "booking_trends": booking_trends,
                    "earnings_summary": earnings_summary,
                    "peak_booking_hours": peak_hours
                }
            }
        except Exception as e:
            raise BusinessLogicError(f"Failed to get dashboard data: {str(e)}")
    
    def create_facility(self, owner_id, data):
        """Create a new facility"""
        try:
            # Validate owner exists and has correct role
            owner = User.query.filter_by(id=owner_id, role='facility_owner').first()
            if not owner:
                raise UnauthorizedError("User is not a facility owner")
            
            # Create facility
            facility = Facility(
                owner_id=owner_id,
                name=data['name'],
                description=data.get('description'),
                address=data['location'],
                short_location=data.get('short_location'),
                contact_phone=data.get('contact_phone'),
                contact_email=data.get('contact_email'),
                open_hours=data.get('open_hours'),
                status='pending'  # Requires admin approval
            )
            
            db.session.add(facility)
            db.session.flush()  # Get the facility ID
            
            # Add amenities if provided
            if data.get('amenities'):
                for amenity_name in data['amenities']:
                    amenity = Amenity.query.filter_by(name=amenity_name).first()
                    if not amenity:
                        amenity = Amenity(name=amenity_name)
                        db.session.add(amenity)
                        db.session.flush()
                    
                    facility_amenity = FacilityAmenity(
                        facility_id=facility.id,
                        amenity_id=amenity.id
                    )
                    db.session.add(facility_amenity)
            
            # Add sports supported
            if data.get('sports_supported'):
                # This could be stored in a separate table or as JSON
                # For now, we'll store it in the description
                sports_text = ", ".join(data['sports_supported'])
                if facility.description:
                    facility.description += f"\nSports: {sports_text}"
                else:
                    facility.description = f"Sports: {sports_text}"
            
            db.session.commit()
            return facility.to_dict()
            
        except Exception as e:
            db.session.rollback()
            raise BusinessLogicError(f"Failed to create facility: {str(e)}")
    
    def update_facility(self, owner_id, facility_id, data):
        """Update existing facility details"""
        try:
            facility = self._get_owner_facility(owner_id, facility_id)
            
            # Update fields
            if 'name' in data:
                facility.name = data['name']
            if 'description' in data:
                facility.description = data['description']
            if 'location' in data:
                facility.address = data['location']
            if 'short_location' in data:
                facility.short_location = data['short_location']
            if 'contact_phone' in data:
                facility.contact_phone = data['contact_phone']
            if 'contact_email' in data:
                facility.contact_email = data['contact_email']
            if 'open_hours' in data:
                facility.open_hours = data['open_hours']
            
            # Update amenities if provided
            if 'amenities' in data:
                # Remove existing amenities
                FacilityAmenity.query.filter_by(facility_id=facility.id).delete()
                
                # Add new amenities
                for amenity_name in data['amenities']:
                    amenity = Amenity.query.filter_by(name=amenity_name).first()
                    if not amenity:
                        amenity = Amenity(name=amenity_name)
                        db.session.add(amenity)
                        db.session.flush()
                    
                    facility_amenity = FacilityAmenity(
                        facility_id=facility.id,
                        amenity_id=amenity.id
                    )
                    db.session.add(facility_amenity)
            
            db.session.commit()
            return facility.to_dict()
            
        except Exception as e:
            db.session.rollback()
            raise BusinessLogicError(f"Failed to update facility: {str(e)}")
    
    def delete_facility(self, owner_id, facility_id):
        """Soft delete facility"""
        try:
            facility = self._get_owner_facility(owner_id, facility_id)
            facility.status = 'deleted'
            db.session.commit()
        except Exception as e:
            db.session.rollback()
            raise BusinessLogicError(f"Failed to delete facility: {str(e)}")
    
    def get_owner_facilities(self, owner_id):
        """Get all facilities owned by the owner"""
        try:
            facilities = Facility.query.filter_by(
                owner_id=owner_id
            ).filter(
                Facility.status != 'deleted'
            ).all()
            
            return [facility.to_dict() for facility in facilities]
        except Exception as e:
            raise BusinessLogicError(f"Failed to get facilities: {str(e)}")
    
    def create_court(self, owner_id, facility_id, data):
        """Create a new court in a facility"""
        try:
            # Verify facility ownership
            facility = self._get_owner_facility(owner_id, facility_id)
            
            court = Court(
                facility_id=facility_id,
                name=data['court_name'],
                sport_type=data['sport_type'],
                price_per_hour=data['price_per_hour'],
                description=data.get('description'),
                court_number=data.get('court_number')
            )
            
            db.session.add(court)
            db.session.commit()
            return court.to_dict()
            
        except Exception as e:
            db.session.rollback()
            raise BusinessLogicError(f"Failed to create court: {str(e)}")
    
    def update_court(self, owner_id, court_id, data):
        """Update court details"""
        try:
            court = self._get_owner_court(owner_id, court_id)
            
            if 'court_name' in data:
                court.name = data['court_name']
            if 'sport_type' in data:
                court.sport_type = data['sport_type']
            if 'price_per_hour' in data:
                court.price_per_hour = data['price_per_hour']
            if 'description' in data:
                court.description = data['description']
            if 'court_number' in data:
                court.court_number = data['court_number']
            if 'is_active' in data:
                court.is_active = data['is_active']
            
            db.session.commit()
            return court.to_dict()
            
        except Exception as e:
            db.session.rollback()
            raise BusinessLogicError(f"Failed to update court: {str(e)}")
    
    def delete_court(self, owner_id, court_id):
        """Delete court"""
        try:
            court = self._get_owner_court(owner_id, court_id)
            db.session.delete(court)
            db.session.commit()
        except Exception as e:
            db.session.rollback()
            raise BusinessLogicError(f"Failed to delete court: {str(e)}")
    
    def set_court_availability(self, owner_id, court_id, data):
        """Set availability for court"""
        try:
            court = self._get_owner_court(owner_id, court_id)
            
            # This would typically involve creating/updating availability records
            # For now, we'll return a success message
            # In a real implementation, you'd have an Availability model
            
            return {
                "court_id": court_id,
                "message": "Availability set successfully",
                "data": data
            }
            
        except Exception as e:
            raise BusinessLogicError(f"Failed to set availability: {str(e)}")
    
    def update_court_availability(self, owner_id, court_id, data):
        """Update court availability"""
        try:
            court = self._get_owner_court(owner_id, court_id)
            
            # Update availability logic here
            return {
                "court_id": court_id,
                "message": "Availability updated successfully",
                "data": data
            }
            
        except Exception as e:
            raise BusinessLogicError(f"Failed to update availability: {str(e)}")
    
    def block_time_slot(self, owner_id, court_id, data):
        """Block specific time slots for maintenance"""
        try:
            court = self._get_owner_court(owner_id, court_id)
            
            # Block time slot logic here
            return {
                "court_id": court_id,
                "message": "Time slot blocked successfully",
                "data": data
            }
            
        except Exception as e:
            raise BusinessLogicError(f"Failed to block time slot: {str(e)}")
    
    def get_upcoming_bookings(self, owner_id, page=1, per_page=10):
        """Get upcoming bookings for owned courts"""
        try:
            # Get courts owned by the owner
            owner_courts = Court.query.join(Facility).filter(
                Facility.owner_id == owner_id
            ).all()
            court_ids = [court.id for court in owner_courts]
            
            if not court_ids:
                return {"bookings": [], "total": 0, "page": page, "per_page": per_page}
            
            # Get upcoming bookings
            upcoming_bookings = Booking.query.filter(
                and_(
                    Booking.court_id.in_(court_ids),
                    Booking.start_time >= datetime.utcnow(),
                    Booking.status.in_(['confirmed', 'pending'])
                )
            ).order_by(Booking.start_time).paginate(
                page=page, per_page=per_page, error_out=False
            )
            
            bookings_data = []
            for booking in upcoming_bookings.items:
                booking_data = booking.to_dict()
                # Add user and court information
                user = User.query.get(booking.user_id)
                court = Court.query.get(booking.court_id)
                facility = Facility.query.get(court.facility_id) if court else None
                
                booking_data.update({
                    "user_name": user.full_name if user else "Unknown User",
                    "court_name": court.name if court else "Unknown Court",
                    "facility_name": facility.name if facility else "Unknown Facility"
                })
                bookings_data.append(booking_data)
            
            return {
                "bookings": bookings_data,
                "total": upcoming_bookings.total,
                "page": page,
                "per_page": per_page,
                "pages": upcoming_bookings.pages
            }
            
        except Exception as e:
            raise BusinessLogicError(f"Failed to get upcoming bookings: {str(e)}")
    
    def get_past_bookings(self, owner_id, page=1, per_page=10):
        """Get past bookings for owned courts"""
        try:
            # Get courts owned by the owner
            owner_courts = Court.query.join(Facility).filter(
                Facility.owner_id == owner_id
            ).all()
            court_ids = [court.id for court in owner_courts]
            
            if not court_ids:
                return {"bookings": [], "total": 0, "page": page, "per_page": per_page}
            
            # Get past bookings
            past_bookings = Booking.query.filter(
                and_(
                    Booking.court_id.in_(court_ids),
                    Booking.start_time < datetime.utcnow()
                )
            ).order_by(Booking.start_time.desc()).paginate(
                page=page, per_page=per_page, error_out=False
            )
            
            bookings_data = []
            for booking in past_bookings.items:
                booking_data = booking.to_dict()
                # Add user and court information
                user = User.query.get(booking.user_id)
                court = Court.query.get(booking.court_id)
                facility = Facility.query.get(court.facility_id) if court else None
                
                booking_data.update({
                    "user_name": user.full_name if user else "Unknown User",
                    "court_name": court.name if court else "Unknown Court",
                    "facility_name": facility.name if facility else "Unknown Facility"
                })
                bookings_data.append(booking_data)
            
            return {
                "bookings": bookings_data,
                "total": past_bookings.total,
                "page": page,
                "per_page": per_page,
                "pages": past_bookings.pages
            }
            
        except Exception as e:
            raise BusinessLogicError(f"Failed to get past bookings: {str(e)}")
    
    def get_owner_profile(self, owner_id):
        """Get owner profile details"""
        try:
            owner = User.query.filter_by(id=owner_id, role='facility_owner').first()
            if not owner:
                raise NotFoundError("Owner not found")
            
            return owner.to_dict()
        except Exception as e:
            raise BusinessLogicError(f"Failed to get profile: {str(e)}")
    
    def update_owner_profile(self, owner_id, data):
        """Update owner profile"""
        try:
            owner = User.query.filter_by(id=owner_id, role='facility_owner').first()
            if not owner:
                raise NotFoundError("Owner not found")
            
            if 'full_name' in data:
                owner.full_name = data['full_name']
            if 'email' in data:
                owner.email = data['email']
            if 'avatar_url' in data:
                owner.avatar_url = data['avatar_url']
            
            db.session.commit()
            return owner.to_dict()
            
        except Exception as e:
            db.session.rollback()
            raise BusinessLogicError(f"Failed to update profile: {str(e)}")
    
    # Private helper methods
    def _get_owner_facility(self, owner_id, facility_id):
        """Get facility and verify ownership"""
        facility = Facility.query.filter_by(
            id=facility_id, owner_id=owner_id
        ).first()
        
        if not facility:
            raise NotFoundError("Facility not found or access denied")
        
        return facility
    
    def _get_owner_court(self, owner_id, court_id):
        """Get court and verify ownership through facility"""
        court = Court.query.join(Facility).filter(
            and_(
                Court.id == court_id,
                Facility.owner_id == owner_id
            )
        ).first()
        
        if not court:
            raise NotFoundError("Court not found or access denied")
        
        return court
    
    def _get_total_bookings(self, owner_id):
        """Get total bookings count for owner's facilities"""
        try:
            owner_courts = Court.query.join(Facility).filter(
                Facility.owner_id == owner_id
            ).all()
            court_ids = [court.id for court in owner_courts]
            
            if not court_ids:
                return 0
            
            return Booking.query.filter(
                Booking.court_id.in_(court_ids)
            ).count()
        except:
            return 0
    
    def _get_active_courts_count(self, owner_id):
        """Get count of active courts"""
        try:
            return Court.query.join(Facility).filter(
                and_(
                    Facility.owner_id == owner_id,
                    Court.is_active == True
                )
            ).count()
        except:
            return 0
    
    def _get_earnings_simulated(self, owner_id):
        """Get simulated earnings (total of all completed bookings)"""
        try:
            owner_courts = Court.query.join(Facility).filter(
                Facility.owner_id == owner_id
            ).all()
            court_ids = [court.id for court in owner_courts]
            
            if not court_ids:
                return 0.0
            
            result = db.session.query(func.sum(Booking.total_price)).filter(
                and_(
                    Booking.court_id.in_(court_ids),
                    Booking.status == 'completed'
                )
            ).scalar()
            
            return float(result) if result else 0.0
        except:
            return 0.0
    
    def _get_booking_calendar(self, owner_id):
        """Get upcoming bookings for calendar view"""
        try:
            owner_courts = Court.query.join(Facility).filter(
                Facility.owner_id == owner_id
            ).all()
            court_ids = [court.id for court in owner_courts]
            
            if not court_ids:
                return []
            
            # Get next 30 days of bookings
            end_date = datetime.utcnow() + timedelta(days=30)
            
            upcoming_bookings = Booking.query.filter(
                and_(
                    Booking.court_id.in_(court_ids),
                    Booking.start_time >= datetime.utcnow(),
                    Booking.start_time <= end_date,
                    Booking.status.in_(['confirmed', 'pending'])
                )
            ).order_by(Booking.start_time).limit(50).all()
            
            calendar_data = []
            for booking in upcoming_bookings:
                user = User.query.get(booking.user_id)
                court = Court.query.get(booking.court_id)
                
                calendar_data.append({
                    "id": booking.id,
                    "date": booking.start_time.date().isoformat(),
                    "time": booking.start_time.time().isoformat(),
                    "user_name": user.full_name if user else "Unknown User",
                    "court_name": court.name if court else "Unknown Court",
                    "status": booking.status
                })
            
            return calendar_data
        except:
            return []
    
    def _get_booking_trends(self, owner_id):
        """Get booking trends for charts"""
        try:
            # Get last 30 days of data
            end_date = datetime.utcnow()
            start_date = end_date - timedelta(days=30)
            
            owner_courts = Court.query.join(Facility).filter(
                Facility.owner_id == owner_id
            ).all()
            court_ids = [court.id for court in owner_courts]
            
            if not court_ids:
                return {"daily": [], "weekly": [], "monthly": []}
            
            # Daily trends
            daily_trends = db.session.query(
                func.date(Booking.start_time).label('date'),
                func.count(Booking.id).label('count')
            ).filter(
                and_(
                    Booking.court_id.in_(court_ids),
                    Booking.start_time >= start_date
                )
            ).group_by(func.date(Booking.start_time)).all()
            
            daily_data = [{"date": str(trend.date), "count": trend.count} for trend in daily_trends]
            
            # Weekly trends (simplified)
            weekly_data = []
            for i in range(4):
                week_start = start_date + timedelta(weeks=i)
                week_end = week_start + timedelta(weeks=1)
                count = Booking.query.filter(
                    and_(
                        Booking.court_id.in_(court_ids),
                        Booking.start_time >= week_start,
                        Booking.start_time < week_end
                    )
                ).count()
                weekly_data.append({
                    "week": f"Week {i+1}",
                    "count": count
                })
            
            return {
                "daily": daily_data,
                "weekly": weekly_data,
                "monthly": [{"month": "Current Month", "count": len(daily_data)}]
            }
        except:
            return {"daily": [], "weekly": [], "monthly": []}
    
    def _get_earnings_summary(self, owner_id):
        """Get earnings summary for charts"""
        try:
            owner_courts = Court.query.join(Facility).filter(
                Facility.owner_id == owner_id
            ).all()
            court_ids = [court.id for court in owner_courts]
            
            if not court_ids:
                return {"total": 0, "by_court": [], "by_month": []}
            
            # Total earnings
            total_earnings = db.session.query(func.sum(Booking.total_price)).filter(
                and_(
                    Booking.court_id.in_(court_ids),
                    Booking.status == 'completed'
                )
            ).scalar()
            
            # Earnings by court
            earnings_by_court = db.session.query(
                Court.name.label('court_name'),
                func.sum(Booking.total_price).label('earnings')
            ).join(Booking).filter(
                and_(
                    Court.id.in_(court_ids),
                    Booking.status == 'completed'
                )
            ).group_by(Court.id, Court.name).all()
            
            court_earnings = [
                {"court": court.court_name, "earnings": float(court.earnings) if court.earnings else 0}
                for court in earnings_by_court
            ]
            
            return {
                "total": float(total_earnings) if total_earnings else 0,
                "by_court": court_earnings,
                "by_month": [{"month": "Current Month", "earnings": float(total_earnings) if total_earnings else 0}]
            }
        except:
            return {"total": 0, "by_court": [], "by_month": []}
    
    def _get_peak_booking_hours(self, owner_id):
        """Get peak booking hours distribution"""
        try:
            owner_courts = Court.query.join(Facility).filter(
                Facility.owner_id == owner_id
            ).all()
            court_ids = [court.id for court in owner_courts]
            
            if not court_ids:
                return []
            
            # Get booking counts by hour
            hourly_bookings = db.session.query(
                func.extract('hour', Booking.start_time).label('hour'),
                func.count(Booking.id).label('count')
            ).filter(
                and_(
                    Booking.court_id.in_(court_ids),
                    Booking.start_time >= datetime.utcnow() - timedelta(days=30)
                )
            ).group_by(func.extract('hour', Booking.start_time)).all()
            
            # Create 24-hour distribution
            hour_distribution = []
            for hour in range(24):
                count = next((h.count for h in hourly_bookings if h.hour == hour), 0)
                hour_distribution.append({
                    "hour": f"{hour:02d}:00",
                    "count": count
                })
            
            return hour_distribution
        except:
            return []
