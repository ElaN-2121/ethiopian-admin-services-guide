# Git workflow

## Branches
- `main`: releases only. `develop`: default branch, integration of every run.
- One branch per run: `<type>/run-NN-<short-name>` from `develop` (types: `feat`, `chore`, `test`, `release`). Example: `feat/run-02-design-system`.

## Commits
Format: `type(scope): short message in the imperative`, 72 characters or fewer.
Types: `feat`, `fix`, `test`, `docs`, `style`, `perf`, `chore`, `ci`.
Make about five logical commits per run. Each commit must build. Commit under your own name and your own GitHub email. No empty or padding commits.

## Pull requests
- Title: `Run NN: <title> (M#)`. Use the pull request template.
- The next member in the run order reviews and approves.
- Merge with **Create a merge commit** or **Rebase and merge**. Never squash.

## Tags
After Run 06, 12 and 18, merge `develop` into `main` with a merge commit and tag `round-1`, `round-2`, `round-3`. After Run 18 also tag `v1.0.0`.

## Commands
```text
git checkout develop
git pull origin develop
git checkout -b feat/run-NN-short-name
git add -A
git commit -m "type(scope): message"
git pull --rebase origin develop
git push -u origin feat/run-NN-short-name
```
