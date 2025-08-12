#!/usr/bin/env python3
"""
Enhanced QuickCourt Setup Script
Sets up Google OAuth, SendGrid, and enhanced features
"""

import os
import sys
import requests
from pathlib import Path

def create_env_file():
    """Create .env file with user input"""
    print("🔧 Setting up Enhanced QuickCourt Configuration")
    print("=" * 50)
    
    env_content = []
    
    # Flask Configuration
    print("\n📝 Flask Configuration:")
    secret_key = input("Enter Flask Secret Key (or press Enter for default): ").strip()
    env_content.append(f"SECRET_KEY={secret_key or 'your-super-secret-key-change-in-production'}")
    
    # Database Configuration
    print("\n🗄️ Database Configuration:")
    env_content.append("DATABASE_URL=sqlite:///quickcourt.db")
    env_content.append("ADMIN_DB_URL=sqlite:///admin_database.db")
    env_content.append("USER_DB_URL=sqlite:///user_database.db")
    env_content.append("FACILITATOR_DB_URL=sqlite:///facilitator_database.db")
    
    # Google OAuth Configuration
    print("\n🔐 Google OAuth Configuration:")
    print("To get Google OAuth credentials:")
    print("1. Go to https://console.developers.google.com/")
    print("2. Create a new project or select existing")
    print("3. Enable Google+ API")
    print("4. Create OAuth 2.0 credentials")
    print("5. Add http://localhost:5000/api/auth/google/callback to authorized redirect URIs")
    
    google_client_id = input("Enter Google Client ID: ").strip()
    google_client_secret = input("Enter Google Client Secret: ").strip()
    
    if google_client_id and google_client_secret:
        env_content.append(f"GOOGLE_CLIENT_ID={google_client_id}")
        env_content.append(f"GOOGLE_CLIENT_SECRET={google_client_secret}")
        env_content.append("GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback")
    else:
        env_content.append("# GOOGLE_CLIENT_ID=your-google-client-id-here")
        env_content.append("# GOOGLE_CLIENT_SECRET=your-google-client-secret-here")
        env_content.append("# GOOGLE_REDIRECT_URI=http://localhost:5000/api/auth/google/callback")
    
    # SendGrid Configuration
    print("\n📧 SendGrid Configuration:")
    print("To get SendGrid API key:")
    print("1. Go to https://sendgrid.com/")
    print("2. Create account and verify sender")
    print("3. Generate API key in Settings > API Keys")
    
    sendgrid_api_key = input("Enter SendGrid API Key: ").strip()
    sendgrid_from_email = input("Enter From Email (or press Enter for default): ").strip()
    sendgrid_from_name = input("Enter From Name (or press Enter for default): ").strip()
    
    if sendgrid_api_key:
        env_content.append(f"SENDGRID_API_KEY={sendgrid_api_key}")
        env_content.append(f"SENDGRID_FROM_EMAIL={sendgrid_from_email or 'noreply@quickcourt.com'}")
        env_content.append(f"SENDGRID_FROM_NAME={sendgrid_from_name or 'QuickCourt'}")
    else:
        env_content.append("# SENDGRID_API_KEY=your-sendgrid-api-key-here")
        env_content.append("# SENDGRID_FROM_EMAIL=noreply@quickcourt.com")
        env_content.append("# SENDGRID_FROM_NAME=QuickCourt")
    
    # JWT Configuration
    print("\n🔑 JWT Configuration:")
    jwt_secret = input("Enter JWT Secret Key (or press Enter for default): ").strip()
    env_content.append(f"JWT_SECRET_KEY={jwt_secret or 'your-jwt-secret-key-change-in-production'}")
    env_content.append("JWT_ACCESS_TOKEN_EXPIRES=24")
    
    # CORS Configuration
    print("\n🌐 CORS Configuration:")
    env_content.append("CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000")
    
    # File Upload Configuration
    print("\n📁 File Upload Configuration:")
    env_content.append("MAX_CONTENT_LENGTH=16777216")
    env_content.append("UPLOAD_FOLDER=uploads")
    
    # Write .env file
    env_path = Path('.env')
    with open(env_path, 'w') as f:
        f.write('\n'.join(env_content))
    
    print(f"\n✅ Environment file created: {env_path.absolute()}")
    return True

