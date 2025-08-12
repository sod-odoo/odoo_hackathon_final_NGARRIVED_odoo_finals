#!/usr/bin/env python3
"""
Simple database setup script for QuickCourt
"""

import os
import sqlite3
from pathlib import Path

def setup_database():
    """Set up the database with the correct schema"""
    
    # Get the database path
    db_path = Path(__file__).parent / 'instance' / 'quickcourt.db'
    
    # Remove existing database if it exists
    if db_path.exists():
        try:
            os.remove(db_path)
            print(f"Removed existing database: {db_path}")
        except PermissionError:
            print(f"Database file is in use. Please stop any running Flask applications first.")
            print(f"Database path: {db_path}")
            return False
        except Exception as e:
            print(f"Error removing database: {e}")
            return False
    
    # Create the instance directory if it doesn't exist
    db_path.parent.mkdir(exist_ok=True)
    
    # Create database connection
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    print(f"Creating new database: {db_path}")
    
    try:
        # Read and execute the schema file
        schema_file = Path(__file__).parent / 'schema.sql'
        
        if not schema_file.exists():
            print(f"Schema file not found: {schema_file}")
            return False
        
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
        
        return True
        
    except Exception as e:
        print(f"Error initializing database: {e}")
        conn.rollback()
        return False
    finally:
        conn.close()

def add_sample_data():
    """Add some sample data to the database"""
    
    db_path = Path(__file__).parent / 'instance' / 'quickcourt.db'
    
    if not db_path.exists():
        print("Database not found. Please run setup_database() first.")
        return False
    
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    try:
        # Add sample users (with hashed passwords)
        users_data = [
            ('John Doe', 'john@example.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8KqKjqG', 'user', 1),  # password: TestPass123
            ('Jane Smith', 'jane@example.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8KqKjqG', 'owner', 1),  # password: TestPass123
            ('Admin User', 'admin@quickcourt.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/8KqKjqG', 'admin', 1)  # password: TestPass123
        ]
        
        cursor.executemany(
            "INSERT INTO users (full_name, email, password_hash, role, is_email_verified) VALUES (?, ?, ?, ?, ?)",
            users_data
        )
        
        # Add sample facilities
        facilities_data = [
            (2, 'Downtown Sports Center', 'Premium sports facility in the heart of the city', '123 Main St, Downtown', 'approved', 'Downtown', '+1234567890', 'info@downtownsports.com', '6:00 AM - 10:00 PM', 1),
            (2, 'Community Tennis Club', 'Friendly tennis club for all skill levels', '456 Oak Ave, Suburbs', 'approved', 'Suburbs', '+1234567891', 'info@tennisclub.com', '7:00 AM - 9:00 PM', 0)
        ]
        
        cursor.executemany(
            "INSERT INTO facilities (owner_id, name, description, address, status, short_location, contact_phone, contact_email, open_hours, featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            facilities_data
        )
        
        # Add sample courts
        courts_data = [
            (1, 'Basketball Court 1', 'basketball', 25.00, 1, 'Professional basketball court with wooden flooring'),
            (1, 'Tennis Court 1', 'tennis', 30.00, 1, 'Hard court tennis surface'),
            (1, 'Badminton Court 1', 'badminton', 20.00, 1, 'Indoor badminton court'),
            (2, 'Tennis Court 1', 'tennis', 35.00, 1, 'Clay court tennis surface'),
            (2, 'Tennis Court 2', 'tennis', 35.00, 1, 'Clay court tennis surface')
        ]
        
        cursor.executemany(
            "INSERT INTO courts (facility_id, name, sport_type, price_per_hour, is_active, description) VALUES (?, ?, ?, ?, ?, ?)",
            courts_data
        )
        
        # Add sample amenities
        amenities_data = [
            ('Parking', 'Free parking available', 'car'),
            ('Shower', 'Clean shower facilities', 'shower'),
            ('Equipment Rental', 'Sports equipment available for rent', 'equipment'),
            ('Cafe', 'Refreshments and snacks', 'coffee'),
            ('WiFi', 'Free WiFi access', 'wifi')
        ]
        
        cursor.executemany(
            "INSERT INTO amenities (name, description, icon) VALUES (?, ?, ?)",
            amenities_data
        )
        
        # Add facility amenities
        facility_amenities_data = [
            (1, 1), (1, 2), (1, 3), (1, 4), (1, 5),  # Downtown Sports Center has all amenities
            (2, 1), (2, 2), (2, 3)  # Community Tennis Club has parking, shower, equipment rental
        ]
        
        cursor.executemany(
            "INSERT INTO facility_amenities (facility_id, amenity_id) VALUES (?, ?)",
            facility_amenities_data
        )
        
        # Commit changes
        conn.commit()
        print("Sample data added successfully!")
        return True
        
    except Exception as e:
        print(f"Error adding sample data: {e}")
        conn.rollback()
        return False
    finally:
        conn.close()

def main():
    """Main function to set up the database"""
    print("QuickCourt Database Setup")
    print("=" * 40)
    
    # Set up database
    if setup_database():
        print("\n" + "=" * 40)
        print("Adding sample data...")
        
        # Add sample data
        if add_sample_data():
            print("\n" + "=" * 40)
            print("Database setup complete!")
            print("You can now run your Flask application.")
            return True
        else:
            print("Failed to add sample data.")
            return False
    else:
        print("Failed to set up database.")
        return False

if __name__ == "__main__":
    success = main()
    if not success:
        exit(1)
