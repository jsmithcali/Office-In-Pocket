# OFFICE IN YOUR POCKET - Complete Cheat Sheet

## App Information

| Item | Value |
|------|-------|
| **App Name** | Office in Your Pocket |
| **Package Name** | office-in-pocket |
| **Version** | 0.1.0 |
| **Framework** | Next.js 16 (App Router) |
| **Styling** | Tailwind CSS 4 |
| **Deployment** | ClawCloud Run (run.claw.cloud) |

---

## No Fixed IP Address

This is a cloud-hosted application. It does NOT use a fixed IP address because:

1. **ClawCloud** dynamically allocates servers
2. **Domain** is assigned by ClawCloud (e.g., `your-app.clawcloud.app`)
3. **CDN** handles traffic globally

### If You Need a Custom Domain:
- Buy domain from Namecheap/GoDaddy
- Point CNAME to your ClawCloud URL

---

## Quick Start Commands

```bash
# Navigate to project
cd C:\Users\docss\office-in-pocket

# Development (local)
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

---

## All 12 Services Included

| # | Service | Provider | Price | Endpoint |
|---|---------|----------|-------|-----------|
| 1 | Virtual Address | Opus/Anytime | $29/mo | Manual |
| 2 | AI Phone Agent | Retell AI | $49/mo | Manual |
| 3 | Business Domain | Namecheap | $15/yr | /api/services/domain |
| 4 | AI Logo Generator | Looka/DALL-E | $10/mo | Manual |
| 5 | Business Email | Google Workspace | $7/user | Manual |
| 6 | Website Builder | Framer | $15/mo | Manual |
| 7 | Online Fax | RingCentral | $10/mo | Manual |
| 8 | Meeting Recorder | Fireflies.ai | $15/user | Manual |
| 9 | Calendar & Meetings | Cal.com | $15/mo | Manual |
| 10 | Doc Storage + eSign | Supabase + PandaDoc | $15/mo | Manual |
| 11 | **Business Checking** | **Unit** | **Free** | /api/services/banking |
| 12 | **Business Credit** | **Unit** | **Free** | /api/services/banking |

---

## Environment Variables

| Variable | Required | Where To Get |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase → Settings → API |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Yes | Clerk → API Keys |
| `CLERK_SECRET_KEY` | Yes | Clerk → API Keys |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Yes | Stripe → API Keys |
| `STRIPE_SECRET_KEY` | Yes | Stripe → API Keys |
| `NEXT_PUBLIC_APP_URL` | Yes | Your ClawCloud URL |
| `UNIT_API_KEY` | No | Unit dashboard (apply first) |
| `UNIT_ENVIRONMENT` | No | sandbox or live |

---

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/clerk` | POST | Sync user from Clerk |
| `/api/invoices` | GET/POST | Stripe payments |
| `/api/subscriptions` | GET/POST | Service subscriptions |
| `/api/tickets` | GET/POST | Support tickets |
| `/api/services/domain` | POST | Domain registration |
| `/api/services/banking` | GET/POST | Unit banking |
| `/api/webhooks/clerk` | POST | Clerk webhooks |

---

## Dashboard Pages

| Page | URL | Description |
|------|-----|-------------|
| Landing | `/` | Marketing page |
| Dashboard | `/dashboard` | User dashboard |
| Services | `/dashboard/services` | Add services |
| Banking | `/dashboard/banking` | Bank & credit |
| Billing | `/dashboard/billing` | Upgrade plans |
| Support | `/dashboard/support` | Help & tickets |
| Sign In | `/sign-in` | Clerk sign in |
| Sign Up | `/sign-up` | Clerk sign up |

---

## Account Sign-Ups Required

| # | Service | URL | Wait Time |
|---|---------|-----|-----------|
| 1 | **GitHub** | github.com | Immediate |
| 2 | **ClawCloud** | run.claw.cloud | Immediate |
| 3 | **Supabase** | supabase.com | Immediate |
| 4 | **Clerk** | clerk.com | Immediate |
| 5 | **Stripe** | stripe.com | Immediate |
| 6 | **Unit** | unit.co | 1-2 weeks |

---

## Sign-Up Step-by-Step

### 1. GitHub (if not already)
1. Go to https://github.com
2. Sign in or create account
3. No setup needed

### 2. Supabase (Database)
1. Go to https://supabase.com
2. Click "Start your project"
3. Sign up with GitHub
4. Create new project: `office-in-pocket`
5. Go to Settings → API
6. Copy Project URL, anon key, service_role key

### 3. Clerk (Authentication)
1. Go to https://clerk.com
2. Click "Sign up"
3. Create app: `office-in-pocket`
4. Go to API Keys
5. Copy Publishable Key and Secret Key

### 4. Stripe (Payments)
1. Go to https://stripe.com
2. Click "Sign up"
3. Verify email
4. Go to Developers → API keys
5. Copy Publishable Key and Secret Key

### 5. ClawCloud (Hosting)
1. Go to https://run.claw.cloud
2. Click "Sign in with GitHub"
3. Connect repository after pushing code

### 6. Unit (Banking) - IMPORTANT
1. Go to https://unit.co
2. Click "Apply" or "Contact Sales"
3. Fill out application form
4. Wait 1-2 weeks for sandbox approval
5. Get API key from dashboard

---

## After Sign-Up Checklist

- [ ] GitHub account created
- [ ] Supabase project created → Keys copied
- [ ] Clerk app created → Keys copied  
- [ ] Stripe account created → Keys copied
- [ ] Code pushed to GitHub
- [ ] Connected to ClawCloud
- [ ] Env vars added
- [ ] Database schema run (lib/db-schema.sql)
- [ ] Unit application submitted

---

## Database Schema Tables

Run `lib/db-schema.sql` in Supabase SQL Editor:

- `users` - User profiles (synced with Clerk)
- `companies` - Business formations (via Stripe Atlas)
- `subscriptions` - Active services
- `team_members` - Team seats
- `invoices` - Billing records
- `support_tickets` - Help tickets

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Build fails | Check env vars in ClawCloud |
| Auth errors | Verify Clerk keys correct |
| Database errors | Run db-schema.sql in Supabase |
| Banking errors | Apply at unit.co first |
| Login loop | Check Clerk redirect URLs |

---

## Deployment Commands

```bash
# In project directory
cd C:\Users\docss\office-in-pocket

# Initialize git (first time only)
git init

# Add all files
git add .

# Commit
git commit -m "Office in Your Pocket v1.0"

# Create GitHub repo and push (needs gh auth login first)
gh repo create office-in-pocket --public --source=. --push

# Then connect repo to ClawCloud at run.claw.cloud
```

---

## Support Links

| Service | URL |
|----------|-----|
| ClawCloud | https://run.claw.cloud |
| Supabase | https://supabase.com/dashboard |
| Clerk | https://dashboard.clerk.com |
| Stripe | https://dashboard.stripe.com |
| Unit | https://unit.co |
| GitHub | https://github.com |

---

## App Features Summary

- ✅ User authentication (Clerk)
- ✅ Stripe payments (3 tiers: $29, $79, $149)
- ✅ Service subscriptions
- ✅ Support tickets
- ✅ Business banking (Unit)
- ✅ Credit builder (Unit)
- ✅ 10 business services
- ✅ Responsive dashboard
- ✅ AI support assistant placeholder

Last Updated: April 2026