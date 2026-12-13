# Suggested HUD design · Base, Play and navigation

13 December 2026 · Owner discussion and proposed UX direction. **Non-canonical; for independent review and prototyping.** See [workflow](../../design/WORKFLOW.md), [review baseline](../../design/REVIEW-BASELINE.md) and [feedback study](engagement.md). Where an example conflicts with the current combat or progression rules, the canonical rule wins.

## Owner direction
- Gather inspiration from comparable games; learn what feels good, but build a recognizable TOAT identity rather than a reskin.
- Prioritize quick navigation, discoverability and meaningful quality of life.
- The personal Base should house most preparation and upgrade systems, except features that naturally belong outside it.
- Outside Play, keep a small HUD showing the character's ongoing stage, completion percentage, time and relevant status.
- Preserve detailed, satisfying pop-ups and feedback without letting them obscure combat.

## Working proposal: two primary contexts
**Base is preparation; Play is execution.** Distinguish interface activity (what the player is viewing), character activity (what the avatar is doing) and physical location (where the avatar exists). Opening a management screen should not itself stop permitted online auto-combat. Physically entering the Base is a separate action; no simultaneous physical avatar or extra reward owner. Offline Base production remains distinct from online combat.

Provisional main dock: Base | Inventory/Stash | **Play** | Journal | More. A compact persistent dock, optional pinned shortcuts, and comprehensive menu are preferable to permanently exposing every feature. Play is a one-action return from anywhere. Names, order, placement, grouping and visual language are subject to testing. Journal may include Codex, quests, objectives and discoveries; Atlas/world selection belongs in or links directly from Play. Guild, social, external activities, settings, events and shop need clear destinations without being disguised as Base upgrades.

## Base facilities (examples, not canon)
| Facility | Candidate functions |
|---|---|
| Forge | Equipment craft, slot enhancement, refinement, reforge |
| Training Grounds | Classes, skills, talents, mastery, build presets, practice |
| Relic Chamber | Relic enhancement, merging, capacity, synergies |
| Companion Sanctuary | Companion progression, evolution, deployment |
| Summoning Chamber | Pools, wishlist, pity, reveal and receipt |
| Resource Facilities | Production, storage, collection, material conversion, Base improvements |
| Personal Quarters | Appearance, trophies, decorations |

Facility unlocks can introduce systems in a natural place. The Base can visibly grow as the player progresses, with a warm, personal identity. Physical stations, facility list/map, pinned shortcuts and contextual links open the same screen; walking is never mandatory for routine management. Facility names, physical implementation, exact unlocks and which external systems live elsewhere are open.

## HUD states and sketch
During Play, prioritize character health/resources, active class and skill readiness, automation state, stage/wave/elapsed time, tactical cues and relevant party/boss status. Show boss HP/Armor/Break only when meaningful; keep warning space unobstructed. Active controls (skills, weapon, ultimate, swap and other legal actions) adapt to input and combat mode; automation users can minimize them. Keep routine currency and pickup details compact. Exploration removes unused fight widgets; boss/party states add contextual information. Management screens prioritize the task, not the full combat HUD.

Example landscape arrangement (not final sizing):
```text
[Character HP / resource]    [Stage / wave / time]   [Relevant counters]
[Objectives]                [Combat playfield]     [Context / party]
                            [Avatar / enemies]     [Auto / skills / swap]
[Grouped loot feed]      [Base | Stash | PLAY | Journal | More]
```
Adapt separately for touch, PC, console and narrow screens. Do not scale a desktop mockup blindly.

### Adventure Tracker (working name)
When viewing Base, inventory, talent, Codex or another management screen during eligible online combat, collapse the Play HUD into a persistent, non-blocking interactive tracker:
```text
REGION I · AREA 3                   AUTO
Stage 18                           00:24
[██████░░░░]                         60%
Wave 6/10                     [Expand]
```
Illustrative values only; percent is measured from authoritative completed objectives/waves rather than elapsed time or guessed boss damage. Include current activity (push, farm, dungeon, raid, etc.), stage/location, wave if relevant, percent, elapsed time and state. Clicking the title/body returns directly to live Play. Expand optionally for HP, active classes, auto-progress, session clears/loot, party status, and legal automation shortcuts. Show explicit loading, fighting, boss, waiting, cleared, stalled, stopped or disconnected state; do not fake progress. Clear transitions should update the card without stealing focus. If there is no active run, collapse or hide and offer Resume when appropriate. Preserve the tracker while scrolling; ensure it can be minimized/moved or hidden for accessibility and never covers critical actions.

A segmented timer can communicate the current star-rating thresholds (30/60/90 seconds in the prior design; read authoritative rules and activity-specific time limits instead of hard-coding). Distinguish elapsed and remaining time, stage progress and rating eligibility. Display final clear time and earned stars rather than implying completion by timer. On stall, link to the actual result and free corrective options. Optional live preview is deferred until performance and controller behavior are proven.

