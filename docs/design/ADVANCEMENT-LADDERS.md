# Advancement ladders and material economy

Historical arithmetic tables below are comparison inputs where they conflict with [ITEMIZATION.md](ITEMIZATION.md), [RELICS.md](RELICS.md), [SUMMONING.md](SUMMONING.md) or current shared skill-slot ownership. Recompute before treating as acceptance fixtures.

Status: proposed numerical design, 2026-12-02. Owner confirms rarity-based gear dismantling for Ore and Advancement Ore, relic Dark Matter refinement, + upgrades and offline equipment 2/hour. Values in this document are candidate tuning, not owner-approved caps or measured economy. Preserve the approved active skill rarity multipliers, character/lineage progression and existing PII relic/equipment Enhancement scope. This extends PASSIVE-ECONOMY.md and REWARD-ECONOMY.md.

## Equipment slot development
Proposed persistent rank +0 to +10 in P0 content window, +20 in PI, +30 in PII, +40 in PIII. Higher caps unlock through permanent character/content milestones, not a requirement to prestige a particular lineage; exact milestone mapping remains open. All equipment slot ranks independent; weapon position 1/2 retains its own rank on equipment replacement/class swap. Actual accessory slot count remains open. Rank r adds 2% * r of equipped item's eligible base primary attribute only, additive and not compounded, with normal 100%/50% weapon contributions applied to the final item contribution. Does not multiply secondary lines, set effects, unrelated character stats or weapon skill coefficients. Reforge/Recast and item-specific PII Enhancements remain separate. Candidate r->r+1: Gold=40+20*r; Ore=3+2*r; Advancement Ore=(r+1) when divisible by 5, else 0. All deterministic, no upgrade failure, no downgrade. Do not make maxing all slots a hard adventure requirement. Preview exact delta and costs; reject insufficient balances and locked cap with no charge.
| Target rank from +0 | Total Gold | Ore | Advancement Ore | Primary bonus |
|---|---:|---:|---:|---:|
| +5 | 400 | 35 | 5 | 10% |
| +10 | 1300 | 120 | 15 | 20% |
| +20 | 4600 | 440 | 50 | 40% |
| +30 | 9900 | 960 | 105 | 60% |
| +40 | 17200 | 1680 | 180 | 80% |

## Dismantling yields
Proposed rarity-only base values (not tied to item level in first prototype):
| Rarity | Ore | Advancement Ore |
|---|---:|---:|
| Common | 2 | 1 |
| Uncommon | 4 | 1 |
| Rare | 6 | 2 |
| Epic | 10 | 3 |
| Legendary | 16 | 5 |
| Mythic | 24 | 8 |
| Secret | 40 | 12 |
No free material yield from granted temporary/dev items or item creation/refund loops. Keep item rarity/level restrictions for drops and crafting, protect equipped/locked/favorite/preset-referenced items, deterministic preview and idempotent dismantle transaction, no repeated claims. Candidate no direct return of slot investment (slot is not consumed). Reforge/Recast material separate; its sources and recipes unresolved. Review level-based yield bands if weaker stages become dominant salvage farms, without making old gear useless.
At previous illustrative ordinary conditional rarity weights, mean 4.0976 Ore and 1.3864 Advancement Ore per dismantled piece. Eight-hour offline 16 pieces means expected 65.5616/22.1824 if same rarity distribution and all dismantled; no claim offline pool is finalized or that these are guaranteed. At synthetic online 18 kills/min and 6% drop chance, 64.8 pieces/hour and 265.52448/89.83872 expected Ore/Advancement Ore if every piece dismantled. This is an upper-bound salvage scenario for that assumed throughput, not a guaranteed income rate. Nine-slot reference +10 costs 1080 Ore, 135 Advancement Ore, 11700 Gold; accessory count not finalized. Review scarcity, competing sinks, and gear kept/equipped, actual loot pools, dungeon reward efficiency, low-stage exploit and progression before tuning.

## Relic development
Relics planned PII shared-system pacing, unique authored mechanics available at +0, not copies of gear stat lines. Candidate +15 initial cap, later +20 extension optional. Rank I/II/III Dark Matter combine upward at 4:1 (current working rule; old numeric tables remain comparisons); rank IV only if +20 content added. One material family with rank metadata, not separate wallets/currencies. Combine deterministic integer units, bulk preview, no reverse conversion by default. 
| Relic upgrade target | Required Dark Matter grade | Cost per successive step |
|---|---|---|
| +1 through +5 | I | 2,3,4,5,6 |
| +6 through +10 | II | 2,3,4,5,6 |
| +11 through +15 | III | 2,3,4,5,6 |
| +16 through +20 (future) | IV | 2,3,4,5,6 |
Cumulative rank-I equivalent from +0: +5=20, +10=80, +15=260, +20=800. These assume only rank-I production and all refining; actual higher-grade drops or new facility rates can relieve later costs. Threefold grade jump and overall cap must be reviewed with actual farming and passive production rates, not adopted as perpetual exponentially scaling requirements. Gold cost, relic dismantle yields, shard summoning, pool odds, relic count/slots and acquisition details remain open; no implied relic rarity ladder. Candidate per + rank adds 4% of designated scalable effect coefficient, not every stat/property; at +15 1.60x its +0 coefficient. Unique triggers, extra proc count, cooldown reduction, effect duration, target count and activation conditions remain explicitly authored and bounded, not automatically scaled. No requirement to max relic to access its basic identity. Example only: a relic with a 10% designated bonus becomes 16% at +15, not +70 percentage points. Relic duplicates/dismantling material return must be below crafted acquisition/refinement value on any reversible loop; consumed relic's upgrade refund remains open; no automatic destruction of last learned/locked/equipped relic.

