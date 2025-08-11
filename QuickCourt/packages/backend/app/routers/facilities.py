from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from datetime import datetime

from app.config.database import get_db
from app.models.models import User, Facility, Court, TimeSlot, Booking, Review, FacilityPhoto, FacilityStatus
from app.models.schemas import (
    FacilityResponse, FacilityCreate, FacilityUpdate, CourtResponse, CourtCreate, CourtUpdate,
    TimeSlotResponse, TimeSlotCreate, FacilitySearch
)
from app.services.auth_service import get_current_active_user

router = APIRouter()

# Public endpoints
@router.get("/", response_model=List[FacilityResponse])
async def get_facilities(
    db: Session = Depends(get_db),
    sport_type: Optional[str] = Query(None),
    min_price: Optional[float] = Query(None),
    max_price: Optional[float] = Query(None),
    rating: Optional[float] = Query(None),
    location: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100)
):
    query = db.query(Facility).filter(Facility.status == FacilityStatus.APPROVED)
    
    if sport_type:
        query = query.join(Court).filter(Court.sport_type.ilike(f"%{sport_type}%"))
    
    if min_price is not None:
        query = query.join(Court).filter(Court.price_per_hour >= min_price)
    
    if max_price is not None:
        query = query.join(Court).filter(Court.price_per_hour <= max_price)
    
    if location:
        query = query.filter(Facility.address.ilike(f"%{location}%"))
    
    # Calculate average rating and review count
    facilities = query.offset((page - 1) * limit).limit(limit).all()
    
    result = []
    for facility in facilities:
        # Get average rating
        avg_rating = db.query(func.avg(Review.rating)).filter(
            Review.facility_id == facility.id
        ).scalar()
        
        # Get review count
        review_count = db.query(func.count(Review.id)).filter(
            Review.facility_id == facility.id
        ).scalar()
        
        facility_dict = {
            "id": facility.id,
            "name": facility.name,
            "description": facility.description,
            "address": facility.address,
            "latitude": facility.latitude,
            "longitude": facility.longitude,
            "owner_id": facility.owner_id,
            "status": facility.status,
            "created_at": facility.created_at,
            "owner": facility.owner,
            "photos": facility.photos,
            "courts": facility.courts,
            "average_rating": float(avg_rating) if avg_rating else None,
            "review_count": review_count or 0
        }
        
        if rating and (avg_rating is None or avg_rating < rating):
            continue
            
        result.append(facility_dict)
    
    return result

@router.get("/{facility_id}", response_model=FacilityResponse)
async def get_facility(
    facility_id: int,
    db: Session = Depends(get_db)
):
    facility = db.query(Facility).filter(
        Facility.id == facility_id,
        Facility.status == FacilityStatus.APPROVED
    ).first()
    
    if not facility:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Facility not found"
        )
    
    # Get average rating
    avg_rating = db.query(func.avg(Review.rating)).filter(
        Review.facility_id == facility.id
    ).scalar()
    
    # Get review count
    review_count = db.query(func.count(Review.id)).filter(
        Review.facility_id == facility.id
    ).scalar()
    
    facility_dict = {
        "id": facility.id,
        "name": facility.name,
        "description": facility.description,
        "address": facility.address,
        "latitude": facility.latitude,
        "longitude": facility.longitude,
        "owner_id": facility.owner_id,
        "status": facility.status,
        "created_at": facility.created_at,
        "owner": facility.owner,
        "photos": facility.photos,
        "courts": facility.courts,
        "average_rating": float(avg_rating) if avg_rating else None,
        "review_count": review_count or 0
    }
    
    return facility_dict

# Facility owner endpoints
@router.post("/", response_model=FacilityResponse)
async def create_facility(
    facility_data: FacilityCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if current_user.role != "facility_owner":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only facility owners can create facilities"
        )
    
    facility = Facility(
        **facility_data.dict(),
        owner_id=current_user.id
    )
    
    db.add(facility)
    db.commit()
    db.refresh(facility)
    
    return facility

@router.get("/my-facilities", response_model=List[FacilityResponse])
async def get_my_facilities(
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    if current_user.role != "facility_owner":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only facility owners can access this endpoint"
        )
    
    facilities = db.query(Facility).filter(Facility.owner_id == current_user.id).all()
    return facilities

@router.put("/{facility_id}", response_model=FacilityResponse)
async def update_facility(
    facility_id: int,
    facility_update: FacilityUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    facility = db.query(Facility).filter(
        Facility.id == facility_id,
        Facility.owner_id == current_user.id
    ).first()
    
    if not facility:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Facility not found"
        )
    
    for field, value in facility_update.dict(exclude_unset=True).items():
        setattr(facility, field, value)
    
    db.commit()
    db.refresh(facility)
    
    return facility

# Court management
@router.post("/{facility_id}/courts", response_model=CourtResponse)
async def create_court(
    facility_id: int,
    court_data: CourtCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Verify facility ownership
    facility = db.query(Facility).filter(
        Facility.id == facility_id,
        Facility.owner_id == current_user.id
    ).first()
    
    if not facility:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Facility not found"
        )
    
    court = Court(
        **court_data.dict(),
        facility_id=facility_id
    )
    
    db.add(court)
    db.commit()
    db.refresh(court)
    
    return court

@router.get("/{facility_id}/courts", response_model=List[CourtResponse])
async def get_facility_courts(
    facility_id: int,
    db: Session = Depends(get_db)
):
    courts = db.query(Court).filter(
        Court.facility_id == facility_id,
        Court.is_active == True
    ).all()
    
    return courts

@router.put("/courts/{court_id}", response_model=CourtResponse)
async def update_court(
    court_id: int,
    court_update: CourtUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    court = db.query(Court).join(Facility).filter(
        Court.id == court_id,
        Facility.owner_id == current_user.id
    ).first()
    
    if not court:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Court not found"
        )
    
    for field, value in court_update.dict(exclude_unset=True).items():
        setattr(court, field, value)
    
    db.commit()
    db.refresh(court)
    
    return court

@router.delete("/courts/{court_id}")
async def delete_court(
    court_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    court = db.query(Court).join(Facility).filter(
        Court.id == court_id,
        Facility.owner_id == current_user.id
    ).first()
    
    if not court:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Court not found"
        )
    
    # Check if there are any future bookings
    future_bookings = db.query(Booking).filter(
        Booking.court_id == court_id,
        Booking.start_time > datetime.utcnow(),
        Booking.status == "confirmed"
    ).first()
    
    if future_bookings:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot delete court with future bookings"
        )
    
    court.is_active = False
    db.commit()
    
    return {"message": "Court deactivated successfully"}

# Time slot management
@router.post("/courts/{court_id}/time-slots", response_model=TimeSlotResponse)
async def create_time_slot(
    court_id: int,
    time_slot_data: TimeSlotCreate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    # Verify court ownership
    court = db.query(Court).join(Facility).filter(
        Court.id == court_id,
        Facility.owner_id == current_user.id
    ).first()
    
    if not court:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Court not found"
        )
    
    time_slot = TimeSlot(
        **time_slot_data.dict(),
        court_id=court_id
    )
    
    db.add(time_slot)
    db.commit()
    db.refresh(time_slot)
    
    return time_slot

@router.get("/courts/{court_id}/time-slots", response_model=List[TimeSlotResponse])
async def get_court_time_slots(
    court_id: int,
    db: Session = Depends(get_db)
):
    time_slots = db.query(TimeSlot).filter(TimeSlot.court_id == court_id).all()
    return time_slots
