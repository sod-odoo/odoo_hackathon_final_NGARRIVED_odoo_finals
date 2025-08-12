#!/bin/bash

echo "Setting up QuickCourt SQLite Database..."
echo "========================================"

# Navigate to backend directory
cd packages/backend

# Check if Python is available
if ! command -v python3 &> /dev/null; then
    echo "Python 3 is not installed. Please install Python 3 first."
    exit 1
fi

# Install dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt

# Initialize database
echo "Initializing database..."
python3 init_db.py

echo ""
echo "Database setup complete!"
echo "You can now run your Flask application with: python3 run.py"
echo ""
echo "Database file location: packages/backend/quickcourt.db"
