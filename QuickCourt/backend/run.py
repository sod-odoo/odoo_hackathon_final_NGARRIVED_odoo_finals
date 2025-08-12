#!/usr/bin/env python3
"""
QuickCourt Backend Startup Script
"""

import os
import sys

def main():
    print("🚀 Starting QuickCourt Backend...")
    
    # Check if required packages are installed
    try:
        import flask
        import flask_cors
        import flask_sqlalchemy
        import jwt
        print("✅ All required packages are installed")
    except ImportError as e:
        print(f"❌ Missing package: {e}")
        print("Please install requirements: pip install -r requirements.txt")
        sys.exit(1)
    
    # Start the Flask application
    from app import app
    
    print("🌐 Server starting on http://localhost:5000")
    print("📚 API Documentation available at http://localhost:5000/api")
    print("🔄 Press Ctrl+C to stop the server")
    
    app.run(debug=True, host='0.0.0.0', port=5000)

if __name__ == "__main__":
    main()
