@echo off
echo Setting up QuickCourt SQLite Database...
echo ========================================

REM Navigate to backend directory
cd packages\backend

REM Check if Python is available
python --version >nul 2>&1
if errorlevel 1 (
    echo Python is not installed or not in PATH. Please install Python 3 first.
    pause
    exit /b 1
)

REM Install dependencies
echo Installing Python dependencies...
pip install -r requirements.txt

REM Initialize database
echo Initializing database...
python init_db.py

echo.
echo Database setup complete!
echo You can now run your Flask application with: python run.py
echo.
echo Database file location: packages\backend\quickcourt.db
pause
