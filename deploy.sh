#!/bin/bash
set -e

echo "🚀 EMarket Deployment Script"
echo "=============================="

# Check for .env
if [ ! -f .env ]; then
    echo "⚠️  .env file not found! Copy from .env.example and fill in your Supabase credentials."
    exit 1
fi

# Source .env
export $(grep -v '^#' .env | xargs)

# Option 1: Deploy Web to Vercel
deploy_web() {
    echo "📦 Building for web..."
    npx expo export --platform web

    echo "🌐 Deploying to Vercel..."
    if ! command -v vercel &> /dev/null; then
        echo "Installing Vercel CLI..."
        npm install -g vercel
    fi

    vercel --prod dist
    echo "✅ Web app deployed!"
}

# Option 2: Build Android APK
deploy_android() {
    echo "📱 Building Android APK..."
    if ! command -v eas &> /dev/null; then
        echo "Installing EAS CLI..."
        npm install -g eas-cli
    fi

    eas build --platform android --profile preview
    echo "✅ APK build started! Check https://expo.dev for download link."
}

# Option 3: Deploy to Netlify
deploy_netlify() {
    echo "📦 Building for web..."
    npx expo export --platform web

    echo "🌐 Deploying to Netlify..."
    if ! command -v netlify &> /dev/null; then
        echo "Installing Netlify CLI..."
        npm install -g netlify-cli
    fi

    netlify deploy --prod --dir=dist
    echo "✅ Deployed to Netlify!"
}

# Menu
echo ""
echo "Choose deployment target:"
echo "1) Web → Vercel (Free, instant)"
echo "2) Android APK → Expo EAS (Free, 30 builds/month)"
echo "3) Web → Netlify (Free, alternative)"
echo ""
read -p "Enter choice (1-3): " choice

case $choice in
    1) deploy_web ;;
    2) deploy_android ;;
    3) deploy_netlify ;;
    *) echo "Invalid choice"; exit 1 ;;
esac
