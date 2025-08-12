#!/usr/bin/env python3
from app import create_app, db
from app.models import User
import sqlite3
import os

app = create_app()
with app.app_context():
    print("Database URI:", app.config['SQLALCHEMY_DATABASE_URI'])
    
    # Get the actual database path
    db_path = app.config['SQLALCHEMY_DATABASE_URI'].replace('sqlite:///', '')
    if not db_path.startswith('/') and not db_path.startswith('C:'):
        # Relative path, make it absolute
        db_path = os.path.join(os.getcwd(), db_path)
    
    print("Actual database path:", db_path)
    print("Database file exists:", os.path.exists(db_path))
    print("Database file size:", os.path.getsize(db_path) if os.path.exists(db_path) else "N/A")
    
    try:
        # Check if tables exist using direct SQLite connection
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table'")
        tables = [row[0] for row in cursor.fetchall()]
        print("Tables exist:", tables)
        
        # Check if users table has data
        if 'users' in tables:
            cursor.execute("SELECT COUNT(*) FROM users")
            user_count = cursor.fetchone()[0]
            print(f"Users in database: {user_count}")
            
            if user_count > 0:
                cursor.execute("SELECT email, role, is_email_verified FROM users")
                users = cursor.fetchall()
                for user in users:
                    print(f"User: {user[0]} - Role: {user[1]} - Verified: {user[2]}")
        else:
            print("Users table does not exist")
            
        conn.close()
            
    except Exception as e:
        print(f"Error: {e}")
