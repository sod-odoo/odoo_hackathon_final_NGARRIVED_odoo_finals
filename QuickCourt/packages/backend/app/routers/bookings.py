from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from .. import schemas, services
from ..dependencies import get_db

router = APIRouter()

@router.get("/", response_model=List[schemas.Booking])
def list_bookings(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return services.list_bookings(db, skip=skip, limit=limit)

@router.post("/", response_model=schemas.Booking, status_code=status.HTTP_201_CREATED)
def create_booking(payload: schemas.BookingCreate, db: Session = Depends(get_db)):
    booking = services.create_booking_service(db, payload)
    if booking is False:
        raise HTTPException(status_code=404, detail="Court not found")
    if booking is None:
        raise HTTPException(status_code=409, detail="Booking time conflicts with existing booking")
    return booking
