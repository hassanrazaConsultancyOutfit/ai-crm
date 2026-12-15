# Engineering decisions

## Phase 0

- Keep the NestJS API and Next.js application in one repository. NestJS will enforce business rules, permissions, and record ownership. Next.js will provide the sales team's interface.
- Use Neon for managed PostgreSQL and Prisma for schema definitions, migrations, and database access. Document development and test database setup in Phase 1.
- Keep Gemini behind a backend `AiProvider` interface so tests can use a fake and the application can switch providers without changing the CRM service. Keep the provider key in the backend environment.
- Create a follow-up task when a lead becomes Qualified. Use a transaction for the lead update and task creation, and enforce a unique automation key in PostgreSQL.
- Run the applications locally with Neon providing the database. Use the NestJS process and PostgreSQL for automation. A separate worker, Docker, and Redis are outside the planned scope.
- Use one pull request per phase. Start the repository with an empty `main` commit so GitHub has a base for the Phase 0 pull request. Phase tags identify reviewed commits on `main`.

## Phase 1

- The NestJS process uses Prisma's PostgreSQL adapter over TCP with Neon's pooled connection string. Migrations and seed queries use a direct connection to the same database. The PostgreSQL adapter also lets developers exercise the migration locally. [Prisma PostgreSQL connection guidance](https://www.prisma.io/docs/orm/core-concepts/supported-databases/postgresql)
- Use UUIDs for record IDs, `decimal(14,2)` for deal amounts, date-only values for expected close dates, and time zone-aware timestamps for deadlines and history. Use `Deal.wonAt` for won revenue reporting.
- Keep user accounts and history as references. Deactivate accounts and archive mutable CRM records. Restrict hard deletes on foreign keys to preserve linked records. A task must reference exactly one lead, contact, or deal. An activity must reference exactly one lead or deal. PostgreSQL checks these rules in the initial migration.
- Keep `/health` as an API liveness check. Prisma connects when first queried, so the check can still respond during a database outage. Validate required configuration at startup. Require the Gemini credential when the provider is introduced in Phase 8.
- Keep the automation key migration in Phase 9 with the qualifying-lead workflow and its integration tests.
