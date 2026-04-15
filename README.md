# Office in Your Pocket

An all-in-one virtual office platform for solopreneurs and SMBs.

## Features

- **Virtual Address** - Professional business address
- **AI Phone Agent** - 24/7 AI-powered receptionist
- **Business Domain** - Domain registration
- **AI Logo** - Generate business logo
- **Business Email** - Professional email with custom domain
- **Website Builder** - Build a business website
- **Online Fax** - Send/receive faxes digitally
- **Meeting Recorder** - AI-powered transcription
- **Calendar & Meetings** - Scheduling and video calls
- **Doc Storage + eSign** - Document storage with e-signatures
- **Support** - AI bot + ticket support

## Tech Stack

- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS
- **Auth**: Clerk
- **Database**: Supabase (PostgreSQL)
- **Payments**: Stripe

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/office-in-pocket.git
cd office-in-pocket

# Install dependencies
npm install
```

### Environment Variables

Create a `.env.local` file with:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Clerk Auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Database Setup

Run the SQL in `lib/db-schema.sql` on your Supabase dashboard.

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### ClawCloud Run

1. Push to GitHub
2. Connect your GitHub to ClawCloud Run
3. Deploy from your repository

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## License

MIT