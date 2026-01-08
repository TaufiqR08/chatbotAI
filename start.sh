#!/bin/bash
# Quick start script untuk Linux/Mac

echo "🚀 Starting Simple AI Chatbot..."
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "⚠️  .env file not found. Copying from .env.example..."
    cp .env.example .env
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

echo "✅ Setup complete!"
echo ""
echo "📝 Current configuration:"
grep "PROVIDER" .env
echo ""
echo "🌐 Starting server..."
npm start
