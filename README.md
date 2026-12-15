# CRM Sales Management

A CRM for one small sales team to manage leads, contacts, companies, deals, and follow-ups. The planned AI assistant summarizes leads and prepares editable email drafts.

## Project status

The NestJS backend has a Prisma schema, an initial PostgreSQL migration, synthetic seed data, a health endpoint, and Swagger. Authentication and CRM endpoints start in Phase 2. See the [phase checklist](docs/PROGRESS.md) for review status.

## Run the backend locally

Install Node.js 24 LTS and npm. Use a development project or branch in Neon for the demo data. In the Neon Console, use **Connect** to copy two connection strings for the same database and role, one with pooling enabled and one with pooling disabled. Keep their TLS parameters. [Neon connection setup](https://neon.com/docs/connect/connect-from-any-app)

From the repository root in PowerShell:

```powershell
cd backend
npm ci
Copy-Item .env.example .env
```

Open `backend/.env` and set these values locally:

| Variable | Value |
| --- | --- |
| `DATABASE_URL` | Neon pooled PostgreSQL URL for the running API. |
| `DIRECT_URL` | Neon direct PostgreSQL URL for migrations and seeding. Use the same database as `DATABASE_URL`. |
| `JWT_SECRET` | At least 32 characters. Generate a random value with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. |
| `JWT_EXPIRES_IN` | Optional duration such as `15m`. Defaults to `1h`. |
| `PORT` | Optional TCP port. Defaults to `3001`. |
| `GEMINI_API_KEY` | Leave blank until the AI assistant phase. |
| `SEED_ADMIN_PASSWORD` | Your synthetic admin password for the seed. Use at least 12 characters and at most 72 UTF-8 bytes. |
| `SEED_REP_PASSWORD` | A distinct password for the two synthetic representatives, with the same length limits. |

From `backend/`, apply the committed migration, load demo data, and run the API:

```powershell
npm run db:migrate
npm run db:seed
npm run build
npm start
```

Open [the health endpoint](http://localhost:3001/health) and expect `{"status":"ok"}`. It reports whether the API process is running. Open [Swagger](http://localhost:3001/api/docs) to see the available endpoints. The seed creates `admin@example.test`, `alex.rep@example.test`, and `morgan.rep@example.test`. Running the seed again preserves existing demo records and passwords. Login is implemented in Phase 2.

## Verify the backend

Run these commands from `backend/`. They work without a database connection.

```powershell
npm run db:validate
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
```

## Repository layout

- `backend/` contains the NestJS API, Prisma database code, and backend tests.
- `frontend/` will contain the Next.js application.
- `docs/` contains the assessment, engineering decisions, and phase checklist.

## Start here

- [Assessment](docs/ASSESSMENT.md)
- [Working agreement](docs/WORKING_AGREEMENT.md)
- [Progress and next step](docs/PROGRESS.md)
- [Engineering decisions](docs/DECISIONS.md)
