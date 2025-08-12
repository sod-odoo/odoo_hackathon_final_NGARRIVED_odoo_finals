@echo off
echo Starting QuickCourt Backend Server...
echo.

echo Installing dependencies...
pip install -r requirements.txt

echo.
echo Starting Flask server...
echo Server will run on: http://localhost:5000
echo.
echo Press Ctrl+C to stop the server
echo.

python app.py

pause
