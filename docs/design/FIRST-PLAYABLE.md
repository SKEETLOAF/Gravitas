# First playable — incremental agent handoff

Status: proposed implementation slice, not implemented or tested in Studio. Owner approves graybox-first strategy; specific class fixture, timing, room arrangement and development-only data are reversible recommendations. Production rules refer to canonical documents; do not hardcode fixture values as launch balance.

## Goal
A single player can load into a test place, engage moving automated combat, switch between two distinct classes, clear enemies, earn rewards, improve a build, defeat an armored boss with optional intervention and rejoin with progress retained. No final assets, real payments, extensive world content or all ten kits needed. Build on reusable services instead of disposable game-specific scripts. A small prototype can use clearly tagged test data while final numerical contracts are reviewed.

## Proposed sequence and acceptance gates
| ID | Dependency | Work | Acceptance |
|---|---|---|---|
| FP00 | none | Inspect existing repository/local tooling with authorization. Establish reproducible Luau project/test workflow, source ownership, dev config and CI where available. | Fresh checkout/setup documented; Studio place opens; no destructive replacement of existing code. Report actual tool access. |
| FP01 | FP00 | Versioned entity IDs, stat schema, actor state, skill and weapon definitions, event log, deterministic test RNG. | Invalid definitions rejected; no duplicate IDs; fixture reload deterministic. |
| FP02 | FP01; [combat contract draft](COMBAT-CONTRACT.md) | Server-owned damage/defense/crit/block/shield/Armor/Health resolver with explicit event source and proc guards. | [Reference vectors](fixtures/combat-reference-v2.json) match, lethal outcomes once, negative HP/Energy impossible, client cannot set damage. |
| FP03 | FP02 | Action executor with Core chain, skill costs, cooldowns, hit/recovery state, target checks. Warrior sword fixture plus ordinary skills Cleave, Battle Cry, Shield Bash when shield equipped. | Costs charged once, cooldown maintained, invalid range/weapon does not consume or strike, no animation event can grant arbitrary damage. |
| FP04 | FP03 | Enemy selection, approach, basic auto rotation and movement; enemy melee/ranged fixtures. | Target death and out-of-range recovery; no indefinite macro stalls; auto can stop/resume. |
| FP05 | FP04 | Cleric with Heal/Smite/Protect, weapon transitions and class swap; shared Health/Energy, 0.5s swap, skill ID cooldown ownership. | Sword/Shield pair supports both via Shield; incompatible actions skipped; healing chooses injured eligible target/self; swaps preserve HP/Energy/CD, no repeated free cast. |
| FP06 | FP05 | Impulse, basic-string recovery and pursuit, boss Armor immunity; basic telegraph and zone intervention. | Ordinary target staggers when eligible; intact Armor resists displacement; break changes state; zone input overrides conflicting auto then resumes; no invulnerability assumed. |
| FP07 | FP02; FP01 | Profile, rewards, inventory, XP/Coins, equip and skill-slot upgrade; test data and server transaction IDs. | One defeat yields one eligible reward; equip/upgrade changes stat; save/rejoin retains data, retry does not duplicate, no real monetization. |
| FP08 | FP07; talent rules | Small authentic talent subsection and base-price/round-down purchase path, free milestone claim fixture; class/slot stat contribution. | First spend at 21 in working fixture, no TP from class unlock, invalid spend rejected, milestone eligibility and respec rules explicit; debug XP separate from real earning. Do not enable pending rules in public build. |
| FP09 | FP04–08 | Reusable graybox adventure arena and modular stage registry, dungeon encounter template, boss/next-map gate, temporary HUD, reward feedback and onboarding with optional loaned-discipline practice. | Complete end-to-end play loop; tutorial advances L0 to L1 once, loaned practice grants no resources, repeat mobs farmable, dungeon re-entry timer persists, failure/retry coherent. Validate [player feedback](PLAYER-FEEDBACK.md) and distinguish receipt from notification. |
| FP10 | FP09; co-op contract | Two-client playtest, support credit/loot/progression contracts, basic performance instrumentation. | No duplicate reward, disconnect handled, authoritative state, second client correctly sees combat; record measured device/server load. |
| FP11 | FP10 | Review traces and human gameplay; improve pacing, feedback, movement and reward decisions before mass content. | Written findings, reproducible issues and test evidence; agent evaluates gate evidence, revises mechanics and only advances when acceptance criteria pass. |

FP00–01 can be executed while design review continues; dependent production logic requires reconciled working contracts or explicit temporary prototype assumptions. FP07 persistence can progress in parallel with combat with nonoverlapping files and shared interfaces. Do not allow both agents to concurrently modify the same modules. Every task should be a small branch/PR, with test commands, results, changed files, blockers, assumptions and rollback notes. Do not claim Studio verification without direct evidence.

