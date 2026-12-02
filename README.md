# Kinetic

Kinetic is a Next.js-based platform for deploying Next.js apps from GitHub. Select a GitHub repository, add a subdomain and environment variables, and deploy!

The project is very simple for now. I'm currently busy with some personal commitments and learning other skills, but I may pick it up again later.

## Current Features

- Direct deployment from GitHub
- GitHub repository search
- Build and runtime log storage
- Redeployments
- Reverse proxy
- Environment variables
- Add domains

## Roadmap

- [ ] Set up cron jobs for metrics
- [ ] Improve the dashboard
- [ ] Build the project dashboard
  - [ ] Build logs
  - [ ] Runtime logs
  - [ ] Website snapshot
  - [ ] Usage stats
  - [x] Domains
  - [x] Environment variables
  - [x] Project deletion
  - [x] Previous deployments with status
  - [x] Redeployment
- [ ] User management
- [ ] Push-triggered redeployments
- [ ] Jobs, workers, and queues dashboard
- [ ] CLI tool
- [ ] API tool
- [ ] Overall usage stats
- [x] GitHub repository search

## Tech Stack

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Caddy](https://caddyserver.com/)
- [BullMQ](https://bullmq.io/)
- [Redis](https://redis.io/)
- [PostgreSQL](https://www.postgresql.org/) ([Neon](https://neon.com/))
- [Drizzle ORM](https://orm.drizzle.team/)
- [Better Auth](https://www.better-auth.com/) (GitHub authentication)

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/SPJ27/kinetic
   ```

   OR download the latest release


2. Make the installation script executable:

   ```bash
   chmod +x ./kinetic/install.sh
   ```

5. Setup Env

```
NEON_AUTH_BASE_URL=
NEON_AUTH_COOKIE_SECRET=

DATABASE_URL=
NEON_REALTIME_SECRET=
NEXT_PUBLIC_NEON_REALTIME_URL=

BETTER_AUTH_SECRET=
BETTER_AUTH_URL=

REDIS_HOST=
REDIS_PORT=

GITHUB_CLIENT_SECRET=
GITHUB_CLIENT_ID=

ENV_ENCRYPTION_KEY = base64...
```

4. Run the script:

   ```bash
   ./kinetic/install.sh
   ```

5. Follow the on-screen instructions to set up Kinetic.