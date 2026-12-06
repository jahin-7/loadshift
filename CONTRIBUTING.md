# Contributing to LoadShift

Thanks for taking the time to help. Bug reports, fixes, docs and ideas are all welcome.

## Before you start

- For anything bigger than a small fix, open an issue first so we can agree on the approach before you spend time on it.
- Check the [open issues](https://github.com/jahin-7/loadshift/issues) so you don't duplicate work.
- Found a security problem? Don't open a public issue. See [SECURITY.md](SECURITY.md).

## Setting up

```bash
cd backend
npm install
cp .env.example .env          # set JWT_SECRET to any long random string
npx prisma migrate dev
npm run dev                   # http://localhost:4100

cd ../frontend
npm install
cp .env.example .env
npm run dev                   # http://localhost:5173
```

## Making a change

1. Fork the repo and create a branch from `master` (for example `fix/short-description`).
2. Keep each PR to one change. Small PRs get reviewed faster.
3. Write commit messages that say what changed and why, in plain words.
4. Update the README or docs if behaviour changes.

## Checks

Run these before opening a PR:

```bash
cd backend && npm test
cd frontend && npm run build   # type-checks and builds the UI
```

## Project rules

- New request bodies and params get a Zod schema before they reach Prisma.
- Every route that reads or changes a plan, job or meter reading must check ownership and return a plain 404 when it isn't yours, the same as for "doesn't exist".
- Scheduling changes need a test. The engine has invariant checks against the real dataset, so make sure those still pass and add a case for the behaviour you changed.
- Schema changes go through `prisma migrate dev` with the migration committed.

## Pull requests

Fill in the PR template, link the issue it closes (`Closes #12`), and add screenshots for anything visual. I'll review as soon as I can and may ask for changes. That's normal, not a rejection.

By contributing you agree that your work is released under this repository's licence, and that you'll follow the [Code of Conduct](CODE_OF_CONDUCT.md).
