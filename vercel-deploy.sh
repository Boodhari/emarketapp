#!/bin/bash
# Quick deploy - assumes Vercel CLI is installed and logged in
set -e
export $(grep -v '^#' .env | xargs)
npx expo export --platform web
vercel --prod dist --env EXPO_PUBLIC_SUPABASE_URL=$EXPO_PUBLIC_SUPABASE_URL --env EXPO_PUBLIC_SUPABASE_ANON_KEY=$EXPO_PUBLIC_SUPABASE_ANON_KEY
