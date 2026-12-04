# Economy and currencies
Updated 2026-11-26. Core currency names and compact resource direction approved; exact prices and rates open.

## Core wallet
| Currency | Purpose |
| --- | --- |
| Gold | Ordinary upgrades, crafting, purchases and ascension costs |
| Orbs | Premium currency for summons, cosmetics and conveniences |
| Stardust | Exchange currency from disassembling unwanted summons, including before max rank |
Orbs earnable through gameplay as well as purchasable (recommended). Paid acceleration allowed; free players must have realistically attainable equivalent power and guaranteed acquisition routes.

## Tickets and materials
Earnable Skill, Companion, Mount and Cosmetic Summon Tickets. Event-specific tickets/currencies may exist where useful, not for every event. Orbs as summon alternative recommended; exact costs and pool eligibility open.
Keep resource families general and reusable rather than creating a separate material for each class, region, item or tier.
| Resource family | Purpose |
| --- | --- |
| Skill XP | Skill-slot level development (investment retained when equipped skills change) |
| Companion XP | Ordinary companion development |
| Ascension items | Class Trait upgrades, companion generation advancement and other compatible ascension uses if designed |
| Shards | Star-rank upgrades alongside duplicates |
| Reforge material | Future attribute/value rerolls |
| Ore | Ordinary equipment development; earned through dismantling gear |
| Advancement Ore | Equipment advancement; rarity-based dismantle yields |
| Dark Matter (working name) | Relic development; paced for Prestige II |
| Wood and Stone (working names) | Player base development |
| Guild resources (names TBD) | Guild progression; sourced primarily from guild activities, donations and guild systems |
Mount upgrades use existing shared resources where practical; exact XP or material assignment open. Universal versus category-specific shard eligibility, duplicate-to-shard conversion and material naming remain open. Harder upgrades primarily require greater quantities or a rarer grade of the same resource family. Add a distinct family only for a meaningful mechanical purpose. Do not introduce separate regional/dungeon currencies by default.

## Sources and sinks
- Online adventure: Gold, XP, equipment and relevant materials. Offline: XP at 10% of normal unboosted eligible farming rate; Gold/material efficiency separately tunable (50% candidate); 24-hour cap, 2 equipment/hour.
- Dungeon mobs and bosses: equipment and useful shared materials; targeted set acquisition through earned rewards/crafting is a candidate. Boss-only 10-minute respawn, optional Robux skip; earned skip tokens recommended.
- First clears, promotions, quests, events and recurring activities: tickets, Orbs and shared resources as appropriate.
- Dismantle unwanted equipment for Ore and Advancement Ore according to rarity; disassemble eligible unwanted summons for Stardust. Stardust exchange offers selected rewards, shards or selectors as appropriate; exact catalog open.
- Normal upgrades should not require premium currency. Preserve slot enhancement investment, companion ascension donor mechanics, and ordinary skill/companion development. See [Itemization](ITEMIZATION.md) and [Skills](SKILLS-AND-COLLECTION.md).

## Economy guardrails
Transparent odds and costs, multiple pity levels and guaranteed acquisition alternatives; no automatic premium spending. Free players can attain equivalent power; small permanent Style Score milestone bonuses from cosmetic collection should be attainable without paying; no individual cosmetic stat or set bonuses. Rarity affects score progress, not equipped appearance power. Paid random rewards require applicable Roblox disclosure/eligibility checks; validate current policy before implementation. Trading, gifting, marketplace and item restrictions remain open for multiplayer design. No exact costs, grades, earning rates, pity thresholds, prices or economy simulation approved.

Owner-approved duo progression refinement (2026-12-02): [DUO-PROGRESSION.md](DUO-PROGRESSION.md) defines permanent stage ratings up to 3 stars (+25% stage farming XP), +10% eligible live-duo XP, additive stacking (maximum +35% from these two), synchronized eligible live partner clears, and preset or real-player borrowed AI partners at the individual stage's recommended starter strength. Borrowed AI does not earn the live bonus. No minimum Character Level gates at major map milestones; preserve ordered clear prerequisites and unrelated system/class unlock requirements. Default ratings are 3/2/1 stars by 30/60/90 seconds respectively; boss challenges time out at 90 seconds. Ordinary stages are balanced for two participants. Intermediate XP bonuses, snapshot normalization and co-op edge cases remain proposed.

Proposed economy reference (2026-12-02): [REWARD-ECONOMY.md](REWARD-ECONOMY.md) and [economy-reference-v1.json](fixtures/economy-reference-v1.json) specify candidate individual kill rewards, conditional equipment odds, persistent slot costs, reforge/recast, collection guarantees and offline accounting. Fourteen standalone arithmetic comparisons passed; final values, acquisition rules and measured economy balance pending. This does not authorize live monetization or change previously approved mechanics.

Owner resource direction (2026-12-02): reserve a relic upgrade material (working name Dark Matter) and player base upgrade materials (working names Wood and Stone). Exact names, sources, base functions, recipes and relic progression remain open. Guild resources primarily come from guild activities, donations and guild-specific systems, not ordinary adventure farming by default; separate personal/guild-owned ledgers and spending permissions require guild contract. No new guild currencies or base mechanics finalized by this note.

Owner refinement (2026-12-02): [PASSIVE-ECONOMY.md](PASSIVE-ECONOMY.md) supersedes all prior no-offline-equipment rules: 2 equipment/hour within 24h cap; XP still 10% unboosted. Gear dismantling yields rarity-based Ore and Advancement Ore; relic materials from relic/shard summons, farming, per-minute passive generation and dismantling, with combinable higher ranks of Dark Matter for higher + upgrades. Candidate revised XP curve improves later reward scaling; passive base facility details, exact yields, refinement ratios and extending pattern to skills/other systems remain open. See new [arithmetic reference](fixtures/passive-economy-v1.json).

Candidate advancement reference (2026-12-02): [ADVANCEMENT-LADDERS.md](ADVANCEMENT-LADDERS.md) and [advancement-reference-v1.json](fixtures/advancement-reference-v1.json) propose persistent gear slot caps +10/+20/+30/+40 by content window, rarity-based Ore/Advancement Ore dismantle yields and fifth-rank milestones; initial relic +15 with 3:1 Dark Matter refinement; five skill stars per tier, shard costs, mutually exclusive spare-copy credit or Stardust, and character-wide ordinary active slot-position investment. These are proposals, not finalized caps, costs or gameplay balance; existing owner-approved rules take precedence. 34 standalone arithmetic comparisons passed; no runtime tests. Companion/mount/base ladders and exact relic yields, shard income and summon guarantees remain open.

Candidate summon design (2026-12-04): [Summoning and collection guarantees](SUMMONING.md) proposes class-focused skill pools, 75/23/2 base rates, Rare+ guarantee at 10, Legendary soft pity at 26 and hard pity at 40, selected Legendary guarantee after one off-target result; companion/mount top-rarity candidate 31/50 and distinct deterministic relic shard path. Rates, eligible catalogs, free ticket income and selector prices remain proposals, not approved live balance. Earned acquisition and current Roblox paid-random eligibility/disclosure requirements take precedence; no live monetization authorized. See summon-reference-v1.json for exact probability calculations.
