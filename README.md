# InterviewAI — AI Mock Interview SaaS

Production-ready AI mock interview platform built with Next.js, Convex, Clerk, n8n, and streaming avatars.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15+ App Router, React 19, TypeScript, Tailwind CSS v4 |
| UI | shadcn/ui, Framer Motion, Lucide Icons |
| Auth | Clerk (Google, GitHub, Email) |
| Database | Convex |
| Automation | Self-hosted n8n |
| AI | OpenAI / Anthropic / Google (configurable) |
| Avatar | AKOOL Streaming Avatar |
| Security | ArcJet |
| Payments | Stripe |
| Deployment | Vercel + Convex + Hostinger VPS |

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/       # React components
│   ├── ui/           # shadcn/ui primitives
│   ├── providers/    # Context providers
│   └── shared/       # Reusable UI components
├── hooks/            # Custom React hooks
├── lib/              # Core libraries & config
├── services/         # External service integrations
├── actions/          # Server actions
├── types/            # TypeScript types
├── utils/            # Utility functions
└── proxy.ts          # Next.js proxy (route protection in Phase 2)

convex/
├── schema.ts         # Database schema
└── *.ts              # Convex functions
```

## Getting Started

### Prerequisites

- Node.js 20.9+
- npm
- Convex account (free tier works)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
```

Fill in the required values. Convex URLs are auto-populated when you run `convex dev`.

### 3. Start development servers

**Terminal 1 — Next.js:**

```bash
npm run dev
```

**Terminal 2 — Convex:**

```bash
npm run convex:dev
```

Open [http://localhost:3000](http://localhost:3000).

## Clerk Setup (Phase 2)

1. Create a free app at [clerk.com](https://clerk.com)
2. Enable **Google**, **GitHub**, and **Email** sign-in methods in the Clerk Dashboard
3. Activate the **Convex** integration in Clerk Dashboard → Integrations
4. Copy your **Frontend API URL** → set as `CLERK_JWT_ISSUER_DOMAIN` in `.env.local` and Convex Dashboard
5. Copy **Publishable Key** and **Secret Key** to `.env.local`
6. Set redirect URLs in Clerk Dashboard:
   - Sign-in URL: `/sign-in`
   - Sign-up URL: `/sign-up`
   - After sign-in: `/dashboard`
   - After sign-up: `/dashboard`

### Webhook (optional, recommended for production)

1. In Clerk Dashboard → Webhooks, add endpoint: `https://your-domain.com/api/webhooks/clerk`
2. Subscribe to: `user.created`, `user.updated`, `user.deleted`
3. Copy **Signing Secret** → `CLERK_WEBHOOK_SIGNING_SECRET`
4. Generate a random string for `CLERK_WEBHOOK_SYNC_SECRET` (used to secure Convex sync)

User sync also runs automatically on dashboard sign-in via `syncCurrentUser` mutation.

## Build Phases

| Phase | Status | Description |
|-------|--------|-------------|
| 1 | ✅ Complete | Project setup, schema, providers, UI foundation |
| 2 | ✅ Complete | Clerk authentication, Convex auth, user sync, protected routes |
| 3 | Pending | Dashboard |
| 4 | Pending | Resume upload |
| 5 | Pending | n8n workflows |
| 6 | Pending | AKOOL streaming avatar |
| 7 | Pending | Speech recognition |
| 8 | Pending | AI feedback |
| 9 | Pending | Stripe payments |
| 10 | Pending | Deployment guides |

## n8n (Docker)

```bash
docker compose up -d
```

Access n8n at [http://localhost:5678](http://localhost:5678).

Default credentials (change in production):

- User: `admin`
- Password: `changeme`

## AI Provider Configuration

Set `AI_PROVIDER` in `.env.local`:

```env
AI_PROVIDER=openai    # openai | anthropic | google
OPENAI_API_KEY=sk-...
```

## Deployment

### Vercel (Frontend)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables from `.env.example`
4. Deploy

### Convex (Backend)

```bash
npm run convex:deploy
```

### n8n (Hostinger VPS)

1. SSH into VPS
2. Install Docker
3. Clone repo and run `docker compose up -d`
4. Configure reverse proxy (nginx) with SSL

## License

Private — All rights reserved.
