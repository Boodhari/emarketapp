# Deployment Guide

## Deploy to Vercel (Free, 60 seconds)

### Step 1: Prerequisites
- Node.js installed → https://nodejs.org
- A Vercel account → https://vercel.com/signup (use GitHub login)
- Your Supabase project URL and Anon Key

### Step 2: Run the setup script

```bash
cd emarket-app
chmod +x setup-vercel.sh
./setup-vercel.sh
```

This script will:
1. ✅ Check your environment
2. ✅ Install dependencies
3. ✅ Build the web app
4. ✅ Install Vercel CLI (if needed)
5. ✅ Login to Vercel (if needed)
6. ✅ Deploy to production

**Just follow the prompts. Done in 60 seconds.**

---

## Manual Deploy (if script fails)

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Login
vercel login

# 3. Set environment variables
vercel env add EXPO_PUBLIC_SUPABASE_URL
vercel env add EXPO_PUBLIC_SUPABASE_ANON_KEY

# 4. Build
npx expo export --platform web

# 5. Deploy
vercel --prod dist
```

---

## Deploy Android APK (Expo EAS)

```bash
# 1. Install EAS CLI
npm install -g eas-cli

# 2. Login to Expo
eas login

# 3. Configure project (one time)
eas build:configure

# 4. Build APK (free, ~10 minutes)
eas build --platform android --profile preview
```

You'll get a download link via email/terminal when done.

---

## Deploy via GitHub (Auto-deploy)

1. Push this repo to GitHub
2. Go to [Vercel Dashboard](https://vercel.com/dashboard) → "Add New Project"
3. Import your GitHub repo
4. Add Environment Variables:
   - `EXPO_PUBLIC_SUPABASE_URL`
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY`
5. Framework Preset: **Other**
6. Build Command: `npx expo export --platform web`
7. Output Directory: `dist`
8. Click **Deploy**

Every future `git push` will auto-redeploy.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| "command not found: vercel" | Run `npm install -g vercel` |
| "Not authorized" | Run `vercel login` |
| "Cannot find module" | Run `npm install` |
| "expo export" fails | Run `rm -rf dist node_modules/.cache` then retry |
| Blank page after deploy | Check browser console for Supabase connection errors |
| Images not loading | Ensure Supabase Storage buckets are public |
