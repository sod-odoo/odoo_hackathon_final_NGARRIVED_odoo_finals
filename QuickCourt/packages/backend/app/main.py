from fastapi import FastAPI
from .routers import auth  # Import our auth router

app = FastAPI(title="QuickCourt API")

# Include the routers
app.include_router(auth.router, prefix="/api/v1/auth", tags=["Authentication"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the QuickCourt API"}