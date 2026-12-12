# Summoning and collection guarantees

Status: reconciled working collection model, 2026-12-12. Selected for earned-only prototype and quantitative calibration, not live purchase approval. Evidence and reproducible model: [systems research](../research/external-review/systems.md#guarantee-one-thing-the-player-actually-wants), [economy.py](../research/external-review/economy.py). Prior category-specific rates and relic shard-only summon are retained in Git history and relevant reserve concepts, not parallel active rules.

## Four separate collections
Skills, Companions, Mounts and Relics each have an independent tier, rarity counter and focus debt. No equipment summons. One earned eligible ticket per draw. Preserve one-Orb denomination as a premium design concept, but no Orbs-to-random conversion, purchased Tickets, paid luck or indirect paid random acquisition in the initial prototype. Provide deterministic acquisition and free usable starting kits/companions/mounts at appropriate unlocks. Native rarity remains immutable for pool eligibility even if advanced tiers change. Native Mythic is future; Secret remains a separate exceptional acquisition.

## Working Legendary probability
Tier is determined by completed eligible draws in the collection before the current draw; tier changes do not reset misses or focus debt.

| Tier | Completed draws | Initial Legendary | Pull 39 Legendary |
|---|---:|---:|---:|
| I | 0 | 1% | 10% |
| II | 50 | 2% | 12% |
| III | 150 | 4% | 14% |
| IV | 300 | 7% | 17% |
| V | 500 | 10% | 20% |

For n=1..39 since last Legendary, interpolate linearly from initial to endpoint with (n-1)/38. Pull 40 is guaranteed Legendary. Reset only on an actual Legendary draw; direct acquisition, class selection, focus edit and compatible catalog migration do not consume debt. Lower-rarity distribution and any Rare+ guarantee are separate open calibration dependencies; do not copy the old 75/23/2 fixture as the final distribution. Handle empty eligible buckets before consent; disclose actual normalized odds. Future Mythic pity needs a settlement rule that preserves both guarantees before introduction.

## Protected focus and preferences
Select one eligible protected Legendary focus. Conditional on Legendary, assign 50% to that focus and distribute remaining 50% among eligible alternatives using a disclosed preference weighting. If none exist, focus gets 100%. Any nonfocus Legendary sets debt: the next Legendary is the current eligible focus, guaranteed. Debt persists through focus edits, tier and class scope changes within the pool. No changes mid-transaction or automatic consumption of another tender. Additional preferences must not dilute the protected 50% or spend the guarantee; exact extra slot/weight rules remain tuning. Fixed eligible focus is guaranteed within 80 draws from fresh pity; changing focus changes the item promised, not the debt. The former shared wishlist gave a three-item desired target a modeled 42.32% chance to miss after 80, so protect one target without removing the additional preferences concept.

## Collection-specific eligibility
- Skills: learned class and eligible native/ancestral/shared scope; functional Core and starter kit on acquisition. Compatible ordinary skills inherit without changing identity or advancement. Alternate native Core may be focused for that class, not inherited. Passive catalog eligibility and acquisition budget need definition. Show actual pool before drawing.
- Companions/Mounts: earned first usable selection, separate category counters, only released eligible species/generations. Retain innate identities, preview elemental/physical/magic move effects. Avoid multiplying required rarity and affinity RNG.
- Relics: full collectible draws use the same category guarantee; targeted identity shards and deterministic crafting remain earned alternative acquisition paths, not a mandatory shard-only summon. Dark Matter enhances relics and is distinct from identity shards. Final shard yields, selectors and crafting costs need calibration.
- Extra copies fund individual stars/advancement OR Stardust conversion, never both. Locked/favorite items protected; disassembly never destroys the learned skill. Preserve earned selectors and target shards. No mandatory premium acquisition.

## Income, presentation and transactions
Working baseline ~40 total daily draw equivalents across unlocked pools, not 40 per pool; test actual usable ticket allocation and choice concentration before setting duplicate costs. At 10 pulls/day per pool the 80-draw ceiling is eight days, tier V takes 50 days; at 40/day focused on one pool, two days and 13 days. Login and playtime rewards must avoid missed-day punishment; no premium currency/tickets from passive production. No live prices or final rates implied.
Use [PLAYER-FEEDBACK.md](PLAYER-FEEDBACK.md) for confirmation/reveal behavior. Display actual individual probabilities, pity and focus debt, cost and balance before committing; complete receipt after settlement, optional skip. Single draw first, sequential batch only after state/guarantee tests. Stop when selected target is achieved or budget exhausted. Never substitute Orbs for Tickets.
Server-authoritative RNG and versioned pool registry. Atomically commit authorized debit, outcome, pity/focus and inventory with idempotency ID. Retry returns original outcome; no reset, reroll or double award. Preserve guarantees through eligible catalog migration or deterministic equivalent. Paid-random routes require current official Roblox eligibility, actual odds, source provenance and trade restriction review: [delivery research](../research/external-review/delivery.md#policy-and-payment-gates). No paid-random route until those tests pass.

## Verification
The external model computes exact probability mass rather than player telemetry. Use it to verify distributions and focus ceiling, then implement shared resolver and tests for transitions, empty buckets, focus edits, refunds/retries, batches, locked pools, catalog migration and distinct currency provenance. Legacy summon-reference-v1.json, companion and mount probability examples are historical comparisons; migrate affected fixtures before runtime. No calibrated lower-rarity, acquisition-income or star-cost balance claimed.
