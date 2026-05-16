#!/bin/bash
# Quick Start Guide for CodeStruct Academy

echo "================================================"
echo "🚀 CodeStruct Academy - Quick Start Server"
echo "================================================"
echo ""
echo "Developed by: SHAIK LALU BASHA"
echo ""

# Check if Python is installed
if command -v python3 &> /dev/null; then
    echo "✅ Python 3 found. Starting server..."
    echo ""
    echo "📍 Open your browser and visit: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python3 -m http.server 8000

# Check if Node.js is installed
elif command -v node &> /dev/null; then
    echo "✅ Node.js found. Installing http-server..."
    npx http-server -p 8000

else
    echo "❌ Neither Python nor Node.js found!"
    echo ""
    echo "Please install one of the following:"
    echo "1. Python 3: https://www.python.org/downloads/"
    echo "2. Node.js: https://nodejs.org/"
    echo ""
    echo "Then run this script again."
fi
