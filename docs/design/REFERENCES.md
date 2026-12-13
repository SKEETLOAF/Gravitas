# TOAT — design and production references

These references define study priorities, not imported mechanics, assets or lore. Use the current canonical specs when references conflict. The lead references are owner-selected; the hierarchy below is an integration aid. The three core idle RPG references should be understood before designing new systems. Owner preference (2026-12-13): Go Go Muffin is the primary automated movement reference; AFK Dungeon remains the continuous moving hack-and-slash cadence reference. Inspect actual movement footage before selecting implementation details. Existing [external research](../research/external-review/README.md) contains tested hypotheses; do not repeat its broad research unnecessarily.

## Visual production companion
[Visual and media board](../references/VISUAL-BOARD.md) contains source-linked screenshots, developer art breakdowns, gameplay and VFX media, Roblox reference rigs and greybox-to-polish samples. Owner visual target: anime-stylized Roblox with semi-realistic materials/lighting and restrained cel-like shading, avoiding toy/plastic and hyperreal looks, with owner-confirmed R6 player characters and block-based silhouettes. The four owner-supplied character images are described at the top of the visual board; AAA references inform shading and materials, not player proportions. Study it alongside the gameplay references; final art still follows playability-first gates.

## Primary identity references (read first)

| Reference | What to study for TOAT | Boundary |
|---|---|---|
| [AFK Dungeon](https://apps.apple.com/us/app/afk-dungeon-idle-action-rpg/id1554265852) · [guide](https://afkdungeon.com/the-complete-beginners-guide-to-afk-dungeon/) | Continuous moving hack-and-slash loop, rapid attacks, farming, visible drops, boss escalation and uninterrupted auto-combat. Go Go Muffin takes precedence for automated movement behavior. | Do not replace real movement with static or turn-based combat. |
| [Sword x Staff](https://www.prydwen.gg/sword-x-staff/guides/beginner-guide) · [class roles](https://www.prydwen.gg/sword-x-staff/guides/classes-and-roles) · [collection](https://www.prydwen.gg/sword-x-staff/guides/gacha-system) | Single-character progression, primary class identity, skill-slot development, passive production, companion/relic collections, builds, cosmetic collection and player return loop. | TOAT has flexible secondary classes, hybrids, active intervention and independent Character Prestige. No copied class restrictions, paid requirements or rates. |
| [Go Go Muffin](https://boarhat.gg/games/go-go-muffin/guide/beginner-guide/) · [class changes](https://boarhat.gg/games/go-go-muffin/guide/cc1-guide/) · [encounters](https://boarhat.gg/games/go-go-muffin/guide/cc2-guide/) · [presets](https://boarhat.gg/games/go-go-muffin/guide/game-mode/) | Primary automated movement reference; class development, talent presentation, gear and slot growth, companions/mounts, approachable role-based co-op, readable boss interactions, layered progression. | No forced attendance, hard power creep or copying the exact class-change/collection curve. |

## Combat feel and visual motion

- [Wuthering Waves official combat dev talk](https://www.youtube.com/watch?v=ihUSAGACil8): fluid transitions, impact, readable action, swap payoff, expressive skill animation and future manual play. Adapt to one avatar changing disciplines, not a three-character team.
- [Phantom Blade Zero developer overview](https://blog.playstation.com/2026/08/17/phantom-blade-zero-state-of-play-dives-deep-into-combat-and-the-wulin-world/) and [boss weapons](https://blog.playstation.com/2026/10/28/phantom-blade-zero-how-boss-weapons-transform-combat-and-exploration/): aggressive choreography, weapon-specific rhythm, interruptions, attack continuity and strong boss identity. Scale animation, camera and effects to readable Roblox combat and mobile performance, not AAA fidelity requirements.
- Dragon Ball: Sparking! ZERO and Dragon Ball FighterZ: pursuit, re-engagement, basic-chain and skill extensions. No wholesale arena-fighter control scheme.
- Nioh 2 / Granblue Fantasy: Relink / Dragon's Dogma 2: supplementary weapon and role differentiation; not core requirements.

## System-specific references

| System | Study targets |
|---|---|
| Talent/build depth | Diablo IV, Torchlight: Infinite, Last Epoch; transformative skill effects, synergy, meaningful path and respec choices. |
| Automated action and farming | Black Desert Mobile, AFK Arena, IdleOn; varied long-term loops, accumulation and specialization. |
| Party progression | Ulala: Idle Adventure, Go Go Muffin; readable team contributions and prepared builds. FFXIV Duty Support as supplementary borrowed-assistance precedent. |
| Roblox usability | Anime Crusaders X: owner-selected built-in Wiki/Index and native macro workflow, relevant to TOAT's Codex and automation. [Community macro guide](https://anime-crusaders-x.wiki/macro/) is a lead, not verification of the actual in-game interface. Inspect game directly or obtain owner screenshots before mimicking interactions. |
| Power fantasy | Blade & Shield Girl, The War of Genesis (exact installment open); progression feedback and skill spectacle. |
| Roblox comparables | Incremental RPG, Swordburst 3; discovery positioning, expectations and distinguishing TOAT from other idle/tower games. |

## Tower and story inspiration (not canon)
- [Pick Me Up, Infinite Gacha](https://tapas.io/series/pick-me-up/info): varied Floor objectives, encounters that demand understanding and preparation, landmark victories, larger mysteries. Never replace the persistent player with expendable roster heroes.
- [I'm the Max-Level Newbie / Solo Max-Level Newbie](https://us.webtoons.com/en/action/im-the-max-level-newbie/list?title_no=3915): Tower discovery, hidden mechanics, rewards and distinct scenarios.
- [The World After the Fall](https://www.webtoons.com/en/action/the-world-after-the-fall/list?title_no=4011): long-term mysteries and inspiration for possible post-Tower progression.
- Walking with Death: Start From Murloc Dungeons: owner-selected dungeon/worldbuilding study; exact scene references and licensed English source remain unverified.

Preserve TOAT's own universe, the intentional mysteries around [ Drive ] - [ Derivative ], and Floor 50 as the main ascent's culmination, Floor 100 as pinnacle. Do not infer a shared cosmology or import source plots. No final art style has been selected; use these references for functional motion, readable UI, atmosphere and content briefs, not copied character designs or ripped assets. Follow [asset customization standards](ASSET-CUSTOMIZATION.md).

## Reference review method
For each relevant task, inspect the actual mechanic/footage or reliable guide, extract its player-facing purpose, compare with TOAT's constraints, record adaptation and what not to import. Verify current facts if they affect decisions. Label owner reference, secondary research and speculative adaptation. Do not claim first-hand play or viewing unless actually performed. Prefer a few useful examples per task rather than summarizing every game. Use [external review](../research/external-review/README.md) for cited research and standalone models.

## Reference resources
- Go Go Muffin: level-linked stat/skill-modifying resettable talents https://boarhat.gg/games/go-go-muffin/guide/beginner-guide/ ; separate class change skill summon banners https://boarhat.gg/games/go-go-muffin/guide/cc1-guide/
- Diablo IV April 2026 skill tree rework: https://news.xbox.com/en-us/2026/04/22/diablo-4-skill-tree-overhaul/ ; passive node removal https://news.blizzard.com/en-gb/article/24267729/prepare-for-the-reckoning-lord-of-hatred-draws-near
- Last Epoch mastery passive access: https://support.lastepoch.com/hc/en-us/articles/46363282865435-Can-I-spend-Passive-points-in-the-Mastery-trees
- Torchlight: Infinite talent panels and Hero Traits: https://tlidb.com/en/Basic_Rules
- Black Desert Mobile Transcendence rework: https://www.world.blackdesertm.com/Ocean/News/Detail?boardNo=4521
- Torchlight: Infinite: https://torchlight.xd.com/
- Black Desert Mobile: https://www.world.blackdesertm.com/
- Roblox paid random items: https://create.roblox.com/docs/production/monetization/paid-random-items
- Roblox PolicyService: https://create.roblox.com/docs/reference/engine/classes/PolicyService

These links are reference starting points, not a completed research audit.

- Go Go Muffin Stellar Path reference: https://boarhat.gg/games/go-go-muffin/guide/stellar-path/ (verified 2026-11-26; class-independent Paths, Authority modifiers and Ascension equipment; CC3 unlock). Secondary cross-reference: https://muffincompass.com/stellar-path. Adapt purpose, not a required copy of mechanics.

- Sword x Staff (owner-selected): official Google Play description, updated Nov 24, 2026: https://play.google.com/store/apps/details?hl=en-US&id=com.zjcs.android.us ; official launch announcement https://swordxstaff.boltray.com/news/200. Publisher describes explorable regions, idle resources, flexible class/skill sequencing and automated repositioning/pursuit. Study actual gameplay before adopting particular mechanics; no claim that the game implements TOAT's proposed clash QTEs.

## Encounter and preparation study (2026-11-27)
Research references, not approved new mechanics:
- Go Go Muffin CC2 Rifts and dragon encounters: https://boarhat.gg/games/go-go-muffin/guide/cc2-guide/ — Pulse of the Sand Abyss has destructible horns that reset a boss power meter; Lumberyard Ablaze has clickable cleansing fruit; Battle of the Construct Factory has lingering targeted hazards and tank-directed attacks; Calamity Breaker Dragon requires specific numbers of players in marked zones. Useful reference for TOAT's approved active encounter categories.
- Go Go Muffin mode presets: https://boarhat.gg/games/go-go-muffin/guide/game-mode/ ; more role/interrupt/positioning examples: https://boarhat.gg/games/go-go-muffin/guide/cc3-guide/ .
- Sword x Staff: https://www.prydwen.gg/sword-x-staff/guides/beginner-guide — guide updated July 22, 2026 describes fully automated PvE/PvP fights with no direct manual character control. Distinguish automated movement from player-controlled movement. https://www.prydwen.gg/sword-x-staff/guides/classes-and-roles describes solo-capable roles and separate skill/charm/pet loadouts; https://www.prydwen.gg/sword-x-staff/guides/daily-dungeons describes node choices, completion-based ranks and dungeon rewards. Study activity-specific presets, route choice and performance rewards; these are proposals, not new TOAT requirements. Avoid importing mandatory daily attempt limits or full-auto-only combat.

Owner-approved adaptation direction: designated combat-zone repositioning for semi-idle boss/raid encounters (Go Go Muffin reference); reserve direct free movement for the later action-RPG alternative. Retain automated battlefield movement and pursuit. Owner welcomes collaborative development of the other encounter/preparation references; specific implementations remain proposals until individually agreed.

- Owner-selected Sword x Staff inspiration for cosmetic Style Score: adapt a rarity-weighted collection progression bar with appearance-independent milestone benefits. Community database https://www.purrwikimania.com/cosmetics (checked 2026-11-27) reports wardrobe Style point values by rarity: Common 20, Rare 40, Epic 70, Legendary 100, Mythic 250, Divine 400, Immortal 800. Original Style Level thresholds were not verified. Current TOAT rarity mapping, points and capped rank benefit are defined in ITEMIZATION.md; do not import the reference's exact values.
