from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from .. import schemas, services
from ..dependencies import get_db

router = APIRouter()

@router.get("/", response_model=List[schemas.Court])
def read_courts(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return services.get_courts(db, skip=skip, limit=limit)

@router.get("/facility/{facility_id}", response_model=List[schemas.Court])
def read_courts_by_facility(facility_id: int, db: Session = Depends(get_db)):
    return services.get_courts_by_facility(db, facility_id)

@router.get("/{court_id}", response_model=schemas.Court)
def read_court(court_id: int, db: Session = Depends(get_db)):
    court = services.get_court(db, court_id)
    if not court:
        raise HTTPException(status_code=404, detail="Court not found")
    return court

@router.post("/", response_model=schemas.Court, status_code=status.HTTP_201_CREATED)
def create_court(payload: schemas.CourtCreate, db: Session = Depends(get_db)):
    return services.create_court(db, payload)

@router.patch("/{court_id}", response_model=schemas.Court)
def update_court(court_id: int, payload: schemas.CourtUpdate, db: Session = Depends(get_db)):
    court = services.update_court(db, court_id, payload)
    if not court:
        raise HTTPException(status_code=404, detail="Court not found")
    return court

@router.delete("/{court_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_court(court_id: int, db: Session = Depends(get_db)):
    ok = services.delete_court(db, court_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Court not found")
    return None