def install_dependencies():
    """Install required Python packages"""
    print("\n📦 Installing Dependencies...")
    
    try:
        import subprocess
        subprocess.run([sys.executable, '-m', 'pip', 'install', '-r', 'requirements.txt'], check=True)
        print("✅ Dependencies installed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Error installing dependencies: {e}")
        return False
    except Exception as e:
        print(f"❌ Error: {e}")
        return False

def test_google_oauth():
    """Test Google OAuth configuration"""
    print("\n🧪 Testing Google OAuth Configuration...")
    
    try:
        from dotenv import load_dotenv
        load_dotenv()
        
        client_id = os.getenv('GOOGLE_CLIENT_ID')
        client_secret = os.getenv('GOOGLE_CLIENT_SECRET')
        
        if not client_id or not client_secret:
            print("⚠️ Google OAuth not configured - skipping test")
            return True
        
        # Test Google OAuth URL generation
        redirect_uri = "http://localhost:5000/api/auth/google/callback"
        auth_url = f"https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id={client_id}&redirect_uri={redirect_uri}&scope=openid%20email%20profile"
        
        print(f"✅ Google OAuth URL generated: {auth_url[:50]}...")
        return True
        
    except Exception as e:
        print(f"❌ Google OAuth test failed: {e}")
        return False

def test_sendgrid():
    """Test SendGrid configuration"""
    print("\n🧪 Testing SendGrid Configuration...")
    
    try:
        from dotenv import load_dotenv
        load_dotenv()
        
        api_key = os.getenv('SENDGRID_API_KEY')
        
        if not api_key:
            print("⚠️ SendGrid not configured - skipping test")
            return True
        
        # Test SendGrid connection
        from sendgrid import SendGridAPIClient
        sg = SendGridAPIClient(api_key=api_key)
        
        # Get account info
        response = sg.client.user.profile.get()
        if response.status_code == 200:
            account_info = response.body
            print(f"✅ SendGrid connected: {account_info.get('first_name', 'Unknown')} {account_info.get('last_name', '')}")
            return True
        else:
            print(f"❌ SendGrid test failed: {response.status_code}")
            return False
        
    except Exception as e:
        print(f"❌ SendGrid test failed: {e}")
        return False

def create_directories():
    """Create necessary directories"""
    print("\n📁 Creating Directories...")
    
    directories = ['uploads', 'logs', 'temp']
    
    for directory in directories:
        Path(directory).mkdir(exist_ok=True)
        print(f"✅ Created directory: {directory}")
    
    return True

def main():
    """Main setup function"""
    print("🚀 Enhanced QuickCourt Setup")
    print("=" * 40)
    
    try:
        # Create .env file
        if not create_env_file():
            print("❌ Failed to create environment file")
            return False
        
        # Install dependencies
        if not install_dependencies():
            print("❌ Failed to install dependencies")
            return False
        
        # Create directories
        if not create_directories():
            print("❌ Failed to create directories")
            return False
        
        # Test configurations
        test_google_oauth()
        test_sendgrid()
        
        print("\n🎉 Setup Complete!")
        print("\n📋 Next Steps:")
        print("1. Copy .env.example to .env and fill in your credentials")
        print("2. Run: python app_enhanced.py")
        print("3. Access admin panel: admin@quickcourt.com / admin123")
        print("\n🔗 Useful Links:")
        print("- Google OAuth: https://console.developers.google.com/")
        print("- SendGrid: https://sendgrid.com/")
        print("- QuickCourt Docs: Check README.md")
        
        return True
        
    except Exception as e:
        print(f"❌ Setup failed: {e}")
        return False

if __name__ == "__main__":
    success = main()
    if not success:
        sys.exit(1)
