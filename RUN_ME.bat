@echo off
echo ===================================================
echo   YOTTO - Project Runner & Fixer
echo ===================================================

echo.
echo [1/4] Stopping background processes and clearing cache...
taskkill /F /IM node.exe /T >nul 2>&1
if exist ".next" (
    rmdir /s /q .next
    echo Cache cleared successfully.
) else (
    echo No cache found. Skipping.
)

echo.
echo [2/4] Installing Dependencies...
call npm install

echo.
echo [3/4] Generating Prisma Client...
call npx prisma generate

echo.
echo [4/4] Starting Development Server...
echo The app will be running at http://localhost:3000
echo ===================================================
call npm run dev
