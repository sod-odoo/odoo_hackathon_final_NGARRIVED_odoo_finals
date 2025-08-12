#!/usr/bin/env python3
"""
Development startup script for QuickCourt Backend
"""

import os
import sys
from app import create_app

def main():
    """Main startup function"""
    print("🚀 Starting QuickCourt Backend...")
    
    # Set development environment
    os.environ['FLASK_DEBUG'] = 'True'
    os.environ['FLASK_ENV'] = 'development'
    
    # Create Flask app
    app = create_app()
    
    print("✅ QuickCourt Backend initialized successfully!")
    print("🌐 Server will start on http://localhost:5000")
    print("📚 API Documentation: http://localhost:5000/api/v1/")
    print("🔍 Health Check: http://localhost:5000/api/v1/health")
    print("\n📋 Available endpoints:")
    print("   Authentication: /api/v1/auth/*")
    print("   Home: /api/v1/home/*")
    print("   Venues: /api/v1/venues/*")
    print("   Bookings: /api/v1/bookings/*")
    print("   Profile: /api/v1/profile/*")
    print("\n💡 Demo accounts:")
    print("   User: john@example.com / password123")
    print("   Admin: admin@quickcourt.com / admin123")
    print("\n🔄 Press Ctrl+C to stop the server")
    
    # Run the app
    app.run(
        host='0.0.0.0',
        port=5000,
        debug=True,
        use_reloader=True
    )

if __name__ == '__main__':
    try:
        main()
    except KeyboardInterrupt:
        print("\n👋 QuickCourt Backend stopped. Goodbye!")
        sys.exit(0)
    except Exception as e:
        print(f"❌ Error starting QuickCourt Backend: {e}")
        sys.exit(1)
