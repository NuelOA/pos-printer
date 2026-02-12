#!/bin/bash

# Kwikbi Print Server Installation Script
# For macOS and Linux

echo "================================"
echo "Kwikbi Print Server Setup"
echo "================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js found: $(node --version)"
echo "✓ npm found: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "✓ Dependencies installed successfully"
echo ""

# Platform-specific setup
if [[ "$OSTYPE" == "linux-gnu"* ]]; then
    echo "🐧 Linux detected - checking permissions..."
    
    # Check if user is in lp group
    if ! groups | grep -q "\blp\b"; then
        echo "⚠️  You need to be in the 'lp' group for printer access"
        echo "Run: sudo usermod -a -G lp $USER"
        echo "Then log out and log back in"
    fi
    
    # Check if user is in dialout group
    if ! groups | grep -q "\bdialout\b"; then
        echo "⚠️  You need to be in the 'dialout' group for USB access"
        echo "Run: sudo usermod -a -G dialout $USER"
        echo "Then log out and log back in"
    fi
fi

echo ""
echo "================================"
echo "✓ Setup Complete!"
echo "================================"
echo ""
echo "Next steps:"
echo "1. Connect your thermal printer via USB"
echo "2. Run: npm start"
echo "3. Click 'Test Print' to verify"
echo ""
echo "For more help, see SETUP.md"
echo ""
