# Gravitas — design completion and incremental production roadmap

Status: proposed planning and handoff structure, 2026-12-02. Does not approve new gameplay rules, final launch scope, numerical values, technology choices or delivery dates. The canonical system documents and owner decisions remain authoritative. README describes this repository as a design notebook, not implemented gameplay; no source-code or Studio runtime audit was performed for this roadmap.

## Objective
Produce a nearly complete, coherent launch specification and a dependency-ordered implementation backlog for Claude/Codex. Every launch feature must have an approved contract, versioned data, interface and acceptance tests. Decide future features enough to preserve extension points, not every future class/region/number before prototyping. Maintain optional depth, one persistent character, semi-idle moving action combat, two classes/weapons, meaningful optional active intervention and attainable free progression.

## Readiness vocabulary
- Open: owner decision missing; do not invent core behavior.
- Contracted: behavior, inputs/outputs, rules, edge cases and dependencies agreed.
- Data-ready: definitions, IDs, values or explicitly tunable placeholders, examples, and test vectors present.
- Implemented: actual repository change with tests.
- Validated: in-engine Studio evidence and acceptance tests at relevant scale/device/network.
- Released: passed launch/release gates. Design approval is not implementation completion. Separate prototype placeholders from launch data.

## Scope
Working launch target in PROGRESSION.md: P0 and PI, five foundations and five promotions; subject to owner confirmation. PII/III and hybrids later content windows; do not promise calendar cadence until production capacity measured. PvP, professions, housing, full manual action RPG and other optional systems are not launch obligations unless explicitly approved. Guilds/co-op are established direction but exact initial guild/raid scope needs approval. For each feature label Launch / Update / Deferred / Rejected, with dependencies and minimum viable content. Decide target devices, rating/audience, server/player limits, target session pacing, map/content counts and production capacity before setting release dates.

## Design completion packages
| ID | Package and master-tree branches | Existing foundation | Required decisions/deliverables | Exit gate |
|---|---|---|---|---|
| D01 | Product scope & player journey (I, II, XXII, XXIV) | Single persistent character, semi-idle RPG, five lineages, draft launch P0/I | Launch vs updates, first session/day/week, progression milestones, content quantity targets, control devices, supported play patterns, endgame/return loop | Approved scope and milestone journey; no hidden feature commitments |
| D02 | Combat contract (III–V, VII, XXIII) | Combat foundations, elements, weapons, switching, 10 kit drafts | Stat units/curves, hit and damage order, Armor/Break, crit/super crit, block, evasion/accuracy, penetration, defense, healing/shields, resistance/CC, buffs/debuffs, status/reaction ownership/order, proc recursion, attack geometry, Energy/cooldown floors, death/revive, aggro, skill state machine, Impulse/cancel/swap timing | Written event schema and exact reference test vectors for ordinary, critical, blocked, shielded, lethal, DoT/reaction, co-op and invalid actions |
| D03 | Automation & encounter control (IV,V,XX) | Auto anywhere, macros, active zones/QTE/weak points, future full manual | Action validation, target/ally selection, pursuit/range, action priority, macro format, skip/timeout/fallback, auto/manual override/resume, farming/push, support/defense behavior, boss telegraphs and accessible interventions | Deterministic representative combat traces, no deadlock or idle stall; weak build vs strong build and active intervention examples |
| D04 | Progression & class/build data (III,VI,VII,XXIII) | 80/120/150 caps, TP 60/180/330, five foundations/five PI kits, inheritance/compatibility and universal access approved | XP curve and milestone rates, mastery/trials, growth and stat sources, exact Character Level unlocks, class/skill IDs and coefficients, slot levels/stars/tier upgrade math, weapon movesets, talent graph costs/effects/free milestones, respec/presets/duplicates/slot scaling, class recommendations | Every launch kit complete data record; inheritance and all legal talent routes checked; sample progression curves and builds executable |
| D05 | Gear and companions (VIII,XVI) | 7 rarities, slot enhancement, reforge, pets start/mounts early I | slots/stat tables/roll ranges, set effects, drop pools and salvage, reforge rules and lock/refund, inventory capacity and filters, pet/mount roster/skills/AI/upgrades, title/Style scoring and caps, unlock schedule | Sample gear and companion catalogs and deterministic upgrade/loot cases; no inventory loss |
| D06 | Adventure and world (IX,XVII,XXII) | map-ending dungeon, farm loop, 10-min boss respawn | world/hub/instance layout, region progression, first clear/next map, data-driven stage templates, spawn/respawn rules, encounter transitions, quests/NPCs, fast travel, tutorial progression, death/retry | Map/stage specification and playable first-map flow; map count/asset plan approved |
| D07 | Enemies/modes/content (X,XI,XIV) | enemies and raid direction, trials/expeditions accepted | enemy family catalog, stats, AI patterns, boss phases/telegraphs/Armor, dungeon encounter/wave templates, trials, rewards, replay rules, raid size/scaling, launch modes vs deferred PvP/roguelite | Representative mobs, elite, boss, dungeon and trial data; mode entry/exit/failure/reward contract |
| D08 | Economy/collection (XV,XVIII,XIX,XXIII) | Gold/Orbs/Stardust, tickets/materials, earned alternatives, offline 24h no equipment | reward tables, XP/currency income, upgrade costs/sinks, pity/focus/duplicate rules, guarantee alternatives, shops, offline/quick rewards, monetization and current Roblox policy checks before implementation, trading/gifting scope | Source/sink and progression simulation, reward/pity test vectors, transaction idempotency, free path and premium preview |
| D09 | Multiplayer/guilds (XII,XIII,XIV) | 4-player worlds, 6/8 raids, same-location shared progress, guilds | join/host/instance authority, carry eligibility, loot/support credit, aggro, difficulty, disconnect/rejoin, group rewards, guild permissions/levels/activities/shop/storage, matchmaking and security | Two-client and full-party cases, no duplicated rewards or lost progress; explicit launch guild scope |
| D10 | UX/accessibility (II,XX,XXII) | optional depth, build customization | screen inventory and flows, combat HUD/auto indicator, talent constellation graph and previews, gear comparison, summon/pity display, party/guild/quest/map screens, mobile/PC/console inputs, tutorial, readable feedback, low VFX mode | Wireframes and state/error/empty/loading cases for every launch interaction, device input test matrix |
| D11 | Art/audio/narrative/content production (I,II,IX,XVII,XXI) | broad combat inspirations, art style open | art bible, scale/silhouette/color rules, environment and enemy kit, rig/animation ownership, weapon/cosmetic assets, VFX/audio budgets, camera, lore/regions/factions/NPCs, asset source/licensing and review | approved visual target, representative graybox-to-polish slice, asset manifest and integration checklist |
| D12 | Engineering/release/operations (XXII–XXIV) | design notebook only as documented | repo architecture, tooling and source ownership, authoritative state and persistence schema/versioning, remote validation, rate limits, migrations/recovery, telemetry, performance targets, QA, deployment and rollback, content update workflow | reproducible build/test instructions, versioned data and migration fixtures, Studio verification, release checklist |

