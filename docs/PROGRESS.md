# Project progress

## Phase checklist

- [x] 0. Repository setup. Reviewed, merged, and tagged `v0.0-phase0`.
- [ ] 1. Backend and Neon database. Implementation prepared for pull request review.
- [ ] 2. Authentication and users
- [ ] 3. Leads
- [ ] 4. Companies and contacts
- [ ] 5. Deals and pipeline
- [ ] 6. Tasks and activities
- [ ] 7. Dashboard
- [ ] 8. AI assistant
- [ ] 9. Automation and test coverage
- [ ] 10. Frontend setup and authentication
- [ ] 11. Frontend CRM
- [ ] 12. Frontend deals, tasks, and dashboard
- [ ] 13. Frontend AI assistant
- [ ] 14. Final verification and release

## Next step

Review the Phase 1 pull request. After it merges, tag the reviewed commit `v0.1-phase1` and begin Phase 2 from `main`.

## Verification

The initial migration applied on disposable local PostgreSQL. A second deployment had no pending migrations. Two seed runs produced one admin, two representatives, and two each of companies, contacts, leads, deals, and tasks. PostgreSQL rejected invalid task and activity references, a deal with a nonexistent lead, and a negative deal value.

Live Neon verification requires a development branch and its connection strings in `backend/.env`. The README documents how to configure them.
