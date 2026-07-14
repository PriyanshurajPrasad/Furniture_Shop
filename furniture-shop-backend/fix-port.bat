@echo off
echo Fixing port 5000 conflict...

echo Step 1: Finding process using port 5000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000') do (
    set PID=%%a
)

if defined PID (
    echo Step 2: Found PID %PID% using port 5000
    echo Step 3: Killing process %PID%...
    taskkill /PID %PID% /F
    echo Step 4: Process killed successfully
    echo Step 5: Starting backend server...
    npm run dev
) else (
    echo Port 5000 is free. Starting backend server...
    npm run dev
)

pause
