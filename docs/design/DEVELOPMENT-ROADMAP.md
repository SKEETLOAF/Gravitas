# TOAT — clean development roadmap

Status: owner-directed clean start, 2026-12-12. The game made independently by Codex is excluded from production. No dependency, migration, integration or audit of its code is required. Retain useful design documents and standalone research experiments, not its gameplay implementation. No Roblox implementation is claimed by this roadmap.

## Pre-production work independent of any game
| Package | Work and exit condition |
|---|---|
| Combat and classes | Reconcile remaining detailed kit references with current progression, Energy, talent and switching contracts; stable IDs, compatible skills, explicit timing and effects. Migrate arithmetic fixtures and compare representative rotations. |
| Progression and economy | Fit level/Prestige pace, rank/mastery/TP, five-grade gear rolls and material income, relic/companion/mount advancement, free acquisition, Power Level. Use standalone deterministic models; distinguish estimates from human play. |
| Content production | One representative Floor encounter catalog, reusable enemy/environment kit, first guardian and dungeon, meaningful reward choices. Size additional Floors from production cost. |
| Player experience | Screen/interaction specifications, HUD, onboarding, reward and failure feedback, Codex index, device accessibility, recolor-ready asset interfaces. |
| Architecture | Specify fresh source layout, authoritative combat/actions, data registries, versioned save schema, replay-safe settlement, tests and tooling. No live purchases, trading or cross-server feature before their own gates. |

## Fresh implementation sequence
Use [FIRST-PLAYABLE.md](FIRST-PLAYABLE.md) as detailed task map. Each stage is independently testable; no owner approval gate for design. Implementation begins in a fresh workspace with explicit source ownership and reproducible build/test instructions, never by extending the excluded game. Technology and tools follow actual environment inspection.
1. Establish source layout, shared data IDs and schemas, static validation, test harness, server/client boundaries and dev-only instrumentation.
2. One moving combat arena: Warrior, ordinary enemy archetypes, action validation, damage, resources and auto targeting. Compare against the reconciled independent fixtures.
3. Add Cleric and second weapon, 0.5s swap, compatible actions, healing/defense, Armor/Break and Guardian weak point. Auto must remain viable. Measure movement and response, not just arithmetic.
4. One real earn→equip→upgrade→save/rejoin loop; per-save state inside account ownership architecture, idempotent rewards and small authentic talent graph. No copied prototype persistence assumptions.
5. One representative modular Floor and dungeon, progressive onboarding including skippable loan, productive five-minute repeat wait, failure fallback, Base return and Focused presentation. Test the full loop on touch/controller.
6. Two live clients plus borrowed AI, headless Adventure parity, disconnect/rejoin, actual profile and reward recovery; profile server/device cost. Iterate until gates pass.
7. Expand class and encounter catalogs, gear/collection features, Base and optional activities only after useful first playable evidence. Relics, mount equipment, guilds, raids, trading, events and commercial systems have independent prerequisites; not all needed in first slice. Preserve future concepts, no fixed public release date or Floor count.
8. Human enjoyment and usability tests, accessibility, measured performance, data security, economy and release checks before production deployment. No live publishing or purchases without authorization.

## Evidence and handoff
One canonical contract, versioned data definitions, prerequisites, source/asset provenance, test cases and explicit state ownership per feature. Stable IDs and migration rules; no duplicated formulas. Record actual changed files and tests, open blockers and next action, not daily diaries. Design-ready is not implemented; arithmetic pass is not Studio validation; Studio pass is not human retention evidence. Keep [asset standard](ASSET-CUSTOMIZATION.md), [workflow](WORKFLOW.md) and [review baseline integration status](REVIEW-BASELINE.md) current. Existing FP and legacy numerical fixtures may be adapted only from the independent design, not from the excluded game's code.