All 24 master branches mapped above. Remaining optional branch decisions (professions, housing, direct PvP, advanced manual mode, trading, etc.) must be recorded explicitly as scope rather than left implicit in agent tasks.

## Decision order (design track)
1. Confirm D01 launch scope and player journey skeleton, including what first map/dungeon and first Prestige must demonstrate.
2. Finish D02 combat event contract (next existing audit topic), then D03 action/automation and encounter contracts. Resolve numerical conventions before writing many more kit effects.
3. D04 progression and reference balance: adopt sample level/gear benchmarks, growth curves, leveling pace, kit/talent data. Review pending nine-node PI price proposal and milestone perk effects; reconcile binary talent effect stacking, presets, promoted-tree initialization and hybrid cap before respective scope. D05 item/companion specs and D08 rewards co-design with progression.
4. D06 first region/first dungeon and D07 enemy/boss/trial content; D09 party contract before co-op reward implementation. D10 wireframes and D11 style target early, not after systems are finished.
5. Expand approved launch content from validated templates; PII kits can be designed when shared contracts are ready, in parallel only if not consuming launch-critical effort. D12 engineering/QA runs throughout, not a last-minute task.
6. Review scope, economy, onboarding, security and performance; approve content counts and balance gates before public release.

## Implementation increments (proposed; each small, independently testable)
| ID | Deliverable | Prerequisites | Acceptance evidence |
|---|---|---|---|
| I00 | Repo/tooling baseline, shared IDs/config schemas, typed modules, data validation, test harness, dev-only debug tools | D01 baseline, D12 architecture decision | Fresh checkout build, lint/test, Studio loads, versioned config, documented commands |
| I01 | Combat resolver and action skeleton in a graybox arena; one class, two enemy archetypes | D02 reference contracts | Unit/event traces agree with reference vectors, no invalid client-authoritative damage |
| I02 | Moving auto-combat and a second class; two shared weapons, swap, Energy/cooldowns and a support ability | D02,D03 | Player starts/stops auto, target death/out of range, skip invalid skill, 0.5s swap, cooldown persistence, support selection, active intervention and auto resume verified |
| I03 | Persistent profile and progression, inventory/equip, actual XP/loot/Gold/skill upgrades, small talent graph and presets | D04,D05,D08 data slice, D12 persistence | Kill -> rewards -> upgrade -> measurable power -> save/rejoin, no duplicated TP/rewards; migration tests |
| I04 | First playable region, dungeon, boss, quest/tutorial and next-map gate | D06,D07,D10 | Complete first adventure loop with realistic early pacing; auto farm, boss respawn, retry, clear unlock |
| I05 | Collection, gear enhancement/reforge, summon guarantees, pet/mount integration and offline return | D05,D08 | Roll/upgrade/salvage/pity transactions, lock protection, capped offline rewards, no equipment offline or double accrual |
| I06 | Co-op and multiplayer slice | D09 contract, persistence/authority | Two clients through boss first/repeat clears, correct loot/support/host credit, disconnect/rejoin, anti-duplication, load test |
| I07 | Full P0 content and PI progression/class changes, launch talent/skill/gear data, additional maps | validated slice, approved content matrix | Five foundations and five PI kits if launch scope confirmed; progression and inheritance tests, class identity and equivalent-build benchmarks |
| I08 | Launch-scope social/guild/raid modes, UI/accessibility and presentation polish | approved D09–D11 scope | Real device/party tests, UI flows, animation/VFX/audio review, accessibility and performance evidence |
| I09 | Release candidate and post-launch pipeline | approved launch scope and all prior gates | Save durability, security, performance, economy, onboarding, moderation/monetization policy checks, rollback, versioned content/update smoke tests |

