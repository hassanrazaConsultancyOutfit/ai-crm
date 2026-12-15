# Engineering decisions

## Phase 0

- Keep the NestJS API and Next.js application in one repository. NestJS will enforce business rules, permissions, and record ownership. Next.js will provide the sales team's interface.
- Use Neon for managed PostgreSQL and Prisma for schema definitions, migrations, and database access. Document development and test database setup in Phase 1.
- Keep Gemini behind a backend `AiProvider` interface so tests can use a fake and the application can switch providers without changing the CRM service. Keep the provider key in the backend environment.
- Create a follow-up task when a lead becomes Qualified. Use a transaction for the lead update and task creation, and enforce a unique automation key in PostgreSQL.
- Run the applications locally with Neon providing the database. Use the NestJS process and PostgreSQL for automation. A separate worker, Docker, and Redis are outside the planned scope.
- Use one pull request per phase. Start the repository with an empty `main` commit so GitHub has a base for the Phase 0 pull request. Phase tags identify reviewed commits on `main`.
