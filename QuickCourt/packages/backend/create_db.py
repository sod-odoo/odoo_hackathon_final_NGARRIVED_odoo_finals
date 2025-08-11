#!/usr/bin/env python3
"""
Simple script to create database tables
"""

from app.config.database import engine
from app.models.models import Base

def create_tables():
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    print("✅ Database tables created successfully!")

if __name__ == "__main__":
    create_tables()
