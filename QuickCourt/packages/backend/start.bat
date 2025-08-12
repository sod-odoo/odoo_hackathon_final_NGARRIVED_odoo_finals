@echo off
echo Starting QuickCourt Flask Backend...
echo.

REM Check if virtual environment exists
if not exist "venv" (
    echo Virtual environment not found. Creating one...
    python -m venv venv
    echo Virtual environment created successfully!
    echo.
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate

REM Install dependencies if requirements.txt exists
if exist "requirements.txt" (
    echo Installing/updating dependencies...
    pip install -r requirements.txt
    echo.
)

REM Check if .env file exists, if not copy from example
if not exist ".env" (
    if exist "env.example" (
        echo Creating .env file from template...
        copy env.example .env
        echo Please edit .env file with your configuration before running.
        echo.
    )
)

REM Start the Flask application
echo Starting Flask development server...
echo The API will be available at http://localhost:5000
echo Press Ctrl+C to stop the server
echo.
python run.py

pause
