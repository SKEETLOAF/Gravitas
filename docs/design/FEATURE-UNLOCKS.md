# Character Level feature-unlock roadmap

Status: owner review proposal, 2026-12-02. Owner explicitly supersedes companions-from-start and wants multiclassing midway through initial P0. Proposed concrete thresholds below are not all approved. Retain canonical talent system unlock at Character Level 20 and first lineage TP at eligible lineage level 21 as currently documented. Shared feature unlocks are permanent character-wide, not reset by independent lineage Prestige. Existing promotion/class-mastery/guild/content prerequisites remain distinct. No minimum Character Level gates for adventure milestone or boss challenges. Most shared feature systems may also have authored stage-clear requirements; exact stage IDs depend on stage difficulty mapping and are not yet assigned. Do not silently convert reference levels into stage-entry locks.

## Initial onboarding and P0
| Character Level | New feature | Unlock behavior |
|---|---|---|
| 0 | Character creation, foundation selection, tutorial | Functional starter Core, actives, class passive/trait per existing rules, primary weapon and starter gear. No companion, no secondary class. Tutorial ends at level 1 once. |
| 1 | Adventure, equipment, auto-combat, live duo and borrowed partners | Stage progression, farming modes, ratings, ordinary loot, basic inventory/equip and party assistance. Duo available early because ordinary content assumes two participants. |
| 5 | Skill collection/development | Class-focus summons and guaranteed paths, Skill XP slot upgrades, stars and tier-up eligibility. Starter kit already usable before this. |
| 8 | Equipment development | Persistent equipment slot upgrades, rarity-based Ore/Advancement Ore dismantling, item lock/filter safety. Accrued items retained before unlock. |
| 10 | Personal base / passive production | Wood/Stone facility development and initially authorized resource production, online and offline; no relic production before relic system access. |
| 15 | Companions | Select/acquire first usable companion, companion summons, basic independent attacks and Companion XP; no dependency on random paid draw. Companion generations and exact acquisition open. Custom moves later. |
| 20 | Talents | Native/ancestral and universal tree access, legal unrelated tree premiums. First TP at eligible P0 lineage level 21; no TP from account-level unlock itself. |
| 25 | Reforge and Recast | Secondary identity and value improvement with explicit costs/ranges/lock safety. |
| 30 | Customizable companion moves | Obtain and equip ordinary companion moves; move count and rarity rules open. |
| 40 | Multiclassing and specialization | Unlock secondary class/weapon and second class loadout, swap and equip legal same-class specialization or distinct learned class. Proposed one guaranteed foundation choice and compatible starter weapon; no paid random dependency. Teach shared HP/Energy/CD, 100/50 class/weapon contribution, swap and Impulse. |
| 55 | Companion expeditions | Dispatch eligible unused companions for resources without removing active companion. Exact slot/duration/reward and companion availability design open. |
No fabricated feature at levels 60/80. Ordinary rewards, mastery, stage progression and build development continue. At lineage P0 level 80, promotion eligibility still requires mastery/adventure/trial; Character Level 80 alone does not grant class promotion. Titles and Style Score earned via eligible ownership/milestones, no additional gate proposed. Basic quests and achievement tracking from onboarding; offline rewards available after first eligible cleared farm stage (10% unboosted XP, 2 equipment/hour, 24h cap). Guild membership available after onboarding candidate; guild feature unlocks depend on guild levels and management, not personal Character Level. Dungeons unlock through ordered stage clears, raids and optional modes require separate authored content eligibility, not invented level gates. Class Traits develop via Class Mastery and Ascension items. 

## Later shared-system windows
Character Level anchors below are rough baseline equivalents of continuous lineage boundaries (P0 end R80, PI end R199, PII end R348, PIII end R497); independent account and lineage XP means they do not necessarily coincide. Class evolution and hybrid acquisition never happen solely from reaching these account levels. Universal talent sections follow baseline XP-equivalent boundaries (approximately 80/199/348 pending calibration); class tree extensions follow respective lineage promotions. Gear/ordinary active-slot upgrade cap expansions remain candidate +10/+20/+30/+40 at appropriate released system milestones, not locked by character Prestige.
| Character Level candidate | Shared feature | Window |
|---|---|---|
| 85 | Mount acquisition and development, universal one-skill mounts | Very early PI |
| 200 | Relic acquisition, Dark Matter refinement, relic passive production | PII |
| 215 | Companion Ascension / generation preservation | PII, previously tentative |
| 230 | Item-specific Equipment Enhancements (distinct from persistent slot upgrades and P0 reforge) | PII |
| 250 | Mythic Moves for eligible evolved companions | PII |
| 350 | Mount equipment | PIII |
| 375 | Awakened skills | PIII |
No invented new systems to fill PI or other gaps. Regional maps, harder content, class evolution, gear/skill upgrades, talent sections and eligible companion generations sustain progression. Ordinary PIII classes and initial five-hybrid batch retain release and class-specific requirements; hybrid requires parent lineages reaching PII and trial, not a new arbitrary account level. Authority and Stellar Path-like concepts remain deferred without exact milestone; no automatic progression commitment beyond existing scope.
 
## Shared skill-slot clarification
Owner suggested sharing skill-slot levels across primary and secondary classes rather than six separately upgraded tracks. Candidate: three permanent ordinary active slot levels (one per position) with secondary effective level max(1, shared level - 2); primary uses full level. Penalty follows assigned loadout, not active class; specialization and inherited skill identity keep individual stars/tier and shared cooldown. This is the preferred revision to prior six-track proposal, pending owner approval of exact penalty and whether Core/passive slots use analogous policy. Level1->10 cost candidate 630 Gold/270 Skill XP per track; all three 1890 Gold/810 Skill XP, not six-track totals. No skill-star or native rarity change.

## Implementation and UX
Author feature ID, permanent Character Level threshold, optional prerequisite clear ID, release availability, relevant tutorial/task, granted starter resources, feature flag and idempotent completion record. Never impose account-level requirement on advancing adventure stages; gate feature access only, not core progression. Show upcoming feature and requirement in milestone UI; feature-specific materials either begin dropping at unlock or are explicitly stored safely for future unlock, decision per source. Persist unlock once, no relock on class swap, prestige or earlier map travel. Ensure fresh tutorial and first-playable test use no companion or secondary class unless explicit dev fixture override, never ship debug unlock. Use representative early stage rewards to tune time to feature access; actual XP rate and stage reference curve remain candidate. Exact level thresholds except existing talent rule, stage clear IDs, quest requirements, guild entry and shared skill penalty pending owner review. 
