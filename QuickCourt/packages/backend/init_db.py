#!/usr/bin/env python3
"""
Database initialization script for QuickCourt SQLite database
Run this script to create the database and tables
"""

import os
import sqlite3
from pathlib import Path

def init_database():
    """Initialize the SQLite database with all tables"""
    
    # Get the database path
    db_path = Path(__file__).parent / 'quickcourt.db'
    
    # Remove existing database if it exists
    if db_path.exists():
        os.remove(db_path)
        print(f"Removed existing database: {db_path}")
    
    # Create database connection
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    print(f"Creating new database: {db_path}")
    
    try:
        # Read and execute the schema file
        schema_file = Path(__file__).parent.parent.parent / 'database' / 'migrations' / '001_initial_schema.sql'
        
        if not schema_file.exists():
            print(f"Schema file not found: {schema_file}")
            return
        
        with open(schema_file, 'r') as f:
            schema_sql = f.read()
        
        # Split by semicolon and execute each statement
        statements = [stmt.strip() for stmt in schema_sql.split(';') if stmt.strip()]
        
        for statement in statements:
            if statement and not statement.startswith('--'):
                cursor.execute(statement)
                print(f"Executed: {statement[:50]}...")
        
        # Commit changes
        conn.commit()
        print("Database initialized successfully!")
        
        # Show table information
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
        tables = cursor.fetchall()
        print(f"\nCreated tables: {[table[0] for table in tables]}")
        
    except Exception as e:
        print(f"Error initializing database: {e}")
        conn.rollback()
    finally:
        conn.close()

def add_sample_data():
    """Add some sample data to the database"""
    
    db_path = Path(__file__).parent / 'quickcourt.db'
    
    if not db_path.exists():
        print("Database not found. Please run init_database() first.")
        return
    
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    try:
        # Add sample users
        users_data = [
            ('John Doe', 'john@example.com', 'hashed_password_123', 'user'),
            ('Jane Smith', 'jane@example.com', 'hashed_password_456', 'owner'),
            ('Admin User', 'admin@quickcourt.com', 'hashed_password_admin', 'admin')
        ]
        
        cursor.executemany(
            "INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)",
            users_data
        )
        
        # Add sample facilities
        facilities_data = [
            (2, 'Downtown Sports Center', 'Premium sports facility in the heart of the city', '123 Main St, Downtown', 'approved'),
            (2, 'Community Tennis Club', 'Friendly tennis club for all skill levels', '456 Oak Ave, Suburbs', 'approved')
        ]
        
        cursor.executemany(
            "INSERT INTO facilities (owner_id, name, description, address, status) VALUES (?, ?, ?, ?, ?)",
            facilities_data
        )
        
        # Add sample courts
        courts_data = [
            (1, 'Basketball Court 1', 'basketball', 25.00),
            (1, 'Basketball Court 2', 'basketball', 25.00),
            (1, 'Tennis Court 1', 'tennis', 30.00),
            (2, 'Tennis Court 1', 'tennis', 28.00),
            (2, 'Tennis Court 2', 'tennis', 28.00)
        ]
        
        cursor.executemany(
            "INSERT INTO courts (facility_id, name, sport_type, price_per_hour) VALUES (?, ?, ?, ?)",
            courts_data
        )
        
        # Add sample amenities
        amenities_data = [
            ('Parking', 'Free parking available', 'car'),
            ('Shower Facilities', 'Clean shower and changing rooms', 'shower'),
            ('Equipment Rental', 'Sports equipment available for rent', 'equipment'),
            ('Café', 'Refreshments and snacks', 'coffee')
        ]
        
        cursor.executemany(
            "INSERT INTO amenities (name, description, icon) VALUES (?, ?, ?)",
            amenities_data
        )
        
        # Commit changes
        conn.commit()
        print("Sample data added successfully!")
        
    except Exception as e:
        print(f"Error adding sample data: {e}")
        conn.rollback()
    finally:
        conn.close()

if __name__ == "__main__":
    print("QuickCourt Database Initialization")
    print("=" * 40)
    
    # Initialize database
    init_database()
    
    # Add sample data
    print("\n" + "=" * 40)
    add_sample_data()
    
    print("\nDatabase setup complete!")
    print("You can now run your Flask application.")
