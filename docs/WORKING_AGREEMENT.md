# Working agreement

- Work through the phase checklist in order. Use a branch named `phase/<number>-<name>` and open a pull request against `main` for each phase.
- Keep `main` working and merge after the project owner reviews the phase. Tag the reviewed merge commit `v0.<number>-phase<number>` for phases 0–13 and `v1.0.0` for Phase 14.
- Use small Conventional Commits with lowercase, present-tense summaries.
- Update [project progress](PROGRESS.md) with completed work, remaining checks, and the next step before handing off a phase.
- Include changed file paths, verification commands, expected results, and relevant commit details in each review handoff. Explain important design choices in plain language for the assessment interview.
- Use synthetic data in examples and seeds. Keep credentials in local environment variables and commit only variable names in example files.
