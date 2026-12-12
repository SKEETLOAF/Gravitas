# Tower of All Trades (TOAT)

Roblox semi-idle hack-and-slash RPG with one active customizable character per save and a proposed multi-save account structure. Collaborative design notebook; gameplay is not implemented.

Public Roblox listing: **Tower of All Trades [Incremental Idle RPG]**. Former development name: Gravitas. Repository URL remains unchanged.

## December 12 review handoff — start here
R&D is autonomous: agents are delegated design decisions; Codex owns integration and canonical documentation, Work supplies independent evidence. Follow [autonomous R&D and documentation hygiene](docs/design/WORKFLOW.md). No owner approval gate for ordinary or consequential design choices.
- [Latest consolidated design baseline](docs/design/REVIEW-BASELINE.md) — current direction across all major systems, provisional values, unresolved conflicts and future features.
- [Recolor-ready production standards](docs/design/ASSET-CUSTOMIZATION.md) — models, VFX, UI and other applicable assets must be designed for future palette customization from the beginning.
- [Power Level and combat readiness](docs/design/POWER-LEVEL.md) — total equipped-build power calculator, candidate scoring models, encounter recommendations and calibration requirements.
- [Codex independent review brief](docs/design/CODEX-REVIEW.md) — research, reconciliation, simulation, technical review and staged development deliverables.

The existing detailed documents and fixtures below are retained for review. Some describe superseded assumptions (single save, lineage prestige, stage structure, summoning, economy and other systems); reconcile them with the December 12 baseline before implementation. The baseline is not a claim of final balance or implementation.

## Start here
- [Current direction](docs/design/DIRECTION.md) — concise project overview and decisions.
- [Master design tree](docs/design/MASTER-TREE.md) — all 24 branches.
- [Launch scope and player journey](docs/design/LAUNCH-SCOPE.md) — proposed release scope and approved playability-first principle.
- [First playable handoff](docs/design/FIRST-PLAYABLE.md) — graybox implementation tasks and acceptance gates.
- [Development roadmap and agent handoff](docs/design/DEVELOPMENT-ROADMAP.md) — design completion packages, incremental build sequence and readiness gates.
- [Notebook workflow](docs/design/WORKFLOW.md) — maintenance and current priorities.
- [References](docs/design/REFERENCES.md) — design inspiration and study targets.

## System specifications
- [Combat resolution contract and test vectors](docs/design/COMBAT-CONTRACT.md) — proposed prototype formulas and authoritative execution order.
- [Combat foundations](docs/design/COMBAT-FOUNDATIONS.md)
- [Elements and statuses](docs/design/ELEMENTS.md)
- [Weapons](docs/design/WEAPONS.md)
- [Classes](docs/design/CLASSES.md)
- [Action execution and automation](docs/design/ACTION-AUTOMATION.md) — proposed executor, macros, boss interventions and acceptance scenarios.
- [Combat switching](docs/design/COMBAT-SWITCHING.md)
- [Numerical progression and balance](docs/design/NUMERICAL-BALANCE.md)
- [Character and class progression](docs/design/PROGRESSION.md)
- [Skills and companions](docs/design/SKILLS-AND-COLLECTION.md)
- [Equipment and cosmetics](docs/design/ITEMIZATION.md)
- [World, multiplayer and idle progression](docs/design/WORLD-AND-IDLE.md)
- [Economy and currencies](docs/design/ECONOMY.md)

Current discussion: full development readiness, combat event contract, automation and launch scope. Talent economy/access and skill inheritance approved; numerical data and content production remain open. Distinguish owner direction, agent-selected working decisions, proposed alternatives, validated findings and deferred scope. No fixed launch scope or numerical balance implied.

- [Skill, equipment and enemy budget reference](docs/design/COMBAT-BUDGETS.md) — illustrative numeric data, arithmetic checks and analytical encounter estimates.

First-map architecture: [Adventure map and dungeon contract](docs/design/FIRST-MAP.md) defines owner-directed modular maps with approximately 30 data-driven stages, separate modular dungeon encounters, in-arena moving combat, and 33 unexecuted acceptance scenarios. Exact encounter counts, mechanics and tuning remain open.

Candidate summon design (2026-12-04): [Summoning and collection guarantees](docs/design/SUMMONING.md) proposes class-focused skill pools, 75/23/2 base rates, Rare+ guarantee at 10, Legendary soft pity at 26 and hard pity at 40, selected Legendary guarantee after one off-target result; companion/mount top-rarity candidate 31/50 and distinct deterministic relic shard path. Rates, eligible catalogs, free ticket income and selector prices remain proposals, not approved live balance. Earned acquisition and current Roblox paid-random eligibility/disclosure requirements take precedence; no live monetization authorized. See summon-reference-v1.json for exact probability calculations.
