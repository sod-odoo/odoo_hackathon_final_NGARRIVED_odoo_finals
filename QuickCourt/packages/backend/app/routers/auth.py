from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from datetime import timedelta
from typing import Optional
import os

from app.config.database import get_db
from app.models.schemas import (
    UserCreate, UserLogin, UserResponse, Token, 
    UserPasswordReset, UserPasswordUpdate, UserUpdate
)
from app.models.models import UserRole, User
from app.services.auth_service import auth_service
from app.services.google_oauth_service import google_oauth_service
from app.config.oauth import is_google_oauth_configured
from app.dependencies import get_current_user, get_current_active_user

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/signup", response_model=dict)
async def signup(user_data: UserCreate, db: Session = Depends(get_db)):
    """User registration - account is created and verified immediately."""
    try:
        # Create user (already verified by default)
        user = auth_service.create_user(db, user_data)
        
        # Generate access token for immediate login
        access_token_expires = timedelta(minutes=auth_service.ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = auth_service.create_access_token(
            data={"sub": user.email, "user_id": user.id, "role": user.role.value},
            expires_delta=access_token_expires
        )
        
        return {
            "message": "User created successfully. Welcome to QuickCourt!",
            "user_id": user.id,
            "email": user.email,
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": user.id,
                "email": user.email,
                "full_name": user.full_name,
                "role": user.role.value,
                "is_verified": user.is_verified
            }
        }
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail="Internal server error")

@router.post("/login", response_model=Token)
async def login(user_credentials: UserLogin, db: Session = Depends(get_db)):
    """User login with email and password."""
    try:
        user = auth_service.authenticate_user(
            db, 
            user_credentials.email, 
            user_credentials.password
        )
        
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password",
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Account is deactivated"
            )
        
        # Create access token
        access_token_expires = timedelta(minutes=auth_service.ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = auth_service.create_access_token(
            data={"sub": user.email, "user_id": user.id, "role": user.role.value},
            expires_delta=access_token_expires
        )
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": user.id,
                "email": user.email,
                "full_name": user.full_name,
                "role": user.role.value,
                "is_verified": user.is_verified
            }
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"Login error: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: User = Depends(get_current_active_user)):
    """Get current user information."""
    return current_user

@router.put("/profile", response_model=UserResponse)
async def update_profile(
    user_update: UserUpdate,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Update user profile."""
    try:
        # Update user fields
        for field, value in user_update.dict(exclude_unset=True).items():
            if hasattr(current_user, field):
                setattr(current_user, field, value)
        
        db.commit()
        db.refresh(current_user)
        
        return current_user
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail="Failed to update profile")

@router.post("/change-password", response_model=dict)
async def change_password(
    password_data: dict,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Change user password."""
    try:
        current_password = password_data.get("current_password")
        new_password = password_data.get("new_password")
        
        if not current_password or not new_password:
            raise HTTPException(status_code=400, detail="Current and new password are required")
        
        success = auth_service.update_user_password(db, current_user.id, current_password, new_password)
        if success:
            return {"message": "Password changed successfully"}
        else:
            raise HTTPException(status_code=400, detail="Current password is incorrect")
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error in change password: {e}")
        raise HTTPException(status_code=500, detail="Failed to change password")

@router.post("/forgot-password", response_model=dict)
async def forgot_password(email_data: dict, db: Session = Depends(get_db)):
    """Send password reset email."""
    try:
        email = email_data.get("email")
        if not email:
            raise HTTPException(status_code=400, detail="Email is required")
            
        reset_token = auth_service.create_password_reset_token(db, email)
        if reset_token:
            return {"message": "Password reset email sent successfully"}
        else:
            # Don't reveal if email exists or not for security
            return {"message": "If the email exists, a password reset link has been sent"}
    except Exception as e:
        print(f"Error in forgot password: {e}")
        raise HTTPException(status_code=500, detail="Failed to process password reset request")

@router.post("/reset-password", response_model=dict)
async def reset_password(
    password_data: dict, 
    db: Session = Depends(get_db)
):
    """Reset password using reset token."""
    try:
        reset_token = password_data.get("reset_token")
        new_password = password_data.get("new_password")
        
        if not reset_token or not new_password:
            raise HTTPException(status_code=400, detail="Reset token and new password are required")
            
        success = auth_service.reset_password_with_token(db, reset_token, new_password)
        if success:
            return {"message": "Password reset successfully"}
        else:
            raise HTTPException(status_code=400, detail="Invalid or expired reset token")
    except Exception as e:
        print(f"Error in reset password: {e}")
        raise HTTPException(status_code=500, detail="Failed to reset password")

@router.get("/google/auth-url", response_model=dict)
async def get_google_auth_url():
    """Get Google OAuth authorization URL."""
    if not is_google_oauth_configured():
        raise HTTPException(
            status_code=400, 
            detail="Google OAuth not configured"
        )
    
    try:
        auth_url = google_oauth_service.get_auth_url()
        return {"auth_url": auth_url}
    except Exception as e:
        raise HTTPException(
            status_code=500, 
            detail=f"Failed to generate auth URL: {str(e)}"
        )

@router.get("/google/callback")
async def google_oauth_callback(
    code: str,
    state: Optional[str] = Query(None),
    role: Optional[UserRole] = Query(UserRole.USER),
    db: Session = Depends(get_db)
):
    """Handle Google OAuth callback and authenticate/create user."""
    if not is_google_oauth_configured():
        raise HTTPException(
            status_code=400, 
            detail="Google OAuth not configured"
        )
    
    try:
        # Exchange code for user info
        user_info = google_oauth_service.get_user_info(code)
        
        if not user_info:
            raise HTTPException(status_code=400, detail="Failed to get user info from Google")
        
        # Authenticate or create user
        user = google_oauth_service.authenticate_or_create_user(db, user_info, role)
        
        if not user:
            raise HTTPException(status_code=400, detail="Failed to authenticate user")
        
        # Create access token
        access_token_expires = timedelta(minutes=auth_service.ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = auth_service.create_access_token(
            data={"sub": user.email, "user_id": user.id, "role": user.role.value},
            expires_delta=access_token_expires
        )
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": user.id,
                "email": user.email,
                "full_name": user.full_name,
                "role": user.role.value,
                "is_verified": user.is_verified
            }
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"Google OAuth callback error: {e}")
        raise HTTPException(status_code=500, detail="OAuth authentication failed")
