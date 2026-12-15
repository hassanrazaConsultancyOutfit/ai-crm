# AI-powered CRM and sales management assessment

Build a full-stack CRM for one small sales team. The application must run locally from the README and support the complete workflow from lead capture through deal tracking and follow-up. Use synthetic demo data.

## Users and access

- An admin manages users and CRM records, assigns leads, and sees team dashboard metrics. Seed an admin account and let admins create, activate, and deactivate sales representatives.
- A sales representative manages assigned leads, their related contacts and deals, and the representative's own tasks. The dashboard shows personal metrics.
- Provide login and logout. Use bcrypt for password hashing and JWT for authentication. Enforce roles and record ownership on the backend. Account creation is admin-only.

## CRM workflows

| Area | Required behavior |
| --- | --- |
| Leads | Create, view, update, and archive leads. Store name, email, phone, company, source, status, priority, assigned representative, and notes. Search by name or email, filter by status, source, or owner, and paginate on the server. Show related activities and deals in the detail view. |
| Companies and contacts | Manage company records with name and optional website and industry. Manage contact names, emails, and phone numbers. Link contacts to companies and allow leads and deals to reference them. Show related records in the detail views. |
| Deals | Create, view, update, and archive deals linked to a lead, with company and contact associations. Store title, estimated value, expected close date, stage, and assigned representative. Display deals in a table and record changes to the stage. |
| Tasks and activities | Manage tasks linked to a lead, contact, or deal. Store title, optional description, due date, assignee, and status. Show upcoming and overdue tasks. Allow users to leave activity notes on leads and deals. |
| Dashboard | Calculate lead totals by status, open deal count and value, won value for the selected date range, pending and overdue tasks, and per-representative summaries from persisted data. Provide at least one date filter. |

- Lead statuses are New, Contacted, Qualified, Converted, and Lost. Priorities are Low, Medium, and High. Sources are Website, Referral, Social Media, and Other.
- Deal stages are New Opportunity, In Discussion, Proposal, Negotiation, Won, and Lost.
- Task statuses are Pending, Completed, and Cancelled.

## AI and automation

- Generate a concise lead summary from saved details and relevant notes. Include follow-up considerations grounded in available facts and allow regeneration.
- Generate an editable email subject and body using CRM context. Drafts are never sent automatically. AI results require user confirmation before any record update.
- Call Gemini from the backend through an `AiProvider` interface. Store the API key in the environment. Exclude email addresses and phone numbers from provider requests. Handle timeouts, provider errors, and empty or invalid responses.
- When a lead becomes Qualified, create one follow-up task for its owner in the same database transaction. Use a unique automation key derived from the lead ID to prevent duplicate tasks.

## Engineering and verification

- Use strict TypeScript, NestJS, Prisma with Neon PostgreSQL, and Next.js App Router with Tailwind. Use ESLint and Prettier, plus Jest and Supertest for automated checks.
- Separate API controllers, services, and data access. Validate with `class-validator`, `class-transformer`, and a global validation pipe. Return a consistent error shape and handle invalid identifiers and missing records safely. Keep stack traces and secrets out of responses.
- Use server-side filtering, sorting, and pagination for major lists. Use database transactions for related updates.
- Model users, leads, companies, contacts, deals, deal stage history, tasks, and activities. Notifications are optional. Define foreign keys, timestamps, and useful indexes. Supply migrations, seeds, and an ERD.
- Unit-test lead assignment and deal stage rules. Integration-test authentication, lead and deal APIs, role and ownership checks, validation, error cases, and automation idempotency. Mock AI and verify provider failure handling. Include a manual demo or a small set of browser tests.
- Submit clear source history, a setup README with prerequisites and commands, `.env.example` files with variable names, Swagger at `/api/docs`, test instructions, and a demo covering login, CRM records, deal progression, follow-up, dashboard, AI, and automation.
