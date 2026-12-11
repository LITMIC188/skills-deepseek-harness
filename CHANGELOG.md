# Changelog

## 0.1.1 — 2026-12-11

- Add nine NAS file-organization skills (pure-stdlib, read-only scanners) → 86 bundled skills.
- Correct ZSpace classification: `zspace-nas-agent-toolkit` is usable and already shipped by
  DSH, so it is not re-bundled; only the macOS-only `zspace-nas` remains excluded.

## 0.1.0 — 2026-12-11

- Initial migration from <https://github.com/LITMIC188/skills>.
- 86 skills loaded as one DSH bundle provider (`skills-deepseek-harness`, rank 600).
- 57 direct, 29 adapted, 19 excluded with documented reasons.
- Add catalog build/validation and a provider contract test.
