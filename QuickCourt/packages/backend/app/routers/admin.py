from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from datetime import datetime, timedelta

from app.config.database import get_db
from app.models.models import User, Facility, Court, Booking, Review, UserRole, FacilityStatus
from app.models.schemas import UserResponse, FacilityResponse, BookingResponse, DashboardStats
from app.services.auth_service import get_current_active_user

router = APIRouter()

def require_admin(current_user: User = Depends(get_current_active_user)):
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required"
        )
    return current_user

@router.get("/dashboard/stats", response_model=DashboardStats)
async def get_dashboard_stats(
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    # Total users
    total_users = db.query(func.count(User.id)).filter(User.role == "user").scalar()
    
    # Total facility owners
    total_facility_owners = db.query(func.count(User.id)).filter(User.role == "facility_owner").scalar()
    
    # Total bookings
    total_bookings = db.query(func.count(Booking.id)).scalar()
    
    # Total active courts
    total_active_courts = db.query(func.count(Court.id)).filter(Court.is_active == True).scalar()
    
    # Total revenue (simulated)
    total_revenue = db.query(func.sum(Booking.total_price)).filter(
        Booking.status == "completed"
    ).scalar() or 0
    
    return DashboardStats(
        total_bookings=total_bookings,
        total_revenue=float(total_revenue),
        active_courts=total_active_courts,
        total_users=total_users + total_facility_owners
    )

@router.get("/dashboard/booking-trends")
async def get_booking_trends(
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
    days: int = Query(7, ge=1, le=30)
):
    end_date = datetime.utcnow()
    start_date = end_date - timedelta(days=days)
    
    # Get daily booking counts and revenue
    trends = []
    current_date = start_date
    
    while current_date <= end_date:
        next_date = current_date + timedelta(days=1)
        
        daily_bookings = db.query(func.count(Booking.id)).filter(
            Booking.created_at >= current_date,
            Booking.created_at < next_date
        ).scalar()
        
        daily_revenue = db.query(func.sum(Booking.total_price)).filter(
            Booking.created_at >= current_date,
            Booking.created_at < next_date,
            Booking.status == "completed"
        ).scalar() or 0
        
        trends.append({
            "date": current_date.strftime("%Y-%m-%d"),
            "bookings": daily_bookings,
            "revenue": float(daily_revenue)
        })
        
        current_date = next_date
    
    return trends

@router.get("/facilities/pending", response_model=List[FacilityResponse])
async def get_pending_facilities(
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100)
):
    facilities = db.query(Facility).filter(
        Facility.status == FacilityStatus.PENDING
    ).offset((page - 1) * limit).limit(limit).all()
    
    return facilities

@router.put("/facilities/{facility_id}/approve")
async def approve_facility(
    facility_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    facility = db.query(Facility).filter(Facility.id == facility_id).first()
    
    if not facility:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Facility not found"
        )
    
    if facility.status != FacilityStatus.PENDING:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Facility is not pending approval"
        )
    
    facility.status = FacilityStatus.APPROVED
    db.commit()
    
    return {"message": "Facility approved successfully"}

@router.put("/facilities/{facility_id}/reject")
async def reject_facility(
    facility_id: int,
    reason: str = Query(..., description="Reason for rejection"),
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    facility = db.query(Facility).filter(Facility.id == facility_id).first()
    
    if not facility:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Facility not found"
        )
    
    if facility.status != FacilityStatus.PENDING:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Facility is not pending approval"
        )
    
    facility.status = FacilityStatus.REJECTED
    db.commit()
    
    return {"message": "Facility rejected successfully", "reason": reason}

@router.get("/users", response_model=List[UserResponse])
async def get_users(
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
    role: Optional[str] = Query(None),
    is_active: Optional[bool] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100)
):
    query = db.query(User)
    
    if role:
        query = query.filter(User.role == role)
    
    if is_active is not None:
        query = query.filter(User.is_active == is_active)
    
    users = query.offset((page - 1) * limit).limit(limit).all()
    return users

@router.put("/users/{user_id}/ban")
async def ban_user(
    user_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    if user_id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot ban yourself"
        )
    
    user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    if user.role == "admin":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot ban admin users"
        )
    
    user.is_active = False
    db.commit()
    
    return {"message": "User banned successfully"}

@router.put("/users/{user_id}/unban")
async def unban_user(
    user_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    user.is_active = True
    db.commit()
    
    return {"message": "User unbanned successfully"}

@router.get("/users/{user_id}/bookings", response_model=List[BookingResponse])
async def get_user_bookings(
    user_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100)
):
    user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    bookings = db.query(Booking).filter(
        Booking.user_id == user_id
    ).offset((page - 1) * limit).limit(limit).all()
    
    return bookings

@router.get("/bookings", response_model=List[BookingResponse])
async def get_all_bookings(
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
    status_filter: Optional[str] = Query(None),
    start_date: Optional[datetime] = Query(None),
    end_date: Optional[datetime] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100)
):
    query = db.query(Booking)
    
    if status_filter:
        query = query.filter(Booking.status == status_filter)
    
    if start_date:
        query = query.filter(Booking.start_time >= start_date)
    
    if end_date:
        query = query.filter(Booking.start_time <= end_date)
    
    bookings = query.offset((page - 1) * limit).limit(limit).all()
    return bookings

@router.get("/reports/sports-popularity")
async def get_sports_popularity(
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    # Get booking counts by sport type
    sports_stats = db.query(
        Court.sport_type,
        func.count(Booking.id).label('booking_count'),
        func.sum(Booking.total_price).label('total_revenue')
    ).join(Booking).filter(
        Booking.status == "completed"
    ).group_by(Court.sport_type).all()
    
    return [
        {
            "sport_type": stat.sport_type,
            "booking_count": stat.booking_count,
            "total_revenue": float(stat.total_revenue) if stat.total_revenue else 0
        }
        for stat in sports_stats
    ]

@router.get("/reports/facility-performance")
async def get_facility_performance(
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db),
    days: int = Query(30, ge=1, le=365)
):
    end_date = datetime.utcnow()
    start_date = end_date - timedelta(days=days)
    
    # Get facility performance metrics
    facility_stats = db.query(
        Facility.name,
        func.count(Booking.id).label('booking_count'),
        func.sum(Booking.total_price).label('total_revenue'),
        func.avg(Review.rating).label('avg_rating')
    ).join(Court).join(Booking).outerjoin(Review).filter(
        Booking.created_at >= start_date,
        Booking.created_at <= end_date
    ).group_by(Facility.id, Facility.name).all()
    
    return [
        {
            "facility_name": stat.name,
            "booking_count": stat.booking_count,
            "total_revenue": float(stat.total_revenue) if stat.total_revenue else 0,
            "average_rating": float(stat.avg_rating) if stat.avg_rating else None
        }
        for stat in facility_stats
    ]
