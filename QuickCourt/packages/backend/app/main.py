from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import auth, facilities, courts, bookings 
from .config.database import engine, Base
from . import models

# Create database tables based on ORM models 
Base.metadata.create_all(bind=engine)

app = FastAPI(title="QuickCourt API")

origins = [
    "http://localhost:3000",
    "http://localhost:5173",  # Vite default dev port
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"], # Allow all methods
    allow_headers=["*"], # Allow all headers
)

# Include the routers
app.include_router(auth.router, prefix="/api/v1/auth", tags=["Authentication"])
app.include_router(facilities.router, prefix="/api/v1/facilities", tags=["Facilities"])
app.include_router(courts.router, prefix="/api/v1/courts", tags=["Courts"])
app.include_router(bookings.router, prefix="/api/v1/bookings", tags=["Bookings"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the QuickCourt API"}