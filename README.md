# Tower of All Trades (TOAT)

Roblox semi-idle hack-and-slash RPG with one active customizable character per save and a proposed multi-save account structure. Design and R&D repository; external research includes analytic simulations and a scripted presentation prototype. Roblox implementation has not been verified in this repository.

Public Roblox listing: **Tower of All Trades [Incremental Idle RPG]**. Former development name: Gravitas. Repository URL remains unchanged.

## December 12 review handoff — start here
R&D is autonomous: agents are delegated design decisions; Codex owns integration and canonical documentation, Work supplies independent evidence. Follow [autonomous R&D and documentation hygiene](docs/design/WORKFLOW.md). No owner approval gate for ordinary or consequential design choices.
- [Latest consolidated design baseline](docs/design/REVIEW-BASELINE.md) — current direction across all major systems, provisional values, unresolved conflicts and future features.
- [Recolor-ready production standards](docs/design/ASSET-CUSTOMIZATION.md) — models, VFX, UI and other applicable assets must be designed for future palette customization from the beginning.
- [Power Level and combat readiness](docs/design/POWER-LEVEL.md) — total equipped-build power calculator, candidate scoring models, encounter recommendations and calibration requirements.
- [Codex independent review brief](docs/design/CODEX-REVIEW.md) — research, reconciliation, simulation, technical review and staged development deliverables.

Post-R&D integration is in progress. Owner directs a fresh production implementation; do not use or depend on the game created by Codex. Standalone design models and research remain useful. Reconciled system documents take precedence over conflicting historical material in the review baseline. See its integration status for remaining dependencies. [External research library](docs/research/external-review/README.md) contains evidence, models, presentation study and concept reserve.

## Start here
- [Design suggestions](docs/suggestions/README.md) — shop, launch and live plans, playtest fixes, Hollow Floors and research pages. Suggestions only; the canonical docs below take precedence.
- [Current direction](docs/design/DIRECTION.md) — concise project overview and decisions.
- [Master design tree](docs/design/MASTER-TREE.md) — all 24 branches.
- [Launch scope and player journey](docs/design/LAUNCH-SCOPE.md) — proposed release scope and approved playability-first principle.
- [First playable handoff](docs/design/FIRST-PLAYABLE.md) — graybox implementation tasks and acceptance gates.
- [Development roadmap and agent handoff](docs/design/DEVELOPMENT-ROADMAP.md) — design completion packages, incremental build sequence and readiness gates.
- [Notebook workflow](docs/design/WORKFLOW.md) — maintenance and current priorities.
- [References](docs/design/REFERENCES.md) — design inspiration and study targets.
- [Visual and media reference board](docs/references/VISUAL-BOARD.md) — actual source-linked screenshots, gameplay/production media and anime-stylized Roblox greybox-to-polish workflow.

## System specifications
- [Combat resolution contract and test vectors](docs/design/COMBAT-CONTRACT.md) — proposed prototype formulas and authoritative execution order.
- [Combat foundations](docs/design/COMBAT-FOUNDATIONS.md)
- [Elements and statuses](docs/design/ELEMENTS.md)
- [Weapons](docs/design/WEAPONS.md)
- [Classes](docs/design/CLASSES.md)
- [Action execution and automation](docs/design/ACTION-AUTOMATION.md) — proposed executor, macros, boss interventions and acceptance scenarios.
- [Combat switching](docs/design/COMBAT-SWITCHING.md)
- [Numerical progression and balance](docs/design/NUMERICAL-BALANCE.md)
- [Player feedback and reward presentation](docs/design/PLAYER-FEEDBACK.md)
- [Feature unlocks](docs/design/FEATURE-UNLOCKS.md)
- [Summoning and collection guarantees](docs/design/SUMMONING.md)
- [Talent trees](docs/design/TALENTS.md)
- [Character and class progression](docs/design/PROGRESSION.md)
- [Skills and companions](docs/design/SKILLS-AND-COLLECTION.md)
- [Equipment and cosmetics](docs/design/ITEMIZATION.md)
- [Relics](docs/design/RELICS.md)
- [Companions](docs/design/COMPANIONS.md)
- [Mounts](docs/design/MOUNTS.md)
- [Activities and guilds](docs/design/ACTIVITY-UNLOCKS.md)
- [World, multiplayer and idle progression](docs/design/WORLD-AND-IDLE.md)
- [Economy and currencies](docs/design/ECONOMY.md)

## Current implementation handoff
Start from the [clean development roadmap](docs/design/DEVELOPMENT-ROADMAP.md), not existing Codex gameplay. Prioritize the [first playable](docs/design/FIRST-PLAYABLE.md): one arena and two kits, a modular Floor and recovery, then two-client/device validation. Integrate and migrate remaining numerical fixtures before using them as acceptance tests. [Standalone arithmetic fixture](docs/design/fixtures/independent-balance-v1.js) checks provisional power scoring and Relic capacity. Research evidence is analytic/scripted, not Studio or human playtest evidence. No production or live monetization readiness claim.

- [Skill, equipment and enemy budget reference](docs/design/COMBAT-BUDGETS.md) — historical numerical comparison fixtures, not calibrated current balance.
- [Adventure map and dungeon contract](docs/design/FIRST-MAP.md) — modular stages, Guardian intervention and five-minute re-entry experiment.
- [Passive production](docs/design/PASSIVE-ECONOMY.md) — per-save Base, offline semantics and Quick Earnings.