## Skill advancement
Existing ordinary active native/current tier coefficient table unchanged: Normal N/R/L 1/1.25/1.5; Rare R/L 1.4/1.75; Legendary L 2. Separate slot levels, individual stars and tier. Candidate 5 stars per current tier; each star adds 2% of tier coefficient, so at 5 stars factor 1.10. Max stars required before tier advance; consumes stated tier-up shards and resets current-tier stars to zero while retaining learned identity, native rarity, slot investment, compatibility and unlocked higher tier; do not reset entire skill. No downgrade; Legendary max is five stars pending future awakening. Star/rarity applies only to scalable designated active coefficients. Core and passive advancement separate (no blanket ordinary active multipliers). 
| Current tier | successive star costs (1–5) | total stars | tier-up cost |
|---|---|---:|---:|
| Normal | 5/5/10/10/15 | 45 | 20 |
| Rare | 10/10/20/20/30 | 90 | 40 |
| Legendary | 15/15/30/30/45 | 135 | max |
Costs in skill shard equivalents, proposal. Native Normal to max Legendary=330, native Rare=265, native Legendary=135. Candidate duplicate conversion to targeted same-skill shard credit 10/20/30 according to native rarity, not current tier; generic earnable Skill Shards can cover missing credit for selected skill. First acquired copy learns skill; only spare copies eligible. Optional dismantle spare for Stardust instead, mutually exclusive with targeted shard credit (exact Stardust exchange rates unresolved); no learned-skill deletion or double payout. No item-specific new wallet per skill exposed to player by default; targeted credit recorded as per-skill progression field, shared general shard inventory. No exact summon probabilities, pity thresholds or shard income approved. Do not require multiples of identical Legendary duplicates for entire advancement; earnable generic shard routes necessary. 
Ordinary slot levels candidate remain 1+2.5% scaling per level beyond 1 (factor 1+.025*(s-1)); cost to s+1 = 30+10*(s-1) Gold and 10+5*(s-1) Skill XP. Selected three shared persistent ordinary active position tracks across both loadouts; secondary effective level max(1,shared level−2) is a comparison candidate, not a finalized penalty. Class reassignment and inherited skills keep slot level. Identical skill ID retains shared cooldown, individual stars/tier stored once; swapping loadout position changes effective slot contribution, not duplication. Core/passive slot ownership and cost separate and unresolved. Proposed cap 10/20/30/40 by corresponding P0/PI/PII/PIII windows; exact permanent unlock thresholds remain open. Level 1->10 per slot costs 630 Gold and 270 Skill XP, 3 shared tracks 1890 Coins/810 Skill XP. At synthetic 36 Skill XP/10min expected, three shared tracks would take 225 minutes ignoring other sources or downtime; do not require all maxed for progression. Tune first-clear/quest/material income and slot cap if this bottleneck conflicts with multiclass accessibility.

## Other systems and production
Wood/Stone develop base facilities; actual facility roster, rates, costs, storage and offline capacity open. Do not force the exact equipment/relic ladder onto companions/mounts or guild development. Companion XP, companion moves, evolution/ascension, mount-specific development remain distinct. Reuse deterministic upgrade/dismantle/refine transaction infrastructure, not necessarily the same material grade or five-star ladder. Guild resources remain separate. No numerical companion, mount or base ladder approved here.

## Implementation checks
See fixtures/advancement-reference-v1.json: standalone arithmetic and acceptance cases, not Luau/Studio execution. Use integer material balances, fixed-point stats/shard credit, transaction IDs, atomic or recoverable persist of debit and upgrade/dismantle result, server authorization and preview version checks. Protect last learned skill and occupied equipment, no double payout, no premature advancement, no duplicated inherited skill advancement, no hidden rarity/compatibility changes. Test cost curves and time-to-upgrade against measured online/offline and production rates before accepting as launch values. 

Candidate companion contract (2026-12-05): [COMPANIONS.md](COMPANIONS.md) proposes one shared active companion, species archetypes, one customizable move slot, generation level ceilings, evolution and donor ascension, rarity distribution/pity, and expedition rules. Exact feature unlock order, species catalog, costs, rarity balance and runtime behavior remain under review. Existing duplicate-to-shard proposal retained. See [companion-reference-v1.json](fixtures/companion-reference-v1.json) for nine checked arithmetic cases and unexecuted acceptance scenarios.
