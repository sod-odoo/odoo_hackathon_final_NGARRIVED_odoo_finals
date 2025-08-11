from sqlalchemy.orm import Session
from sqlalchemy import select
from .. import models, schemas


def get_facilities(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Facility).offset(skip).limit(limit).all()


def get_facility(db: Session, facility_id: int):
    return db.query(models.Facility).filter(models.Facility.id == facility_id).first()


def create_facility(db: Session, payload: schemas.FacilityCreate):
    facility = models.Facility(
        name=payload.name,
        address=payload.address,
        owner_id=payload.owner_id,
    )
    db.add(facility)
    db.commit()
    db.refresh(facility)
    return facility


def update_facility(db: Session, facility_id: int, payload: schemas.FacilityUpdate):
    facility = get_facility(db, facility_id)
    if not facility:
        return None
    if payload.name is not None:
        facility.name = payload.name
    if payload.address is not None:
        facility.address = payload.address
    db.commit()
    db.refresh(facility)
    return facility


def delete_facility(db: Session, facility_id: int) -> bool:
    facility = get_facility(db, facility_id)
    if not facility:
        return False
    db.delete(facility)
    db.commit()
    return True
