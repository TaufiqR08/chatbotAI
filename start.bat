@echo off
REM Quick start script untuk Windows

echo 🚀 Starting Simple AI Chatbot...
echo.

REM Check if .env exists
if not exist .env (
    echo ⚠️  .env file not found. Copying from .env.example...
    copy .env.example .env
)

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    npm install
)

echo ✅ Setup complete!
echo.
echo 📝 Current configuration:
for /f "tokens=*" %%A in ('findstr /R "PROVIDER" .env') do echo %%A
echo.
echo 🌐 Starting server...
npm start
