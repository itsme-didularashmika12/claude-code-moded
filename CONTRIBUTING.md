# Contributing — Claude Code Moded by Didula Rashmika

Thanks for helping improve the free multi-agent platform.

## Dev setup

```bash
bun install
bun run build:dev:full
./cli-dev --version
```

## Rules

1. **Never commit secrets** — only `config/*.env.example`
2. Prefer small, focused PRs
3. Keep free-provider catalogs honest (rate limits change)
4. Brand string: **Claude Code Moded by Didula Rashmika**

## Sync workflow

```bash
./scripts/sync-github.sh "feat: describe change"
```

## Useful docs

- `PLATFORM.md` — architecture
- `FEATURES.md` — feature flags
- `ARENA_SETUP.md` — Arena gateway
