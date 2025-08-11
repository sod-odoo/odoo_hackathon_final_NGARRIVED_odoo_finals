from sqlalchemy.orm import Session
from .. import models, schemas


def get_courts(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Court).offset(skip).limit(limit).all()


def get_courts_by_facility(db: Session, facility_id: int):
    return db.query(models.Court).filter(models.Court.facility_id == facility_id).all()


def get_court(db: Session, court_id: int):
    return db.query(models.Court).filter(models.Court.id == court_id).first()


def create_court(db: Session, payload: schemas.CourtCreate):
    court = models.Court(
        facility_id=payload.facility_id,
        name=payload.name,
        sport_type=payload.sport_type,
        price_per_hour=payload.price_per_hour,
    )
    db.add(court)
    db.commit()
    db.refresh(court)
    return court


def update_court(db: Session, court_id: int, payload: schemas.CourtUpdate):
    court = get_court(db, court_id)
    if not court:
        return None
    if payload.name is not None:
        court.name = payload.name
    if payload.sport_type is not None:
        court.sport_type = payload.sport_type
    if payload.price_per_hour is not None:
        court.price_per_hour = payload.price_per_hour
    db.commit()
    db.refresh(court)
    return court


def delete_court(db: Session, court_id: int) -> bool:
    court = get_court(db, court_id)
    if not court:
        return False
    db.delete(court)
    db.commit()
    return True