## Fast navigation and QoL
- One route registry: every facility, item, class, material, enemy, activity and Codex record has a stable ID/deep link. Links respect unlocks and hide undiscovered secrets.
- Contextual chains: inspect an item -> compare -> enhance -> missing material -> acquisition sources -> stage selection -> return. Synergy links open compatible items. Preserve screen history, selected item, scroll and filters when returning.
- Universal search across unlocked/known features and records, favorites/pins, recent screens, customizable keyboard/controller shortcuts or wheel; no essential functionality exclusive to one input.
- Inventory: persistent sort/filter, lock/favorite, compare exact stats/effects/capacity and lost bonuses, overflow/auto-dismantle safeguards, actionable receipts. Loadout presets with clear preview, confirmation for destructive actions and legal application timing.
- Player-defined goals: pin an enhancement, evolution, relic advancement or class prerequisite; show owned/required materials, sources and ready state. Example: Weapon Slot +15 with three material bars. Example amounts not balancing rules. Notify once on readiness.
- Quick claim for eligible routine grants, quick repeat/resume for activities, remember chosen farm; never double-grant, silently spend, or bypass meaningful choices.
- Cross-device focus traversal, consistent Back/Close/Play actions, controller selection without requiring a virtual cursor, readable scaling, safe areas, text wrapping, configurable motion, sound, HUD scale and notification density. Preserve state after input change/reconnect as applicable.

## Pop-ups and feedback
Extend the existing [Focused feedback proposal and tests](engagement.md#pop-ups-impacts-and-the-detail-underneath), not a competing notification system.
- Common currency/XP/materials: passive counters/grouped feed. Stage clears: tracker update with earned stars/time and summary.
- Valuable equipment or relic: compact animated inspectable card, rarity name/symbol, useful comparison/synergy and source. Tap opens the actual item, with a path back to the current screen.
- First acquisition, class promotion, feature unlock, prestige or Secret find: distinctive optional reveal, sound and details; queue until safe, skip/replay from history.
- Upgrade ready: tracked goal links directly to facility. Failure: evidence-based explanation, results, adjust/retry options. Co-op warnings and invitations must remain distinct.
- Summons: exact price, wishlist/pity/guarantee state before commit, complete result grid, first copies/duplicate credit, skip and receipt history. No automatic spend.
- Notification log recovers missed drops/unlocks while managing or idling. Tactical warnings take precedence, routine messages group, no forced acknowledgement chain. Keep reward settlement independent of presentation and use existing [delivery](delivery.md) rules.

## Reference study plan
These are qualitative discussion references, not a completed hands-on audit or validated preference study. Capture actual screens, platform/input, route length, interruptions, visual hierarchy and failure cases before copying a pattern.

| Reference | Study question / TOAT adaptation |
|---|---|
| Go Go Muffin | Camp/Stash/Journey-style separation; rapid switching during automated combat. |
| Warframe | Orbiter stations plus menu/shortcut access; Foundry requirements, equipment comparisons, configurations. |
| AFK Journey | Background progression while interacting with other features; verify which modes permit it. |
| Anime Crusaders X | Owner's in-game Wiki reference: linked acquisition info, item discovery and management shortcuts; verify in-game rather than assuming fan-wiki behavior. |
| Sword x Staff / AFK Dungeon | Idle flow, what remains visible during combat and management, reward cadence and feature density. |
| Monster Hunter / Hades | Preparation hub identity, meaningful stations, visual sense of growth and return. |
| Wuthering Waves / Granblue Fantasy: Relink | Action readability, resource/skill cues, character management and elegant hierarchy. |
| Diablo / Warframe | Detailed comparisons and build management; investigate information overload. |

Starting reference links (not newly audited here): [Go Go Muffin](https://www.gogomuffin.com/), [Warframe](https://www.warframe.com/), [AFK Journey](https://afkjourney.farlightgames.com/), [Roblox adaptive input](https://create.roblox.com/docs/input), [Sword x Staff store](https://apps.apple.com/us/app/sword-x-staff/id6751270546), [AFK Dungeon store](https://apps.apple.com/us/app/afk-dungeon-idle-action-rpg/id1554265852). Existing research source notes remain in [play](play.md) and [engagement](engagement.md). 

## Distinct visual identity
Explore an illustrated adventurer's journal/Atlas, restrained modern action-RPG combat interface, and a warm evolving sanctuary for Base. Maintain one typography, icon, spacing, animation and rarity language. Show the character and its achievements instead of treating the game as a spreadsheet. No final art direction or theme chosen yet.

## Prototype and validation
1. Compare dock, sidebar and menu-hub layouts with the same tasks: return to Play, upgrade a slot, locate a missing material, inspect a drop, pin a goal, change a preset, resume a farm. Provisional targets: Play one action, common upgrade within two actions from Base, no forced walking; record errors, time and backtracking rather than treating targets as results.
2. Prototype compact/expanded tracker in live combat and management, including boss, fail, new stage, party waiting, disconnect and no active run. Test visibility and navigation on phone, PC and controller. Measure progress interpretation, obstruction and whether a player can identify a stall without opening a full screen.
3. Wireframe Base, Forge, inventory/comparison, tooltips/acquisition sources, Codex, stage selection, talent tree, summon reveal, reward summary, notification log and settings. Reuse the feedback demo rather than duplicate it. Test players' understanding before aesthetic polish.
4. Validate authoritative run state, same-server UI overlay vs actual travel, one character/reward owner, party restrictions, server-safe loadout application (immediate vs next safe boundary), reconnect and performance. No new offline combat, dual simulation or mid-run exploit assumed.
5. Validate player control and satisfaction in short visits, not merely time spent logged in; compare guided discovery with shortcuts after learning. Retain only useful visible information and avoid claim chores.

Open decisions: actual information architecture, HUD placement, Base physical travel and facility layout, external feature grouping, tracker formula per activity, safe timing for build changes, final visual identity and accessibility defaults. No Studio implementation or human testing has been performed for this proposal.
