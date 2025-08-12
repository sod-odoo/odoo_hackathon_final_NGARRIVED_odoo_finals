#!/usr/bin/env python3
import sqlite3
import os

# Check the instance database
instance_db_path = os.path.join(os.getcwd(), 'instance', 'quickcourt.db')
print("Instance database path:", instance_db_path)
print("Instance database exists:", os.path.exists(instance_db_path))
print("Instance database size:", os.path.getsize(instance_db_path) if os.path.exists(instance_db_path) else "N/A")

try:
    # Check if tables exist using direct SQLite connection
    conn = sqlite3.connect(instance_db_path)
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