## Graybox layout proposal
Safe spawn/build controls -> 3–5 representative data-driven adventure stages sharing combat spaces -> modular dungeon encounter stages -> guardian arena with selectable safe zones -> next-map unlock. Scale up toward approximately 30 adventure records per map after validation; do not build 30 separate environments. No required traversal between encounters. Preserve local 3D combat movement, readable tells, temporary VFX/audio and real-time independent enemy actions. See FIRST-MAP.md.

## Representative data and instrumentation
First establish one arena and two kits through FP06, a reusable Floor through FP09, then live duo/device testing through FP11. No region-scale content before measured authoring cost and regression effort; no live purchases or global settlement before dedicated failure tests. See [delivery evidence](../research/external-review/delivery.md).

Use Warrior/Cleric existing kit IDs and compatibility; do not rewrite class identity for prototype convenience. Test Mage Firebolt/Frost Lance in a second fixture when reactions ready. All numeric coefficients, XP rates, mob HP, stage geometry and actual animations must live in versioned config or test fixture data. Use fixed test RNG and time control for deterministic verification. Log action request/accept/reject, target, class/weapon, hit outcomes, shield/Armor/HP delta, Energy cost, cooldown, proc attribution, reward transaction, XP/TP change, save/rejoin outcome. Track clear duration, time spent idle with a valid enemy, time to next upgrade, swap frequency, damage/heal/mitigation, active intervention outcome and failures. Logs must be development-only or privacy-minimized.

## Action acceptance scenarios
See [32 action scenarios](fixtures/action-scenarios-v1.json) for FP03–06 and related tests. These are specifications, not executed test results.

## Design dependencies to settle
Combat order and calculations (COMBAT-FOUNDATIONS, ELEMENTS); action/automation executor ([ACTION-AUTOMATION](ACTION-AUTOMATION.md), COMBAT-SWITCHING); explicit stat/XP and skill coefficients (PROGRESSION); talent effects/price schedules and milestones (TALENTS); early loot/reward tables and transactions (ITEMIZATION, ECONOMY); failure/retry, dungeon timer scope and co-op credit (WORLD-AND-IDLE). Open decisions should be tagged and kept separate from approved rules. No requirement to complete PII+ classes, full art, guilds or endgame before FP11.

## Handoff to development agents
Claude may lead architecture, implementation and integration in a fresh workspace, solo or with bounded specialist agents; see the [agent execution model](DEVELOPMENT-ROADMAP.md#agent-execution-model-recommended-working-organization). Codex is optional as an independent reviewer/tester when available; its previously generated game is excluded. Reconcile stale specs rather than trust old summaries, update task status with evidence, keep placeholder and production data separated. Start FP00 and prepare FP01 while combat contract is reviewed. Keep source ownership explicit and validate shared interfaces before parallel changes. Do not pretend the project has been built, deployed or tested from this document alone.

Numerical reference (2026-12-02): [NUMERICAL-BALANCE.md](NUMERICAL-BALANCE.md) and [progression-reference-v2.json](fixtures/progression-reference-v2.json) specify candidate fixed encounter XP rewards, synthetic pacing, linear natural main-stat growth and tapered soft-stat growth. Owner review and measured gameplay pending; do not treat the 18 kills/minute assumption or candidate values as launch pacing. Existing linear XP requirements, tutorial and prestige boundaries remain unchanged.

First-map architecture: [Adventure map and dungeon contract](FIRST-MAP.md) defines owner-directed modular maps with approximately 30 data-driven stages, separate modular dungeon encounters, in-arena moving combat, and 33 unexecuted acceptance scenarios. Exact encounter counts, mechanics and tuning remain open.

Owner confirms solo/duo ordinary adventure and dungeon combat, replacing four-player party target. FP10 two-client test now exercises the full ordinary party capacity. Test rejection of a third ordinary combat participant; social server occupancy and larger raid modes remain separate. No gameplay validation claimed.

Proposed economy reference (2026-12-02): [REWARD-ECONOMY.md](REWARD-ECONOMY.md) and [economy-reference-v1.json](fixtures/economy-reference-v1.json) specify candidate individual kill rewards, conditional equipment odds, persistent slot costs, reforge/recast, collection guarantees and offline accounting. Twelve standalone arithmetic comparisons passed; final values, acquisition rules and measured economy balance pending. This does not authorize live monetization or change previously approved mechanics.

Passive production and offline semantics: [PASSIVE-ECONOMY.md](PASSIVE-ECONOMY.md) is the working rule; older offline rate/cap fixtures are comparison data.

Feature order: [FEATURE-UNLOCKS.md](FEATURE-UNLOCKS.md), with an optional loaned multiclass demonstration before permanent unlock. Earlier fixtures must be migrated to the revised per-save progression, summon, Energy and dungeon contracts before execution.
