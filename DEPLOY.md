# Deployment Guide

## Prerequisites Needed

### 1. Install Git for Windows
Download and install from: https://git-scm.com/download/win

### 2. Create GitHub Repository
1. Go to https://github.com/new
2. Name: `office-in-pocket`
3. Create (don't initialize with README)

---

## Step-by-Step Deployment

### Option A: Push to GitHub (Run in PowerShell/Command Prompt)

```powershell
# Navigate to project directory
cd C:\Users\docss\office-in-pocket

# Initialize git (only if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Office in Your Pocket - All-in-one virtual office platform"

# Connect to GitHub (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/office-in-pocket.git

# Push
git push -u origin main
```

### Option B: Manual Push (If git not working)

1. Initialize git in the folder
2. Create a .gitignore file with:
```
node_modules
.next
.env*
!.env.local
```

3. Zip the folder excluding node_modules and .next
4. Upload to GitHub manually

---

## Step 2: Connect to ClawCloud Run

1. Go to: https://run.claw.cloud
2. Sign in with GitHub
3. Click "New Project" or "Connect Repo"
4. Select your `office-in-pocket` repository
5. Configure:
   - Framework: Next.js
   - Build command: `npm run build`
   - Output dir: `.next`
   - Install command: `npm install`

---

## Step 3: Add Environment Variables

In ClawCloud dashboard, add these variables:

```
# Supabase (get from supabase.com)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-key

# Clerk (get from clerk.com)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxx
CLERK_SECRET_KEY=sk_test_xxxx

# Stripe (get from stripe.com)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxx
STRIPE_SECRET_KEY=sk_test_xxxx

# App URL
NEXT_PUBLIC_APP_URL=https://your-app.clawcloud.app

# Unit Banking (apply at unit.co)
UNIT_API_KEY=your_unit_api_key
UNIT_ENVIRONMENT=sandbox
```

---

## Step 4: Apply for Unit Banking

1. Go to: https://unit.co
2. Click "Apply" or "Contact Sales"
3. Fill out the application
4. Wait for approval (1-2 weeks for sandbox, longer for production)

---

## Step 5: Set Up Database

1. Go to: https://supabase.com
2. Create new project
3. Go to SQL Editor
4. Copy and run contents of: `lib/db-schema.sql`

---

## Deployment Complete!

Your app will be live at: `https://your-app.clawcloud.app`

---

## Troubleshooting

### Build fails
- Check environment variables are set
- Make sure `npm run build` works locally first

### Banking not working
- Unit API key not set
- Unit account not approved

### Database errors
- Run db-schema.sql in Supabase
- Check SUPABASE_URL is correct