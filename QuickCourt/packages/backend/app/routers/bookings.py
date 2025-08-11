from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime, timedelta

from app.config.database import get_db
from app.models.models import User, Booking, Court, TimeSlot, Facility
from app.models.schemas import BookingResponse, BookingCreate, BookingUpdate
from app.services.auth_service import get_current_active_user

router = APIRouter()

@router.post("/", response_model=BookingResponse)
async def create_booking(
    booking_data: BookingCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Verify court exists and is active
    court = db.query(Court).filter(
        Court.id == booking_data.court_id,
        Court.is_active == True
    ).first()
    
    if not court:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Court not found or inactive"
        )
    
    # Check if court belongs to an approved facility
    facility = db.query(Facility).filter(
        Facility.id == court.facility_id,
        Facility.status == "approved"
    ).first()
    
    if not facility:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Facility is not approved"
        )
    
    # Check if booking time is in the future
    if booking_data.start_time <= datetime.utcnow():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Booking time must be in the future"
        )
    
    # Check if end time is after start time
    if booking_data.end_time <= booking_data.start_time:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="End time must be after start time"
        )
    
    # Check for booking conflicts
    conflicting_booking = db.query(Booking).filter(
        Booking.court_id == booking_data.court_id,
        Booking.status == "confirmed",
        Booking.start_time < booking_data.end_time,
        Booking.end_time > booking_data.start_time
    ).first()
    
    if conflicting_booking:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Time slot is already booked"
        )
    
    # Calculate total price
    duration_hours = (booking_data.end_time - booking_data.start_time).total_seconds() / 3600
    total_price = court.price_per_hour * duration_hours
    
    # Create booking
    booking = Booking(
        user_id=current_user.id,
        court_id=booking_data.court_id,
        start_time=booking_data.start_time,
        end_time=booking_data.end_time,
        total_price=total_price,
        status="confirmed",
        payment_status="pending"
    )
    
    db.add(booking)
    db.commit()
    db.refresh(booking)
    
    return booking

@router.get("/", response_model=List[BookingResponse])
async def get_bookings(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db),
    status_filter: Optional[str] = Query(None),
    start_date: Optional[datetime] = Query(None),
    end_date: Optional[datetime] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100)
):
    query = db.query(Booking)
    
    # Filter by user role
    if current_user.role == "user":
        query = query.filter(Booking.user_id == current_user.id)
    elif current_user.role == "facility_owner":
        # Get bookings for facilities owned by the user
        query = query.join(Court).join(Facility).filter(Facility.owner_id == current_user.id)
    
    # Apply filters
    if status_filter:
        query = query.filter(Booking.status == status_filter)
    
    if start_date:
        query = query.filter(Booking.start_time >= start_date)
    
    if end_date:
        query = query.filter(Booking.start_time <= end_date)
    
    bookings = query.offset((page - 1) * limit).limit(limit).all()
    return bookings

@router.get("/{booking_id}", response_model=BookingResponse)
async def get_booking(
    booking_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    query = db.query(Booking)
    
    # Filter by user role
    if current_user.role == "user":
        query = query.filter(Booking.user_id == current_user.id)
    elif current_user.role == "facility_owner":
        # Get bookings for facilities owned by the user
        query = query.join(Court).join(Facility).filter(Facility.owner_id == current_user.id)
    
    booking = query.filter(Booking.id == booking_id).first()
    
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Booking not found"
        )
    
    return booking

@router.put("/{booking_id}", response_model=BookingResponse)
async def update_booking(
    booking_id: int,
    booking_update: BookingUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    query = db.query(Booking)
    
    # Filter by user role
    if current_user.role == "user":
        query = query.filter(Booking.user_id == current_user.id)
    elif current_user.role == "facility_owner":
        # Get bookings for facilities owned by the user
        query = query.join(Court).join(Facility).filter(Facility.owner_id == current_user.id)
    
    booking = query.filter(Booking.id == booking_id).first()
    
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Booking not found"
        )
    
    # Update booking
    for field, value in booking_update.dict(exclude_unset=True).items():
        setattr(booking, field, value)
    
    db.commit()
    db.refresh(booking)
    
    return booking

@router.put("/{booking_id}/cancel")
async def cancel_booking(
    booking_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    query = db.query(Booking)
    
    # Filter by user role
    if current_user.role == "user":
        query = query.filter(Booking.user_id == current_user.id)
    elif current_user.role == "facility_owner":
        # Get bookings for facilities owned by the user
        query = query.join(Court).join(Facility).filter(Facility.owner_id == current_user.id)
    
    booking = query.filter(Booking.id == booking_id).first()
    
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Booking not found"
        )
    
    if booking.status != "confirmed":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only confirmed bookings can be cancelled"
        )
    
    # Check if booking is in the future (for users)
    if current_user.role == "user" and booking.start_time <= datetime.utcnow():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot cancel past or ongoing bookings"
        )
    
    booking.status = "cancelled"
    db.commit()
    
    return {"message": "Booking cancelled successfully"}

@router.put("/{booking_id}/complete")
async def complete_booking(
    booking_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Only facility owners can complete bookings
    if current_user.role != "facility_owner":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only facility owners can complete bookings"
        )
    
    booking = db.query(Booking).join(Court).join(Facility).filter(
        Booking.id == booking_id,
        Facility.owner_id == current_user.id
    ).first()
    
    if not booking:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Booking not found"
        )
    
    if booking.status != "confirmed":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only confirmed bookings can be completed"
        )
    
    booking.status = "completed"
    db.commit()
    
    return {"message": "Booking completed successfully"}

@router.get("/courts/{court_id}/availability")
async def get_court_availability(
    court_id: int,
    date: datetime = Query(...),
    db: Session = Depends(get_db)
):
    # Get court details
    court = db.query(Court).filter(Court.id == court_id).first()
    if not court:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Court not found"
        )
    
    # Get start and end of the day
    start_of_day = date.replace(hour=0, minute=0, second=0, microsecond=0)
    end_of_day = start_of_day + timedelta(days=1)
    
    # Get existing bookings for the day
    bookings = db.query(Booking).filter(
        Booking.court_id == court_id,
        Booking.start_time >= start_of_day,
        Booking.start_time < end_of_day,
        Booking.status == "confirmed"
    ).all()
    
    # Generate time slots (assuming 1-hour slots from 6 AM to 10 PM)
    time_slots = []
    current_time = start_of_day.replace(hour=6)
    end_time = start_of_day.replace(hour=22)
    
    while current_time < end_time:
        slot_end = current_time + timedelta(hours=1)
        
        # Check if slot is booked
        is_booked = any(
            booking.start_time < slot_end and booking.end_time > current_time
            for booking in bookings
        )
        
        time_slots.append({
            "start_time": current_time,
            "end_time": slot_end,
            "is_available": not is_booked,
            "price": court.price_per_hour
        })
        
        current_time = slot_end
    
    return {
        "court_id": court_id,
        "court_name": court.name,
        "date": date.date(),
        "time_slots": time_slots
    }
