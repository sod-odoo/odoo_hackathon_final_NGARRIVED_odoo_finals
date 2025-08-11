from fastapi import FastAPI
from .routers import auth  # Import our auth router
from .config.database import engine, Base

# Create database tables based on ORM models (if any are defined)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="QuickCourt API")

# Include the routers
app.include_router(auth.router, prefix="/api/v1/auth", tags=["Authentication"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the QuickCourt API"}