#!/usr/bin/env python3
"""
Simple test script to verify basic functionality.
"""

import sys
import os

# Add the current directory to Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

try:
    print("Testing imports...")
    from app import create_app, db
    print("✅ Flask app and db imported successfully")
    
    app = create_app()
    print("✅ App created successfully")
    
    with app.app_context():
        print("✅ App context entered successfully")
        
        # Try to create tables
        db.create_all()
        print("✅ Tables created successfully")
        
        # Check what tables were created
        from sqlalchemy import inspect
        inspector = inspect(db.engine)
        tables = inspector.get_table_names()
        print(f"📋 Tables created: {tables}")
        
except Exception as e:
    print(f"❌ Error: {e}")
    import traceback
    traceback.print_exc()
