# Numenor changes

Each entry summarizes one Numenor PR. During a rebase, use `git show REBASE_HEAD` to read the rationale and patch for the commit that stopped the rebase.

- **docs: document Numenor fork conventions** — Added branch, simplified UI, and change tracking guidance to [AGENTS.md](AGENTS.md).
- **feat(desktop): build an installable DMG locally** — Added `bun run dmg`, and made the release signing script's dry run produce a DMG that launches instead of one that aborts at startup.
