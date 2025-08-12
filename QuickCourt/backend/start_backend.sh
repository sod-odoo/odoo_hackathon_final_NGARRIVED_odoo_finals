#!/bin/bash

echo "🚀 Starting QuickCourt Backend..."
echo

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed"
    echo "Please install Python 3.7+ and try again"
    exit 1
fi

# Check if requirements are installed
echo "📦 Checking dependencies..."
if ! python3 -c "import flask" &> /dev/null; then
    echo "📥 Installing requirements..."
    pip3 install -r requirements.txt
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install requirements"
        exit 1
    fi
fi

echo "✅ Dependencies checked"
echo

# Start the Flask application
echo "🌐 Starting server on http://localhost:5000"
echo "🔄 Press Ctrl+C to stop the server"
echo

python3 app.py
