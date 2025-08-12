from datetime import datetime, timedelta
from sqlalchemy import and_, or_
from app import db
from app.models import Booking, Court, Facility, User
from app.schemas.bookings import BookingCreateSchema, BookingUpdateSchema, BookingCancelSchema

class BookingService:
    """Service class for booking operations"""
    
    @staticmethod
    def check_availability(court_id, date, start_time, duration):
        """Check if a time slot is available for booking"""
        try:
            # Convert date and time to datetime
            start_datetime = datetime.combine(date, start_time)
            end_datetime = start_datetime + timedelta(hours=duration)
            
            # Check for conflicting bookings
            conflicting_bookings = Booking.query.filter(
                and_(
                    Booking.court_id == court_id,
                    Booking.status.in_(['confirmed', 'completed']),
                    or_(
                        and_(
                            Booking.start_time < end_datetime,
                            Booking.end_time > start_datetime
                        )
                    )
                )
            ).first()
            
            return conflicting_bookings is None
            
        except Exception as e:
            print(f"Error checking availability: {e}")
            return False
    
    @staticmethod
    def calculate_price(court_id, duration):
        """Calculate total price for a booking"""
        try:
            court = Court.query.get(court_id)
            if not court:
                return 0
            
            return float(court.price_per_hour) * duration
            
        except Exception as e:
            print(f"Error calculating price: {e}")
            return 0
    
    @staticmethod
    def create_booking(user_id, booking_data):
        """Create a new booking"""
        try:
            # Validate input data
            schema = BookingCreateSchema()
            validated_data = schema.load(booking_data)
            
            # Check if court exists and is active
            court = Court.query.filter(
                and_(Court.id == validated_data['court_id'], Court.is_active == True)
            ).first()
            
            if not court:
                return False, "Court not found or inactive"
            
            # Check if venue is approved
            facility = Facility.query.filter(
                and_(Facility.id == validated_data['venue_id'], Facility.status == 'approved')
            ).first()
            
            if not facility:
                return False, "Venue not found or not approved"
            
            # Check availability
            if not BookingService.check_availability(
                validated_data['court_id'],
                validated_data['date'],
                validated_data['start_time'],
                validated_data['duration']
            ):
                return False, "Selected time slot is not available"
            
            # Calculate total price
            total_price = BookingService.calculate_price(
                validated_data['court_id'],
                validated_data['duration']
            )
            
            # Create booking
            start_datetime = datetime.combine(validated_data['date'], validated_data['start_time'])
            end_datetime = start_datetime + timedelta(hours=validated_data['duration'])
            
            booking = Booking(
                user_id=user_id,
                court_id=validated_data['court_id'],
                start_time=start_datetime,
                end_time=end_datetime,
                total_price=total_price,
                status='confirmed',
                payment_status='pending',
                notes=validated_data.get('notes')
            )
            
            db.session.add(booking)
            db.session.commit()
            
            return True, booking
            
        except Exception as e:
            db.session.rollback()
            return False, str(e)
    
    @staticmethod
    def get_user_bookings(user_id, page=1, per_page=20):
        """Get all bookings for a user"""
        try:
            # Get total count
            total = Booking.query.filter(Booking.user_id == user_id).count()
            
            # Get paginated bookings
            offset = (page - 1) * per_page
            bookings = Booking.query.filter(Booking.user_id == user_id).order_by(
                Booking.created_at.desc()
            ).offset(offset).limit(per_page).all()
            
            # Enhance booking data with court and facility info
            result = []
            for booking in bookings:
                booking_data = booking.to_dict()
                
                # Add court info
                court = Court.query.get(booking.court_id)
                if court:
                    booking_data['court'] = court.to_dict()
                    
                    # Add facility info
                    facility = Facility.query.get(court.facility_id)
                    if facility:
                        booking_data['facility'] = facility.to_dict()
                
                result.append(booking_data)
            
            return {
                'bookings': result,
                'total': total,
                'page': page,
                'per_page': per_page,
                'pages': (total + per_page - 1) // per_page
            }
            
        except Exception as e:
            print(f"Error getting user bookings: {e}")
            return {'bookings': [], 'total': 0, 'page': 1, 'per_page': 20, 'pages': 0}
    
    @staticmethod
    def cancel_booking(user_id, booking_id, cancel_data=None):
        """Cancel a user's booking"""
        try:
            # Validate input data
            if cancel_data:
                schema = BookingCancelSchema()
                validated_data = schema.load(cancel_data)
            else:
                validated_data = {}
            
            # Get booking
            booking = Booking.query.filter(
                and_(Booking.id == booking_id, Booking.user_id == user_id)
            ).first()
            
            if not booking:
                return False, "Booking not found"
            
            # Check if booking can be cancelled
            if booking.status != 'confirmed':
                return False, "Only confirmed bookings can be cancelled"
            
            if booking.start_time <= datetime.utcnow():
                return False, "Cannot cancel past or ongoing bookings"
            
            # Cancel booking
            booking.status = 'cancelled'
            if validated_data.get('reason'):
                booking.notes = f"Cancelled: {validated_data['reason']}"
            
            db.session.commit()
            
            return True, "Booking cancelled successfully"
            
        except Exception as e:
            db.session.rollback()
            return False, str(e)
    
    @staticmethod
    def get_booking_details(user_id, booking_id):
        """Get detailed booking information"""
        try:
            booking = Booking.query.filter(
                and_(Booking.id == booking_id, Booking.user_id == user_id)
            ).first()
            
            if not booking:
                return None
            
            booking_data = booking.to_dict()
            
            # Add court info
            court = Court.query.get(booking.court_id)
            if court:
                booking_data['court'] = court.to_dict()
                
                # Add facility info
                facility = Facility.query.get(court.facility_id)
                if facility:
                    booking_data['facility'] = facility.to_dict()
            
            return booking_data
            
        except Exception as e:
            print(f"Error getting booking details: {e}")
            return None
    
    @staticmethod
    def simulate_payment(booking_id):
        """Simulate payment processing - automatically completed for now"""
        try:
            booking = Booking.query.get(booking_id)
            if not booking:
                return False, "Booking not found"
            
            # For now, automatically complete payment without integration
            booking.payment_status = 'completed'
            db.session.commit()
            return True, "Payment automatically completed"
                
        except Exception as e:
            db.session.rollback()
            return False, str(e)
