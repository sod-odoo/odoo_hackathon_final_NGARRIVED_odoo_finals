# packages/backend/app/routers/facilities.py
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from .. import schemas, services
from ..dependencies import get_db

router = APIRouter()

@router.get("/", response_model=List[schemas.Facility])
def read_facilities(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    facilities = services.get_facilities(db, skip=skip, limit=limit)
    return facilities

@router.get("/{facility_id}", response_model=schemas.Facility)
def read_facility(facility_id: int, db: Session = Depends(get_db)):
    facility = services.get_facility(db, facility_id)
    if not facility:
        raise HTTPException(status_code=404, detail="Facility not found")
    return facility

@router.post("/", response_model=schemas.Facility, status_code=status.HTTP_201_CREATED)
def create_facility(payload: schemas.FacilityCreate, db: Session = Depends(get_db)):
    return services.create_facility(db, payload)

@router.patch("/{facility_id}", response_model=schemas.Facility)
def update_facility(facility_id: int, payload: schemas.FacilityUpdate, db: Session = Depends(get_db)):
    facility = services.update_facility(db, facility_id, payload)
    if not facility:
        raise HTTPException(status_code=404, detail="Facility not found")
    return facility

@router.delete("/{facility_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_facility(facility_id: int, db: Session = Depends(get_db)):
    ok = services.delete_facility(db, facility_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Facility not found")
    return None