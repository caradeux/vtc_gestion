# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
npm run dev        # Start dev server (Next.js)
npm run build      # Production build
npm run lint       # Run ESLint

# Database (Prisma)
npx prisma generate          # Regenerate Prisma client after schema changes
npx prisma migrate dev       # Apply migrations in development
npx prisma migrate deploy    # Apply migrations in production
npx prisma studio            # Open database GUI
npx prisma db push           # Push schema changes without migration files (prototyping)
```

No test suite is configured yet.

## Architecture

This is a **Next.js 16** app (App Router) for VTC Seguridad — a private security company's internal operations platform. It manages clients, service contracts, renewals, quotes, and inbound web requests.

**Database:** PostgreSQL via **Prisma ORM**. The schema (`prisma/schema.prisma`) defines the core domain:
- `User` — staff with roles `ADMIN | COMMERCIAL | OPERATOR`
- `Client` — customers with segment (home/retail/industry/winery), zone, and risk level
- `Contract` — service contracts with renewal dates and status (`ACTIVE | EXPIRING | EXPIRED | SUSPENDED`)
- `RenewalHistory` — tracks contract renewal events
- `Quote` + `QuoteItem` — service proposals with line items
- `ServiceRequest` — inbound leads from the public website

**Authentication:** NextAuth v4 with credentials provider (`src/app/api/auth/[...nextauth]/route.ts`). Users are looked up via Prisma; JWT tokens carry `id` and `role`. Login page is at `/login`.

> **Note:** Passwords are currently compared in plain text. Production code should use bcrypt.

**App layout:**
- `/` — Public landing/marketing page
- `/login` — Sign-in page
- `/gestion/*` — Protected management area with a persistent sidebar layout (`src/app/gestion/layout.tsx`)
  - `/gestion` — Dashboard with KPI cards and renewal alerts
  - `/gestion/clientes` — Client registry
  - `/gestion/servicios` — Services
  - `/gestion/renovaciones` — Contract renewals
  - `/gestion/cotizaciones` — Quotes/proposals
  - `/gestion/solicitudes` — Inbound web requests

**API routes** live under `src/app/api/`. Currently only `POST /api/requests` exists, used by the public website to submit service inquiries. It validates input with **Zod** before writing to the database.

**Shared utilities:**
- `src/lib/prisma.ts` — Singleton Prisma client (safe for Next.js hot reload)
- `src/lib/utils.ts` — `cn()` helper (clsx + tailwind-merge)

**Styling:** Tailwind CSS v4. Color palette is slate-based (`slate-900` sidebar, `slate-50` backgrounds, `blue-600` primary actions).

**Key dependencies:** `@tanstack/react-table` (data tables), `date-fns` (date formatting), `lucide-react` (icons), `zod` (validation).

## Environment Variables

`DATABASE_URL` — PostgreSQL connection string (required by Prisma)
`NEXTAUTH_SECRET` — Required by NextAuth for JWT signing
`NEXTAUTH_URL` — App URL (required in production)
