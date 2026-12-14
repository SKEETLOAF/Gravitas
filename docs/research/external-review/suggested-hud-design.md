# Suggested HUD design · Base, Play and navigation

13 December 2026 · Owner discussion and proposed UX direction. **Non-canonical; for independent review and prototyping.** See [workflow](../../design/WORKFLOW.md), [review baseline](../../design/REVIEW-BASELINE.md) and [feedback study](engagement.md). Where an example conflicts with the current combat or progression rules, the canonical rule wins.

## Owner direction
- Gather inspiration from comparable games; learn what feels good, but build a recognizable TOAT identity rather than a reskin.
- Prioritize quick navigation, discoverability and meaningful quality of life.
- Keep the HUD uncluttered throughout progression; routine destinations must not require several successive button presses. Discuss functional navigation and information architecture before committing to aesthetics or style.
- The personal Base should house most preparation and upgrade systems, except features that naturally belong outside it. Owner confirms a persistent Base sidebar for direct selection of its facilities/systems without walking around or searching.
- Owner favors progressive interface complexity as systems unlock, provided the mature-account HUD stays orderly. Facilities should expose available functions as selectable options in their main content area rather than imposing a secondary submenu/tab layer by default; detailed operation screens remain appropriate.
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

Facility unlocks can introduce systems in a natural place. The Base can visibly grow as the player progresses, with a warm, personal identity. Physical stations, the persistent Base sidebar, pinned shortcuts and contextual links open the same screen; walking is never mandatory for routine management. Facility names, physical implementation, exact unlocks and which external systems live elsewhere are open.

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

## Evidence-backed UX reference matrix (13 December 2026)
Web and screenshot review, not hands-on playtest. Source confidence applies to the documented feature, not its effectiveness in TOAT. Prefer a specific interaction over copying whole layouts.

