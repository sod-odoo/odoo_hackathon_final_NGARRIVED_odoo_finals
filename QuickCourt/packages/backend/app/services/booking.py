from sqlalchemy.orm import Session
from sqlalchemy import and_
from .. import models, schemas


def list_bookings(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Booking).offset(skip).limit(limit).all()


def has_conflict(db: Session, court_id: int, start, end) -> bool:
    q = db.query(models.Booking).filter(
        models.Booking.court_id == court_id,
        and_(models.Booking.start_time < end, models.Booking.end_time > start),
        models.Booking.status != "cancelled",
    )
    return db.query(q.exists()).scalar()


def create_booking(db: Session, payload: schemas.BookingCreate):
    if has_conflict(db, payload.court_id, payload.start_time, payload.end_time):
        return None
    court = db.query(models.Court).filter(models.Court.id == payload.court_id).first()
    if not court:
        return False
    duration_hours = (payload.end_time - payload.start_time).total_seconds() / 3600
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
