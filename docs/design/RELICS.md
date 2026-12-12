# Relics — capacity, synergies and development

Status: selected independent design baseline, 2026-12-12. No dependency on any existing game implementation. Preserve the owner's budget-building concept rather than convert Relics into ordinary gear slots. [Research stress case](../research/external-review/systems.md#growth-and-power-counterexamples).

## Equipment rules
Each unique Relic has an immutable ID, native rarity, optional element, base attributes, authored effect, enhancement rank and individual advancement state. Only equipped Relics grant ordinary combat effects. Small permanent ownership/development milestones, if used, are separate and capped; no duplicate ownership stacking. One of each Relic ID equipped, one Secret maximum as working limit. No arbitrary equipped-count cap beyond capacity. Full Relic acquisition and deterministic shards use [SUMMONING.md](SUMMONING.md).
| Rarity | Cost |
|---|---:|
| Normal | 1 |
| Rare | 2 |
| Legendary | 3 |
| Mythic (future) | 4 |
| Secret | 5 |

Start with capacity 6. Character Prestige +1; talent capacity bonuses earned through applicable nodes (long-term +9 is a stress input, not a grant). Let C be actual capacity, usable budget B=min(C,12), overflow X=max(0,C-12). For each distinct non-None element represented by at least two equipped Relics, discount the most expensive eligible matching Relic by 1 (tie by stable ID), never below 1. Each Relic belongs to at most one element group; Secret may participate. Legal when discounted total cost <= B. No discounts from None; no class-specific synergy. Do not count unused capacity or discounts as overflow. Family and Companion synergies remain reserve until elemental combinations work.

## Overflow output
Select bounded incremental curve M=1+X/(X+6), compared against original M=1+0.2X. This preserves the reward for capacity after the hard equipment ceiling without turning high-Prestige Relics into the sole dominant system (at X=24 original 5.8×, bounded 1.8×). First point gives ~14.29%; later marginal value declines. Apply only to explicitly eligible numeric payloads, once. No amplification of proc count, activation odds, cooldown, duration, permanent milestones, flat guaranteed effects or hard immunity bypass. Re-evaluate late capacity nodes if their marginal value is negligible. Expose exact next-point gain; reconsider curve if meaningful capacity choices become dead. Do not raise Relic count cap as a hidden overflow reward.

## Development
Dark Matter enhances Relic ranks; initial +15 comparison cap, further ranks gated by available content. Four-to-one adjacent material refinement (unified graded material rule), not the old three-to-one example. Duplicates or identity shards and eligible graded Stardust advance individual tiers/stars, one copy consumed only once. Native rarity and cost remain fixed during numeric advancement until a separately authored evolution explicitly changes them; preview capacity before applying. Permanent minor milestones at every third rank and major fifth-rank milestones are original concepts: test a bounded collection milestone track, not permanent uncapped unique stat stacks. Relic-specific abilities must work at +0; no mandatory max rank. Dismantle only unlocked spare items; protect equipped, pinned and preset-linked items. No irreversible default salvage.

## Starter effect designs (test catalog, names provisional)
| ID | Cost / element | Distinct purpose |
|---|---|---|
| keeper_knot | 1 / Water | Small equipped recovery bonus; inexpensive pairing anchor. |
| ember_seal | 2 / Fire | Bounded bonus to eligible Burn damage; no extra application. |
| bulwark_shard | 2 / Earth | Modest shield effectiveness, not extra block chance. |
| tidal_lens | 3 / Water | Improve useful healing on a cooldown-limited trigger. |
| fracture_idol | 3 / Force | Authored extra ordinary Break against intact Armor, no bonus when already Broken. |
| stillpoint | 5 / None | Conditional survival effect with explicit cap and long cooldown; no automatic revival. |

These are mechanic identities, not final content or coefficients. Preserve element system terminology from reconciled ELEMENTS.md; Force is the working neutral catalyst, None is absence of affinity. Avoid compulsory matching sets or one clearly dominant combination. Tests: enumerate legal sets, compare one/two element pairs and nonmatching strong effects, verify exact capacity boundary, no duplicated IDs, Secret limit, discounts cannot increase overflow, monotonic bounded output, replacement/preset transaction and no cyclic trigger. Evaluate attack, support and Break builds at equal investment.

Standalone [capacity fixture](fixtures/independent-balance-v1.js) enumerates all 64 subsets of the six example IDs (including empty). Legal counts at capacity 6/8/12/36: 24/39/57/57. At 36 the overflow multiplier is 1.8; no extra legal combinations arise beyond 12. This is a combinatorial sanity check, not proof of build diversity or effect balance.
