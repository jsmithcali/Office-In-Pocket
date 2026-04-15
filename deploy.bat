@echo off
echo Step 1: Login to GitHub
echo.
echo Run this command in a NEW terminal:
echo gh auth login
echo.
echo Then follow the browser instructions.
echo.
echo Step 2: Create repository and push
echo.
echo Run these commands:
echo cd C:\Users\docss\office-in-pocket
echo.
echo gh repo create office-in-pocket --public --source=. --push
echo.
echo Step 3: Connect to ClawCloud
echo 1. Go to https://run.claw.cloud
echo 2. Sign in with GitHub
echo 3. Connect repo and deploy
echo.
echo Step 4: Add env vars in ClawCloud dashboard
echo.
pause