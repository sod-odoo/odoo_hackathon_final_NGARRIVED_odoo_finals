from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime, timedelta
from .. import schemas, models
from ..dependencies import get_db

router = APIRouter()

@router.get("/", response_model=List[schemas.Booking])
def list_bookings(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return db.query(models.Booking).offset(skip).limit(limit).all()

@router.post("/", response_model=schemas.Booking, status_code=201)
def create_booking(payload: schemas.BookingCreate, db: Session = Depends(get_db)):
    court = db.query(models.Court).filter(models.Court.id == payload.court_id).first()
    if not court:
        raise HTTPException(status_code=404, detail="Court not found")

    # Compute price (simple calculation)
    duration_hours = (payload.end_time - payload.start_time).total_seconds() / 3600
    if duration_hours <= 0:
        raise HTTPException(status_code=400, detail="Invalid time range")

    price_total = duration_hours * court.price_per_hour

    booking = models.Booking(
        user_id=payload.user_id,
        court_id=payload.court_id,
        start_time=payload.start_time,
        end_time=payload.end_time,
        price_total=price_total,
        status="confirmed",
    )
    db.add(booking)
    db.commit()
    db.refresh(booking)
    return booking
