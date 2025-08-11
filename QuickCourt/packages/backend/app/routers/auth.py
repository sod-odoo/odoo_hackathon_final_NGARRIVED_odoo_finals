from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta

from app.config.database import get_db
from app.models.schemas import Token, LoginRequest, SignupRequest, OTPVerification, UserResponse
from app.services.auth_service import (
    authenticate_user, create_user, verify_user_otp, create_access_token,
    ACCESS_TOKEN_EXPIRE_MINUTES
)
from app.services.google_oauth_service import GoogleOAuthService
from app.config.oauth import get_google_auth_url, is_google_oauth_configured
from app.models.models import User

router = APIRouter()

@router.post("/login", response_model=Token)
async def login(
    login_data: LoginRequest,
    db: Session = Depends(get_db)
):
    user = authenticate_user(db, login_data.email, login_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    if not user.is_verified:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please verify your email with OTP first"
        )
    
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Account is deactivated"
        )
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/google/auth-url")
async def get_google_auth_url_endpoint():
    """Get Google OAuth authorization URL"""
    if not is_google_oauth_configured():
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Google OAuth not configured"
        )
    
    oauth_service = GoogleOAuthService()
    state = oauth_service.generate_state()
    
    auth_url = get_google_auth_url(state)
    return {
        "auth_url": auth_url,
        "state": state
    }

@router.get("/google/callback")
async def google_oauth_callback(
    code: str,
    state: str,
    role: str = "user",  # Default role for OAuth users
    db: Session = Depends(get_db)
):
    """Handle Google OAuth callback"""
    if not is_google_oauth_configured():
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Google OAuth not configured"
        )
    
    try:
        oauth_service = GoogleOAuthService()
        result = await oauth_service.complete_oauth_flow(db, code, role)
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@router.post("/signup", response_model=UserResponse)
async def signup(
    signup_data: SignupRequest,
    db: Session = Depends(get_db)
):
    # Check if user already exists
    existing_user = db.query(User).filter(User.email == signup_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Create new user
    user = create_user(
        db=db,
        email=signup_data.email,
        password=signup_data.password,
        full_name=signup_data.full_name,
        role=signup_data.role.value,
        avatar=signup_data.avatar
    )
    
    return user

@router.post("/verify-otp")
async def verify_otp(
    otp_data: OTPVerification,
    db: Session = Depends(get_db)
):
    success = verify_user_otp(db, otp_data.email, otp_data.otp)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired OTP"
        )
    
    return {"message": "Email verified successfully"}

@router.post("/resend-otp")
async def resend_otp(
    email: str,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    if user.is_verified:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User is already verified"
        )
    
    # Generate new OTP
    from app.services.auth_service import generate_otp, send_otp_email
    from datetime import datetime, timedelta
    
    otp = generate_otp()
    otp_expires = datetime.utcnow() + timedelta(minutes=10)
    
    user.otp = otp
    user.otp_expires = otp_expires
    db.commit()
    
    # Send OTP email
    send_otp_email(email, otp)
    
    return {"message": "OTP sent successfully"}

@router.post("/login-form", response_model=Token)
async def login_form(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):
    user = authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    if not user.is_verified:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Please verify your email with OTP first"
        )
    
    if not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Account is deactivated"
        )
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer"}