| Reference and evidence | Adaptation / rejection |
|---|---|
| [Go Go Muffin walkthrough, Camp at 11:02 and Journey at 32:40](https://www.youtube.com/watch?v=6WSBGROOiA8); [visible five-tab HUD screenshot](https://cdn-www.bluestacks.com/bs-images/go-go-muffin-beginner-guide-th-3.jpg) | Stable primary destinations, central Play. Do not give every collectible its own permanent root tab or import portrait layout directly. Video chapters indexed; video not watched end-to-end. |
| [Warframe official Orbiter guide](https://www.warframe.com/en/news/warframe-orbiter-guide), [Foundry support](https://support.warframe.com/hc/en-us/articles/38385820873741-Foundry-and-Crafting-FAQ), [35.5 patch notes](https://www.warframe.com/it/patch-notes/switch/35-5-0), [radial menu screenshot](https://www-static.warframe.com/uploads/3565e5f5a78f428624dd787d94532e9b.jpg) | Both physical stations and shortcut access; search by ingredient, owned/required quantities. No mandatory travel, paid rush or crafting timer inferred. |
| [Summoners War official November 2026 update](https://www.summonerswar.com/en/skyarena/news/list/7163?category=update), [older repeat-battle UI screenshot](https://summonerswar.spokland.com/assets/img/updates/update-6.2.1-repeat_battle_improvement.png) | Show live session, accumulated rewards, records and explicit exit; show which other activities are compatible and why not. Do not import multi-character parallel battles. Older capture not current UI. |
| [AFK Journey 1.1.16 patch reproduction](https://ec2-35-158-203-191.eu-central-1.compute.amazonaws.com/2024/07/02/afk-journey-patch-notes-1-1-16/), [Epic Seven background battle patch reproduction](https://epic7x.com/10-27-balance-patch-custom-banners-new-sets-hwayoung-recall-balanced-units/) | In-client background combat and management can coexist. AFK Journey explicitly distinguishes in-app background from OS background. Epic Seven 2022 precedent for gear changes; TOAT must obey its own authoritative run and loadout rules. No offline frontier assumption. |
| [Monster Hunter World wishlist guide](https://gamewith.net/monsterhunterworld-iceborne/article/show/10624), [Capcom 2017 crafting coverage](https://www.gematsu.com/2017/09/monster-hunter-world-details-crafting-eating-palico-pukei-pukei), [official manual forge screenshot](https://game.capcom.com/manual/MHW/locale/en/img/page/195_2_1.jpg?t=202007090000) | Pin upgrade; show quantities and readiness outside Forge; mark relevant activities; notification on completion. No automatic material consumption or forced claims. Manual page could not be opened; screenshot surfaced in image results. |
| [Anime Crusaders X independent item guide with screenshots](https://anime-crusaders-x.wiki/items/) (Where to Get It and Used For; 19 Nov 2026) | Direct item -> source/reward -> activity or Wiki, inverse uses. Community evidence corroborates owner's reference; not current-client verified. Data-drive every record, exclude hidden secrets. |
| [Path of Exile 2 glossary with inspect screenshot](https://raiddex.com/en/path-of-exile-2/guides/glossary) | Tap/focusable keyword definitions rather than PC hover-only; keep short summary and exact coefficients on demand; avoid nested tooltip traps. |
| [Roblox UI/UX design](https://create.roblox.com/docs/production/game-design/ui-ux-design), [adaptive design](https://create.roblox.com/docs/production/publishing/adaptive-design), [console](https://create.roblox.com/docs/production/publishing/console-guidelines), [position/size](https://create.roblox.com/docs/ui/position-and-size) | Device-safe placement, touch and directional focus, input switching and text scaling; no overlap with core controls. Official platform guidance, not player validation. |

Priority visual review queue: Go Go Muffin full Camp/Stash/Journey sequence; Sword x Staff and AFK Dungeon live combat-to-management transitions; Anime Crusaders X ingredient/source and Wiki screen recordings; Warframe shortcut wheel and Foundry; Monster Hunter wishlist. Collect platform/version, starting screen, action sequence, destination, back path, interruptions and what is still visible. Do not mark tasks timed until actually measured.

## UX objectives and candidate acceptance gates
Working philosophy: depth without friction, preparation without downtime, information without clutter. Continuity, accessibility, efficiency, discoverability, satisfaction and ownership. Metrics below are proposed prototype goals, not measured outcomes or promised latency. An interaction means one deliberate activation, excluding movement of focus and optional confirmation. Record controller directional steps separately. Test 6-10 participants initially across touch, keyboard/mouse and controller, mix new RPG players and genre veterans; compare same tasks across variants counterbalanced. Report raw counts and median time, not unsupported population claims.

| Objective | Prototype gate / task |
|---|---|
| Always return to the action | From any non-modal management screen during eligible Adventure, one activation of Play or tracker returns live view. No implicit leave, restart or reward loss. A pending transaction has an explicit safe dismissal. |
| Understand the current adventure at a glance | Within 5s, at least 80% of test participants correctly identify Floor/Chapter/Stage, completion and running/stalled state from compact tracker; distinguish timer from completion. No false active state on reconnect. |
| Fast everyday preparation | From Base, reach a common facility in one activation and its usual upgrade action in a second (excluding selection/confirmation if genuinely needed); no mandatory walking. From any root, ordinary facility access <=2 navigation activations. |
| Self-service discovery | From a missing material, open its known sources in one action and select a compatible activity in at most two additional actions; show access requirements and eligible rewards before committing. Back restores exact item and filters. At least 80% of new participants succeed without help. |
| Safe development | Every paid/irreversible change previews price, ownership and effects; no accidental spend/dismantle on navigation, no duplicate settlement; changing build shows immediate/next-safe-boundary status. |
| Preserve the action view | Reserve center battlefield and platform control safe areas; no unsolicited modal or focus theft during tactical warning; routine pickups group; expanded tracker never hides critical controls. Test with maximum HUD scale and party cues. |
| Personal goals, not claim chores | Pin any eligible upgrade from its own screen in one activation; show missing counts and source links; one readiness notice and direct upgrade route. In short visits test one goal completed without mandatory claim tour. |
| Learn naturally | First-time player locates Base, Play, stash and next goal from labels/brief introduction. Test same route later without prompts. New features appear on unlock, not as a sea of locked menus; show a clear next unlock where useful. |
| Cross-device equivalence | All above tasks completed by touch, keyboard/mouse and directional controller; no hover-only info, focus trap, clipped costs or essential virtual cursor; test TV safe areas and input switch. |
| Make accomplishments feel good | Compare Focused vs Quiet feedback via existing demo; test recall of important drops and actual tactical cues, voluntary inspection, satisfaction, interruption count. Retain grouped receipts; no mandatory celebration chain. |

## Working navigation experiment
Use five roots as baseline, not an approved final count:
- Base: Forge, Training, Relics, Sanctuary (Companions/Mounts), Summoning, Facilities. Map these candidate labels onto the canonical facility registry rather than inventing new mechanics or unlocking deferred features.
- Inventory: equipment, materials, consumables, cosmetics; inventory is what I own, Base is what I can do with it. Both expose contextual links into the same underlying screens.
- Play: Tower Atlas, live Adventure, compatible activities and party entry. Use actual hierarchy Tower > Region > Floor > Chapter > Stage > Checkpoint per [review baseline](../../design/REVIEW-BASELINE.md); earlier Area-only labels and sample 10-wave stages in this proposal are illustrative, not canonical.
- Journal: Codex, quests, personal goals, achievements; Atlas links both directions, never duplicate data.
- More: guild/social, events, shop, settings and other external features; test frequency, split if needed. Avoid hidden high-frequency actions.

Test A (five roots with Play-centered dock) vs B (three roots Base/Play/Journal with Stash inside Base and a small utilities cluster); use same features and test tasks. A is the first prototype for familiar quick access. Choose on discovery and route cost, not number of buttons alone. Pin shortcuts only after players learn the route; no paywall on basic navigation.

### Base overview and tracker behavior
Base opens an overview with **ready upgrades / tracked goals**, a browsable facility directory, and passive production (stored, capacity, projected full time, collect if eligible). No daily red-dot checklist or paid offers by default. Facility cards show name, actual role, relevant pending state and one action to enter. Pin a maximum of three visible player goals in initial prototype, additional goals in Journal; validate rather than hard-code. A real physical Base visit is separate from management overlay.

Compact tracker uses a single authoritative run projection: activity, run ID, Floor/Chapter/Stage, completed/total objective units if defined, elapsed time, rating eligibility where applicable, status and freshness. Use a discrete progress bar for checkpoint objectives, boss HP separately if useful; for unknown/unbounded objectives show wave/phase instead of invented percent. Expanded state adds party, active class/HP, session earnings and controls. If foreground activity differs from ongoing Adventure, clearly label the latter and provide a return action only if legal; show why otherwise. Never silently leave party, start a second run or promise a combat outcome. No state changes from inspecting the tracker.

### First implementation slice
Build navigation shell + common screen header/back, compact tracker states, Base overview, Forge with item/source link, item inspection, a pinned goal and one reward-to-inspect route. Keep everything backed by mock definitions initially; connect actual run state in first playable. Scope visual identity through shared component tokens (type, spacing, color semantics, rarity symbol, focus, pressed/disabled, pending/error). Use [existing feedback demo](feedback.html) for notification timing. Test route and comprehension before expanding into every facility. Not a request to implement or modify canonical specs.

## Functional navigation refinement (discussion, not final layout)
Owner constraint: low visual density and low navigation cost must hold together. Defer aesthetic choices. Compare a persistent small root set, a single flat quick-access directory and task-specific detail screens. A quick-access directory is one action to reveal and one to select a destination from ordinary Play or management, not a stack of submenus; group visually without requiring category expansion. Test four roots (Play/Base/Inventory/Journal) with one utilities/quick-access affordance against the earlier five-root and three-root candidates. No requirement to pin every system on the combat HUD. Use the persistent Base sidebar for sibling facilities and directly selectable operations within each facility; do not require secondary tab navigation by default. Base facilities remain the logical home of upgrades even when a shortcut bypasses the Base overview. Party/Atlas/activities should be directly reachable from Play; global guild, social, events, shop and settings need their own accessible routes.

- HUD admission rule: persistent widgets must be useful during the current activity, frequently used, or critical for action/safety. Hide inactive systems and irrelevant currencies; detailed attributes, drop sources and resource requirements belong in inspectable task views. No promotional overlays or redundant buttons. Introduce unlocked features in their destination instead of adding HUD buttons.
- Distinguish full management views, quick panels and contextual inspections. Quick panels replace or dismiss cleanly rather than nesting indefinitely. Use a consistent Back to restore the immediate prior task, Close to dismiss the current overlay, and Play to return to ongoing Adventure without ending it. Keep the authoritative activity independent of navigation; no implicit purchase, travel, restart, party leave or loadout application.
- Route test from ordinary Play: Talents, Forge, Summoning, Relics, Companions, Codex and unlocked external features each reachable via a direct contextual shortcut or at most two navigation activations through an appropriate root/directory. Item-source and reward-inspect paths remain direct. Count navigation separately from meaningful choices (item selection, upgrade amount, confirmation); separately measure controller focus steps. Do not equate fewer taps with improved usability if discovery or mistakes worsen.
- Prototype a compact combat state (necessary controls, character status, encounter progress and safety cues), an optional expanded automation view and a collapsed background Adventure Tracker. No exact widget positions, icon style, colors or animation language chosen. Test peak boss/party/loot overlap and mature-account feature count, not just an empty starter HUD.
- Decisions still to discuss: whether Inventory and Journal deserve permanent roots; which external features are accessed via Play, global directory or their own root; which shortcuts can be pinned; what compact HUD information is truly essential. Do not finalize aesthetics or implement canonical changes yet.

### Progressive disclosure and Base sidebar (owner direction, 13 December)
Keep the global combat HUD bounded as the account matures. Unlock new destinations inside existing navigation groups, not new permanent combat HUD buttons. Show the relevant unlocked systems immediately, with advanced options revealed inside their task screens; keep the same learned route as more options appear. Present Enhance, Refine, Reforge and Craft as selectable operations directly within Forge, not mandatory secondary tabs. Selecting an operation may open its task-specific interface. Do not add a category-selection step simply to reach a common facility.

The Base has a persistent direct-navigation sidebar while its overview or a facility is open. A player selecting Forge, Training, Relics, Sanctuary, Summoning or another unlocked facility switches the main content pane directly, without returning to Base overview or walking to a physical station. Overview remains a sibling destination. Proposed labels and grouping are not final; match the actual facility registry and unlock rules. Sidebar may scroll, group related entries under non-interactive headings, collapse to icons where space permits, or use a single-action drawer on narrow layouts; retain labels/focus access and selected state. On larger screens keep it available throughout Base management. Do not require scrolling to a newly unlocked item as the only way to discover it; brief unlock notice can link directly. Preserve filters, selections and scroll when switching where safe. Global Play/Adventure Tracker remains reachable in one action. No separate sidebar buttons for each enhancement operation or item. External activities remain outside Base.

Prototype goals: ordinary Play -> Base -> chosen unlocked facility in two navigation activations; facility -> sibling facility in one (drawer variant two); selected facility -> visible operation in one. Compare starter and mature account layouts with the same global HUD button budget and no newly obscured combat space. Use fixed section order and append unlocked destinations in predictable places; avoid constantly reordering by availability. Test overflow, controller focus, long labels and maximum scale. Final sidebar dimensions, left/right placement, ordering, breakpoint and visual styling remain open.

Owner refinement: the facility content area itself is the operation directory. On entering a facility, immediately expose its unlocked functions as clearly labeled selectable options (e.g. Forge: Enhance, Refine, Reforge, Craft); selecting one opens the corresponding task view if necessary. Keep the sidebar available. Do not create a mandatory submenu or tab bar merely to group these operations. Retain necessary selectors, filters, comparisons and detail views inside the operation. Exact presentation, whether to use cards or rows, and when a more specialized screen warrants tabs remain open; aesthetics deferred.

## Remaining HUD functional design register
Owner-established: progressive disclosure without late-game HUD clutter; Base sidebar with directly selectable facility operations; quick routes; compact ongoing Adventure outside Play; aesthetics deferred. The following is a discussion agenda and candidate behavior, not approval or an implementation spec. Align with [world](../../design/WORLD-AND-IDLE.md), [combat contract](../../design/COMBAT-CONTRACT.md), [feature unlocks](../../design/FEATURE-UNLOCKS.md) and [player feedback](../../design/PLAYER-FEEDBACK.md). These supersede outdated examples in the earlier proposal. In particular permanent multiclass unlock is working L40; third class is owner-confirmed at Floor 45, not three classes at launch. Do not assume ultimates are available in the first playable. Base production unlock is working L10; maintain access to early skill/equipment development at its actual unlocks before physical Base is available.

| Area | Candidate direction and question to resolve |
|---|---|
| Global shell | Consolidated selectable character portrait/name/level/Prestige/XP (optional compact progress), small primary destinations, quick access and notifications. Keep Power Level in profile/build and activity eligibility views, currencies task-specific. Decide which roots and utilities earn persistent space and what appears before Base unlock. |
| Combat status | HP and Energy, shields distinguishable from HP, current class, weapon and cooldown/availability. Show reason for unavailable actions (Energy, cooldown, control, target/range). Avoid duplicate status bars. Exact anchor/controls pending. |
| Multi-class combat | One shared current-class action strip, compact equipped-class selectors with readiness/active indication; switch changes visible action set, not another permanent full row per class. Optional preview/expanded automation for inactive kits. Test one/two/three classes and same-class specialization; no fabricated cooldown reset. Use current Core/ordinary skills/weapon contract; reserve rather than ship unavailable ultimates. |
| Encounter HUD | Floor/Chapter/Stage, actual checkpoint/objective progress, elapsed/remaining time and applicable rating. Separate boss HP, Armor/Break and interrupt cues, no fake completion percent; ordinary enemies get contextual world-space bars. Objective-dependent widgets, no fixed checkpoint count. |
| Auto controls | Show Auto Adventure vs Auto Farm and whether an encounter is executing, waiting, stalled or stopped. A quick panel for preset, farm target, retry/fallback/stop and relevant cooldown; explicit confirmation only for meaningful consequences. Optional detailed automation editor later. Manual intervention cues should not require permanent full manual controls. |
| Background tracker | Compact activity/location/progress/time/status and one-action return where legal; expand party/session earnings/controls. Distinguish background Adventure vs foreground activity and actual offline Base accrual. Server-owned run ID/freshness, no invented progress or implicit second run. |
| World/activity navigation | On-demand Activities directory, Atlas hierarchy and personal frontier vs party destination vs saved farm. Activity card: eligibility, advisory PL, mode, rewards/first-clear, best result, party size and relevant cooldown; enter/resume explicitly. No gate from advisory PL. |
| Party/social | Small contextual teammate HP/status, party leader/destination/follow state and join/leave/invite through quick panel. Show actionable support/target cues, not permanent social clutter. Party continuity independent of foreground screen; invitations separate from reward log. |
| Notifications/results | Follow canonical Focused/Quiet policy, grouped routine receipts, inspectable high-value drops, victory/time/stars, trace-supported stall/fallback, feature unlock notice opens destination; no modal spam, no focus theft. History preserves exact events/ownership. |
| Universal utilities | Inventory, Codex, Journal, search, goal tracking, inspect/source links, contextual balances, favorites and shortcuts. Route registry shares data and restores previous selection/filter/scroll. No duplicate canonical data or undiscovered secrets. |
| Overlay/navigation behavior | One active management destination; lightweight inspect and quick panel dismiss cleanly; avoid infinite modal stacks. Back restores task, Close dismisses overlay, Play returns to combat. Preview and confirm actual spending/destructive/leave operations; escape/cancel cannot spend. Handle pending, failure, empty, locked, disconnected, reconnect and stale data. |
| Cross-device and scaling | Same capabilities via touch, keyboard/mouse, directional controller; protect Roblox safe areas, readable labels, non-color cues, motion/FX/audio controls, optional minimal HUD and adjustable detail/scale; no essential hover or virtual cursor. Test late-game density with maximum scaling. |
| Visual style | Deferred until information architecture and interactions are settled. |

Candidate layout study: global/character context, encounter context, tactical/feedback space and action controls, utility/navigation edge. Avoid final coordinates. Test the busiest legitimate scenario (duo/raid boss, multiple statuses, class switch, warning, rare drop, invitation, background run transition) and starter-to-Floor45 progression with bounded persistent widgets. Define a screen-by-screen inventory of widgets and priority before styling. Evaluate which HUD elements can combine or appear only when relevant; count persistent controls, screen obstruction, route steps, wrong taps, controller focus steps, and actual comprehension. No universal pixel budget or human results yet.

Suggested next discussion: (1) global destinations and profile, (2) combat action strip and class/weapon switch, (3) encounter status and automation, (4) Atlas and activity selection, (5) multiplayer, (6) notification/inspection and screen behavior, (7) input/scaling and stress tests. Maintain one proposal rather than duplicate docs.
