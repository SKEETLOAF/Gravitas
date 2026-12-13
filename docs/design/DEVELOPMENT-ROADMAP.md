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

## Detailed dependency-ordered work packages
Recommended implementation order, not player unlock order or public launch commitment. Every package needs a testable result; work on bounded independent tasks in parallel after agreeing interfaces. Early placeholders and development-only fixtures are intentional. Keep one integration build.

| # | Package | Concrete output / exit |
|---|---|---|
| 1 | Reconcile design and references | Current slice contracts, Go Go Muffin movement priority, owner R6 references, resolve legacy contradictions only as needed. |
| 2 | Environment and toolchain | Fresh implementation workspace, version control, reproducible Studio build/test, actual tool access documented. |
| 3 | Registries | Stable typed IDs, stat/content schemas, validation and asset indirection. |
| 4 | Networking and authority | Server-owned outcomes and transactions, validated/rate-limited requests, replicated presentation state. |
| 5 | Dev tools | Spawn/equip/reset tools, deterministic RNG, logs and formula tests, dev-only permissions. |
| 6 | R6 actor and camera | Rig/joints, grips, hitboxes, navigation and touch/controller camera. |
| 7 | Combat laboratory | Neutral graybox with spawn markers, obstacles, attack/telegraph volumes and repeatable tests. |
| 8 | Stat resolver | Ordered main/soft growth, damage, mitigation, crit, block, shield, health and resource tests. |
| 9 | Action execution | Core chains, recovery, cooldowns, Energy, hit windows, valid targets and cancellation. |
| 10 | Enemy AI | Melee/ranged archetypes, target choice, pursuit, attacks, recovery and reset. |
| 11 | Auto movement and rotation | Go Go Muffin movement study, AFK Dungeon cadence, spacing, target switching, skill readiness, no stalls. |
| 12 | First class and weapons | Warrior and sword/shield fixture, equipped stats/compatibility, one weapon skill each. |
| 13 | Second class and switching | Cleric, shared resources, two classes/weapons, 0.5s swap, same-class rules and pursuit. |
| 14 | Effects and reactions | Armor/Break, Impulse, healing, buffs, debuffs, DoT/CC, Mage elemental test, proc guards. |
| 15 | Guardian and optional input | Authored phases, weak points/zone commands, auto fallback, manual advantage not obligation. |
| 16 | Combat presentation | Placeholder animations, trails, hits, warnings, sound, HUD, camera/feedback timing; developed alongside 9–15. |
| 17 | Persistence and transactions | Account/save ownership, schema migrations, single writer, recovery, idempotent reward settlement; parallel after 3–4. |
| 18 | XP, rank, mastery and Prestige | Permanent per-save progress, 100/75/150 mastery, rank overlap guard, lossless Prestige, class eligibility. |
| 19 | Inventory, loot and equipment | Five grades, stat rolls, equipment/equip compare, locks/overflow, persistent slot upgrades and dismantle. |
| 20 | Skill growth and talents | Three ordinary slot tracks, skill identities/stars, shared TP budget, sample native/universal graph/respec. |
| 21 | Power and economy calibration | PL estimates, earned sources/sinks, time to upgrades, role scenarios, no client-authored grants. |
| 22 | Functional UI and feedback | HUD, build/inventory/talent screens, safe popups, exact receipt history, readable failure and return. |
| 23 | First Floor graybox and stage framework | Modular stage recipes, independent frontier, rating, farm/retry/next clear, 3–5 representative records first. |
| 24 | Dungeon and outskirts | Multi-stage dungeon/guardian, first/repeat rewards, success-only five-minute wait, productive farm. |
| 25 | Entry, onboarding and unlock framework | Two-save shell, starter class, level 0→1 tutorial, optional loan practice, permanent feature grants, no production debug. |
| 26 | First playable review | Earn/equip/upgrade/clear/save/rejoin; human play and traces; iterate before expanding. |
| 27 | Duo and borrowed AI | Party eligibility, two-client state, support credit, partner snapshot, no duplicate rewards. |
| 28 | Online farming, Base and offline | One authorized Adventure owner, headless parity, construction, storage cap and offline receipts; no offline frontier/summons. |
| 29 | R6 visual target and art proof | Original rig/outfit, hair/face, material swatches, two weapons, enemy, arena chunk; measure at gameplay distance. Parallel small probes earlier. |
| 30 | Asset library and art pipeline | Modular rigs/gear, reusable environment kit, animation timing, VFX masks/tints, audio cues, provenance, import/validation. |
| 31 | UI visual system and Codex | Themes, reusable controls/icons, item/source cross-links, searchable index, accessible HUD/menus, macro presets/editor in later scope. |
| 32 | First Floor art and vertical slice | Replace graybox with modular polished assets, preserve geometry/timing, mobile performance and representative boss/reward loop. |
| 33 | Foundation classes and promotions | Five foundation kits and staged promotion catalog, native/ancestral skills, trials, identity and team/solo balance. |
| 34 | Skill/companion/mount/relic acquisition | Earned pools, focus/pity, guaranteed paths, duplicate safeguards, feature-specific acquisition and growth. |
| 35 | Companions, Mounts and Relics | Independent companion attacks/moves, expeditions, universal mount growth, capacity/synergy and advancement; release windows separate. |
| 36 | Advanced gear, talents and hybrids | Reforge/refinement/advancement, class and universal sections, parent ranks, hybrid trials/inheritance and shared budgets. |
| 37 | Content scale and world direction | Reusable encounters, authored regional narratives, difficulty/reward curves, modular Floors; work toward 50 as main culmination. |
| 38 | Activities and social | Daily/weekly choice, achievements, guild progression, raids and later global settlement; gate each on actual dependencies. |
| 39 | Cosmetic identity and ethical monetization | R6 creator expansion, wardrobe/style/title and recolor, direct purchase receipts, earnable alternatives, policy checks. |
| 40 | Launch qualification | Device/network tests, exploit/transaction regressions, data recovery, human UX tests, economy tuning, analytics, release/rollback readiness. |
| 41 | Later expansion | Floor 45 third slot (optional to equip; distinct future design), Floor 50 culmination, 51–100 upper ascent, further systems only on own evidence gates. |