I00/I01 need not wait for every future class or all content definitions. Do not start dependent production systems with unapproved combat or persistence contracts; small disposable prototypes may test hypotheses with explicit labels. Authoritative server owns combat outcomes, rewards, purchases, save state; clients request actions and present predicted/replicated feedback. Exact Roblox project/tool choices remain proposed, not fixed.

## Handoff package for each feature
One canonical contract + versioned data schema/catalog + dependency list + test cases. Use stable feature and entity IDs. Include:
- Owner-approved purpose, scope, non-goals, input/output, state ownership and lifecycle.
- Exact rules/formulas/units, worked examples, bounds/rounding, error/edge cases, tunable fields and explicitly unresolved questions.
- Data definitions and content records; asset IDs or named placeholders; UI/feedback states and accessibility.
- Security/validation, save schema/version/migration and telemetry where applicable.
- Implementation task sequence, affected modules, prerequisites, tests and acceptance criteria. Link canonical references rather than duplicating them.
- Evidence after completion: changed paths, tests run/pass/fail, Studio observations, screenshots or recordings where useful, known issues and rollback notes. Never mark design or code complete solely because an agent said so.

## Agent workflow
Proposed division: Claude can focus on contract synthesis, cross-system coherence, content/data authoring and creative asset briefs; Codex can focus on repository architecture, Luau implementation, validation/tests and integration. Either can review or implement as appropriate. Shared Git source of truth, small PR-sized increments, distinct file ownership where concurrent, no parallel edits to the same modules without coordination. Review cross-system contracts before merging. Owner decides game rules, identity, scope, pacing and monetization; agents propose alternatives and implement agreed behavior, can choose reversible technical details under recorded constraints. Blocked decision -> record options and testable assumptions, not silently invent canon. Design review -> implementation -> independent verification -> Studio playtest -> integrate -> update backlog. Do not claim tool access to local Studio or assets without actual verification.

## Playability-first execution (owner-approved principle)
Build entertaining graybox gameplay before full aesthetic polish. See [launch scope and player journey](LAUNCH-SCOPE.md) and [first-playable handoff](FIRST-PLAYABLE.md). Prototype layout, class fixtures and task breakdown are proposed. FP00–01 can start once actual workspace/tooling is inspected; no Studio verification claimed.

## Next session
Current audit: talent economy/access and skill inheritance established, talent effects/price candidates and free milestone implementations still pending; combat event contract next. Launch journey and scope now have a proposed draft. Review combat event contract next, then automation and reference progression; use first-playable fixtures to validate rather than await all future content. The current design overview has stale historical summaries in places; reconcile against canonical docs before implementation. Track open hybrid cap, preset/stacking and numerical decisions explicitly. See PRESTIGE-I-AUDIT.md, MASTER-TREE.md, WORKFLOW.md and DIRECTION.md.

First-map architecture: [Adventure map and dungeon contract](FIRST-MAP.md) defines owner-directed modular maps with approximately 30 data-driven stages, separate modular dungeon encounters, in-arena moving combat, and 33 unexecuted acceptance scenarios. Exact encounter counts, mechanics and tuning remain open.
