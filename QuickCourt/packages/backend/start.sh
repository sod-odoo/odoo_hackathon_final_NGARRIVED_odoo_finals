#!/bin/bash

# QuickCourt Flask Backend Startup Script
echo "🚀 Starting QuickCourt Flask Backend..."
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "📦 Virtual environment not found. Creating one..."
    python3 -m venv venv
    echo "✅ Virtual environment created successfully!"
    echo ""
fi

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install dependencies if requirements.txt exists
if [ -f "requirements.txt" ]; then
    echo "📥 Installing/updating dependencies..."
    pip install -r requirements.txt
    echo ""
fi

# Check if .env file exists, if not copy from example
if [ ! -f ".env" ]; then
    if [ -f "env.example" ]; then
        echo "📝 Creating .env file from template..."
        cp env.example .env
        echo "⚠️  Please edit .env file with your configuration before running."
        echo ""
    fi
fi

# Start the Flask application
echo "🌐 Starting Flask development server..."
echo "📍 The API will be available at http://localhost:5000"
echo "⏹️  Press Ctrl+C to stop the server"
echo ""
python run.py
