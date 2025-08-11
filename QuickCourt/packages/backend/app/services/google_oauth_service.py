import httpx
import secrets
from typing import Optional, Dict, Any
from sqlalchemy.orm import Session
from app.config.oauth import (
    GOOGLE_CLIENT_ID, 
    GOOGLE_CLIENT_SECRET, 
    GOOGLE_TOKEN_URL, 
    GOOGLE_USER_INFO_URL
)
from app.models.models import User
from app.services.auth_service import create_access_token, get_password_hash

class GoogleOAuthService:
    def __init__(self):
        self.client_id = GOOGLE_CLIENT_ID
        self.client_secret = GOOGLE_CLIENT_SECRET
    
    def generate_state(self) -> str:
        """Generate a random state parameter for OAuth security"""
        return secrets.token_urlsafe(32)
    
    async def exchange_code_for_tokens(self, code: str) -> Optional[Dict[str, Any]]:
        """Exchange authorization code for access tokens"""
        if not self.client_id or not self.client_secret:
            raise ValueError("Google OAuth not configured")
        
        token_data = {
            "client_id": self.client_id,
            "client_secret": self.client_secret,
            "code": code,
            "grant_type": "authorization_code",
            "redirect_uri": "http://localhost:5174/auth/google/callback"
        }
        
        async with httpx.AsyncClient() as client:
            response = await client.post(GOOGLE_TOKEN_URL, data=token_data)
            
            if response.status_code == 200:
                return response.json()
            else:
                raise Exception(f"Token exchange failed: {response.text}")
    
    async def get_user_info(self, access_token: str) -> Optional[Dict[str, Any]]:
        """Get user information from Google using access token"""
        headers = {"Authorization": f"Bearer {access_token}"}
        
        async with httpx.AsyncClient() as client:
            response = await client.get(GOOGLE_USER_INFO_URL, headers=headers)
            
            if response.status_code == 200:
                return response.json()
            else:
                raise Exception(f"Failed to get user info: {response.text}")
    
    async def authenticate_or_create_user(
        self, 
        db: Session, 
        google_user_info: Dict[str, Any],
        role: str = "user"  # Allow role selection
    ) -> User:
        """Authenticate existing user or create new one from Google OAuth"""
        email = google_user_info.get("email")
        
        if not email:
            raise ValueError("Email not provided by Google")
        
        # Check if user already exists
        user = db.query(User).filter(User.email == email).first()
        
        if user:
            # User exists, return them
            return user
        
        # Create new user with selected role
        new_user = User(
            email=email,
            full_name=google_user_info.get("name", "Google User"),
            avatar=google_user_info.get("picture"),
            role=role,  # Use provided role instead of default
            is_verified=True,  # Google users are pre-verified
            password_hash=get_password_hash(secrets.token_urlsafe(32))  # Random password
        )
        
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        
        return new_user
    
    async def complete_oauth_flow(
        self, 
        db: Session, 
        code: str,
        role: str = "user"  # Allow role selection
    ) -> Dict[str, Any]:
        """Complete the OAuth flow and return user data with token"""
        try:
            # Exchange code for tokens
            tokens = await self.exchange_code_for_tokens(code)
            access_token = tokens.get("access_token")
            
            if not access_token:
                raise ValueError("No access token received")
            
            # Get user info from Google
            google_user_info = await self.get_user_info(access_token)
            
            # Authenticate or create user with selected role
            user = await self.authenticate_or_create_user(db, google_user_info, role)
            
            # Create JWT token
            token_data = {
                "sub": str(user.id),
                "email": user.email,
                "role": user.role
            }
            
            jwt_token = create_access_token(token_data)
            
            return {
                "access_token": jwt_token,
                "token_type": "bearer",
                "user": {
                    "id": user.id,
                    "email": user.email,
                    "full_name": user.full_name,
                    "role": user.role,
                    "avatar": user.avatar
                }
            }
            
        except Exception as e:
            raise Exception(f"OAuth flow failed: {str(e)}")