FP00–11 remain the first-playable acceptance tests; packages above refine the sequence without replacing them. The first vertical slice is the goal through package 32, not a requirement to finish all art or all P0 systems before testing. Feature launch scope and exact Floor count remain evidence-dependent. Progression/data, UX wireframes and art probes can begin alongside combat, but no final art mass production until the slice is validated.

## Agent execution model (recommended working organization)
Claude can execute this roadmap solo, switching hats in dependency order, or serve as lead integration/architecture agent for a small team. Do not treat the roster as a requirement for separate subscriptions or simultaneous sessions. Start FP00–01 before broad parallel implementation. Lead owns shared schemas, remote contracts, source/asset interfaces, task dependencies, merge decisions and integrated test place. Each specialist gets one bounded task, exclusive file ownership, contract revision, acceptance criteria and branch. Parallel tasks:
- Combat/AI: FP02–06; action validation, damage, movement, switching, automation, enemy states and timing. Use versioned content and presentation events; not persistence or HUD ownership.
- Progression/data: FP07–08 after FP01 and the shared reward interface are agreed; profile, reward transactions, inventory, XP/talents and deterministic fixtures. No parallel rewrites of combat formulas.
- Player experience: wireframes, feedback and accessibility may begin immediately; functional client UI consumes agreed state/action interfaces, never grants rewards or owns damage.
- Environment/art: greybox layout, modular encounter/asset briefs, R6 rig/attachment standards and small material/motion probes; no final map or bulk asset production. Coordinate geometry and contact timing with combat. See [visual board](../references/VISUAL-BOARD.md).
- QA/independent reviewer: reproduce fixtures, check security/state ownership, mobile/controller readability, integration regressions and fun/usability; record actual test environment. May review throughout; merge approval is lead's evidence-based responsibility.
Start with lead plus combat and progression after schema freeze for the current slice; add UX/environment specialists when interfaces exist. QA can be a separate reviewer or a time-boxed hat. Research/design outside the production branch can continue independently; lead integrates selected revisions. Avoid large parallel refactors; use small branches/PRs (or equivalent isolated worktrees if supported), one integration owner, contract-change review and one authoritative build. No specialist edits another owner's module without coordination. Do not require owner approval for routine decisions.
Greybox and placeholder motion/feedback are gameplay-critical from the start. Create small original R6 style probes during development; after FP09–11 evidence, complete a representative art slice (one rig/outfit, two weapons, enemy, effect set, HUD theme and arena chunk) before scaling art. Validate on target devices, preserve collision/timing and use replaceable asset IDs. Final maps follow functional layout and performance gates. Floor 45 third slot is future expansion; avoid hardcoding an exactly-two-slot schema, but do not implement triple-class gameplay for the first slice. 
Lead's first task: inspect actual repository/tool access, establish an explicitly fresh implementation workspace without deleting or reusing the excluded Codex game, reconcile only FP00–03 dependencies, record the current source of truth and shared interface version, build and test the minimal project. Stop at evidence gates, not arbitrary report milestones; if Studio unavailable, report the blocker and continue independent tests rather than claim playability.

## Evidence and handoff
One canonical contract, versioned data definitions, prerequisites, source/asset provenance, test cases and explicit state ownership per feature. Stable IDs and migration rules; no duplicated formulas. Record actual changed files and tests, open blockers and next action, not daily diaries. Design-ready is not implemented; arithmetic pass is not Studio validation; Studio pass is not human retention evidence. Keep [asset standard](ASSET-CUSTOMIZATION.md), [workflow](WORKFLOW.md) and [review baseline integration status](REVIEW-BASELINE.md) current. Existing FP and legacy numerical fixtures may be adapted only from the independent design, not from the excluded game's code.
