# Launch scope and player journey

Status: owner-approved playability-first production principle (2026-12-02); proposed launch scope and sequence below. Public launch scope remains contingent on vertical-slice results; earlier P0/I target and 10/20 Floors are comparison candidates, not a promise. Exact content counts, pacing and optional feature decisions remain open. See [roadmap](DEVELOPMENT-ROADMAP.md).

## Production principle
Build entertaining, playable graybox gameplay before full visual polish. Use simple readable blockouts, temporary rigs/weapon meshes, placeholder sounds/VFX, functional UI and authored action timing. Motion, impact, enemy feedback, clear telegraphs and responsiveness are part of gameplay, not optional late polish. Never use visual completion as a proxy for gameplay quality. Replace assets behind stable data and presentation interfaces, not by rewriting combat rules. Owner wants this approach to accelerate development; no public release promise.

## Scope boundaries
| System | Internal prototype / vertical slice | Public launch working target | Later / unresolved |
|---|---|---|---|
| Character | One persistent profile, temporary character selection and basic customization | Two independent free saves per account, one active customizable character per save, presets, class identity | Race/origin mechanics undecided |
| Classes | Warrior and Cleric representative melee/support pair; Mage added to test elements | Five P0 + five PI disciplines, learn and retain ancestors; two classes/weapons | PII/III and hybrids, special disciplines |
| Combat | Core chains, three ordinary slots, auto movement, shared Energy, swapping, basic defensive stats, Armor and boss tells | All launch stats, skill/passive/talent effects, elemental reactions, supported active interventions | Full free-movement manual action RPG |
| Progression | Fast debug-only leveling, real earn/spend/save path | Permanent per-save Level/Prestige, separate Lineage Rank and Mastery; talent preview 15/access 20/first spend 21 working; see PROGRESSION.md | PII+ content; debug XP never ships |
| World | One reusable graybox arena, representative modular stages, dungeon template, boss and next-map gate | Modular Floors with flexible Chapter/Stage counts, dungeons and trials; measure one Floor before selecting launch count | Further regions and modes |
| Loot & economy | XP/Gold, equipable reward, skill-slot upgrade, test talent graph | Gear, reforge/recast, skills and companions, summon guarantees, resources, Base storage 8–48h working, passive gear-rate experiment | Advanced relics/Enhancements PII, awakened skills PIII |
| Companions | Temporary companion to validate independent attack and move hooks after main loop | Companions and customizable moves unlock at separate P0 milestones; mounts early PI | Mythic moves and other later systems |
| Co-op | Single-player first, then two clients through identical slice | Solo or duo ordinary adventure/dungeons (maximum two players total); guilds established direction | Exact guild/raid launch depth to decide; four-player raid working design |
| Presentation | Readable placeholders, functional mobile-sized HUD and obvious telegraphs | Cohesive art/animation/audio/UI, accessibility and performance | Cosmetic expansion |
| Live/optional | No real-money transactions in test fixtures | Transparent earned alternatives, purchase safety and current Roblox policy review before monetization | Direct PvP, trading, professions, housing not assumed launch features |

The prototype class selection is a recommendation only. Warrior + Cleric tests physical damage, blocking, Armor, healing, compatible Shield and nonshared Sword/Tome transitions; Mage tests magic/element mechanics once the resolver supports them. Starting loadout/unlock details are not locked by test fixtures.

## Player journey to design and validate
| Beat | Player experience | Evidence of readiness |
|---|---|---|
| First entry | Create/customize persistent character at level 0, choose foundation, receive guaranteed Core and functional kit; brief tutorial advances the player to level 1 | New profile is valid without paid purchases or external commands; tutorial completion advances the player to level 1 |
| First combat | Start auto-combat, see target selection, pursuit, Core chains and active skill use; collect loot | Auto clears approachable groups; player understands what is happening without stat knowledge |
| First improvement | Equip reward, level skill slot, see difference against same enemy | Improvement measurable, readable and saved |
| First build decision | Introduce second class/weapon and optional build editing midway P0 (candidate Character Level 40) | Both classes valid with two shared weapons; no mandatory complex optimization |
| Early talent progression | General talent unlock at 20, first earned TP at 21; choose native or universal; show free investment milestone track | Whole TP accounting, exact eligibility; no forced class-tree spending |
| First challenge | Tougher group/elite, armor and telegraphed enemy mechanic | Difference between stronger build and useful intervention observable |
| First dungeon | Clear modular dungeon encounters, defeat guardian, receive first-clear loot and unlock next map | Five-minute re-entry wait with productive outskirts farming; no paid success |
| Returning session | Save/rejoin; eligible Base production once, no new clears | No overlapping accrual or duplicate reward; understandable return summary |
| P0 completion | Complete a visible character progression goal; independent class rank/mastery/adventure/trial prerequisites | Promotion trial auto-clearable with sufficient power; no forced paid or manual gate |
| First Prestige | Permanent Character Prestige breakthrough, retain all levels and investments; class promotion is separate | No lost inventory/mastery/TP; inheritance preserved, no duplicate point grant, expansion unlock |
| Beyond first Prestige | Early mount, richer builds, co-op/optional guild activities and repeatable challenges | Long-term goals and appropriate rewards without forcing all systems on novice |

First session/day/week durations, exact milestones, region identity, Floor/Stage count and boss tuning remain independent validation tasks. Validate duration through instrumented play rather than treating test speed as launch pacing.

## Fun-first gates
Prototype is promising only if the player can tell why combat succeeds/fails, auto movement and switching feel continuous rather than waiting, upgrades produce perceptible improvements, a second build is worth trying, and a boss interaction creates a meaningful choice. Use repeated human Studio playtests plus traces; no subjective scores claimed before testing. Placeholders should be clear enough to evaluate these goals. Only then scale content and final presentation. See [first slice handoff](FIRST-PLAYABLE.md).


Current feature order and passive rules are in [FEATURE-UNLOCKS.md](FEATURE-UNLOCKS.md) and [PASSIVE-ECONOMY.md](PASSIVE-ECONOMY.md). Presentation and human testing gates: [PLAYER-FEEDBACK.md](PLAYER-FEEDBACK.md).
