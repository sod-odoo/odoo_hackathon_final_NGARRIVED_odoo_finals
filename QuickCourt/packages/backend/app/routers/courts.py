from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from .. import schemas, models
from ..dependencies import get_db

router = APIRouter()

@router.get("/", response_model=List[schemas.Court])
def read_courts(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return db.query(models.Court).offset(skip).limit(limit).all()

@router.get("/facility/{facility_id}", response_model=List[schemas.Court])
def read_courts_by_facility(facility_id: int, db: Session = Depends(get_db)):
    facility = db.query(models.Facility).filter(models.Facility.id == facility_id).first()
    if not facility:
        raise HTTPException(status_code=404, detail="Facility not found")
    return db.query(models.Court).filter(models.Court.facility_id == facility_id).all()
