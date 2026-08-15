#!/bin/bash
set -e

echo "🚀 EMarket → Vercel Deploy Setup"
echo "================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "${RED}❌ Node.js not found. Install from https://nodejs.org${NC}"
    exit 1
fi
echo "${GREEN}✓ Node.js $(node -v)${NC}"

# Check .env
if [ ! -f .env ]; then
    echo "${YELLOW}⚠️  .env not found. Creating from template...${NC}"
    cp .env.example .env
    echo "${RED}📝 Please edit .env with your Supabase credentials, then re-run this script.${NC}"
    exit 1
fi

# Load env
export $(grep -v '^#' .env | xargs)

if [ -z "$EXPO_PUBLIC_SUPABASE_URL" ] || [ "$EXPO_PUBLIC_SUPABASE_URL" = "https://your-project.supabase.co" ]; then
    echo "${RED}❌ EXPO_PUBLIC_SUPABASE_URL not set in .env${NC}"
    exit 1
fi

if [ -z "$EXPO_PUBLIC_SUPABASE_ANON_KEY" ] || [ "$EXPO_PUBLIC_SUPABASE_ANON_KEY" = "your-anon-key" ]; then
    echo "${RED}❌ EXPO_PUBLIC_SUPABASE_ANON_KEY not set in .env${NC}"
    exit 1
fi

echo "${GREEN}✓ Environment variables loaded${NC}"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Build web
echo ""
echo "🔨 Building for web..."
npx expo export --platform web

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo ""
    echo "📥 Installing Vercel CLI..."
    npm install -g vercel
fi

# Check if logged in
echo ""
echo "🔐 Checking Vercel login..."
if ! vercel whoami &> /dev/null; then
    echo "${YELLOW}Please login to Vercel:${NC}"
    vercel login
fi

echo "${GREEN}✓ Logged in as $(vercel whoami)${NC}"

# Deploy
echo ""
echo "🚀 Deploying to Vercel..."
echo ""

# First deploy to get a project linked
if [ ! -d .vercel ]; then
    echo "${YELLOW}First time deploy - linking project...${NC}"
    vercel --yes --env EXPO_PUBLIC_SUPABASE_URL=$EXPO_PUBLIC_SUPABASE_URL --env EXPO_PUBLIC_SUPABASE_ANON_KEY=$EXPO_PUBLIC_SUPABASE_ANON_KEY
fi

# Production deploy
vercel --prod --env EXPO_PUBLIC_SUPABASE_URL=$EXPO_PUBLIC_SUPABASE_URL --env EXPO_PUBLIC_SUPABASE_ANON_KEY=$EXPO_PUBLIC_SUPABASE_ANON_KEY

echo ""
echo "${GREEN}✅ Deployment complete!${NC}"
echo ""
echo "${GREEN}Your app should be live at the URL above.${NC}"
echo ""
echo "Next steps:"
echo "  • Visit your deployed URL"
echo "  • Test login, browse, post a listing"
echo "  • Share the link with your team"
