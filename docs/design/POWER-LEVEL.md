# TOAT — Power Level and combat readiness

Status: proposed calculation plan for independent review (2026-12-12). Owner requests a total power calculator. Existing numerical progression indices and recommended encounter strengths are not yet a calibrated player-facing Power Level formula. A standalone first arithmetic prototype now exists; no calibrated weights or runtime implementation.

## Purpose
Provide one recognizable per-character Power Level (PL, or total combat power) based on the currently equipped build and permanent active benefits, so players can understand upgrades, compare builds, inspect characters and judge suggested encounter difficulty. Support both damage and non-damage classes. Power Level is advisory, not a substitute for actual combat simulation, not a damage multiplier, and not an automatic hard gate. Avoid rewarding a bigger number at the expense of a useful build.

## Authoritative inputs
Calculate resolved attributes through the same server-authoritative build/stat resolver used by combat:
- Character level and Prestige, lineage/class growth, mastery/traits and active class-slot/specialization contributions.
- Two equipped weapons, armor/accessories, slot enhancements/refinements, active talent selections, passive milestone bonuses.
- Equipped active/passive skills and their slot XP, advancement, rarity/coefficient effects, cooldowns, resource costs and real combat contribution.
- Equipped Companion, Mount and Relics, their skills, effective capacity/overflow and eligible synergy, active bonuses.
- Permanent earned bonuses from systems such as achievements, titles or guild progression only where they actually change effective combat attributes or effects. Do not assign combat power merely for ownership, rarity, spent talent points, premium purchases or cosmetic layering.
Do not count unequipped items, unselected presets, unused collection duplicates or unlocks that have no effect on this build. Never separately add a prestige or gear score for the same stat increase already resolved. Do not assume primary/secondary weapons or classes contribute equally; use the reconciled combat resolver.

## Candidate model A: normalized effective-stat score
Use a transparent, efficient weighted score as the first candidate. For each selected combat attribute, map the final value to a dimensionless normalized unit against fixed positive reference scales (not divided by current player level; progression must actually increase the score). Percentages, probabilities and mitigation use their effective transformations, not raw percentage integers. Example structure, not calibrated coefficients:
PL = round(S * (sum_i(w_i * F_i(finalStat_i)) + skillEffectBudget + specialEffectBudget))
where S sets the display magnitude; weights are nonnegative and calibrated; F_i may incorporate caps/diminishing returns as applicable. If a modifier is already included in F_i, do not also count it in either effect budget. The reference scales and weights are versioned constants or documented curves tied to a fixed global comparison baseline, not hidden multipliers per player.
For ATK/MATK use actual compatible skill usage and damage types so irrelevant stats do not inflate a build. Include HP, DEF/MDEF, Energy, recovery/efficiency, crit/resistance, block/accuracy, evasion, speed, penetration, Break, elemental effects, healing, shielding, control and cooldowns where relevant. Conditional effects use defined reference uptime, not maximum possible stacks. Distinguish offensive and defensive contributions; calibrate role support and utility separately. A flat additive weighted sum without effectiveness transforms is a benchmark to compare, not a mandate.

## Candidate model B: reference-scenario effectiveness
Test a richer alternative using standardized enemy profiles (single boss, mob waves, mixed physical/magical pressure, armored target, sustained fight, duo/raid support) and a deterministic baseline auto rotation. Compute effective damage, effective survival, net useful healing/shielding, mitigation, Break/CC/utility and resource sustainability. Exclude overheal, overkill inflation, irrelevant elemental immunity and recursive proc abuse; bound control and synergistic effects. Combine normalized role/scenario scores with calibrated weights into a comparable PL, or use these results to fit model A and provide supplementary readiness estimates.
Do not assume DPS is the only valuable contribution. Support builds should have credit for actual useful party benefit, but not double-count their own damage and ally output attribution. Tanks should not inflate PL by stacking irrelevant defenses against a single favorable reference target. Compare models for accuracy, explainability, stability, compute cost and exploitability. Consider a hybrid: inexpensive total PL plus richer encounter fit/readiness when inspected.

## Independent arithmetic prototype (v1)
[Run standalone fixture](fixtures/independent-balance-v1.js) with Node.js; no Roblox place, package install or existing game code. Inputs are synthetic effective output summaries, not resolved class stats. A simple comparison score is 1000 × (0.40 × damage/100 + 0.25 × effective HP/1000 + 0.20 × useful ally support/50 + 0.15 × Break rate/10), rounded once. Energy-limited paid output uses min(1,recovery rate/paid cost rate); free Core output remains. Effective HP is supplied externally; do not count self-sustain again as ally support. These arbitrary references/weights only demonstrate a role-aware score, not a calibrated formula. Break and support units require definition from the future resolver.

| Synthetic role | Full funding | Half funding |
|---|---:|---:|
| Striker | 895 | 695 |
| Defender | 1040 | 860 |
| Support | 908 | 685 |
| Hybrid | 998 | 790 |

Nine arithmetic assertions passed in standalone JavaScript, including irrelevant-stat exclusion, starvation monotonicity and Relic capacity invariants. The defender scoring highest is not evidence of best gameplay. The fixture ignores combat timing, actual mitigation curves, cooldown scheduling, movement, conditional procs, ally overheal and encounter outcomes; it cannot estimate recommended enemy Power or fit real role balance. Keep as a transparent baseline; next fit scenario summaries from independent combat definitions and compare prediction error against actual encounter traces when available.

## Display and uses
- Main character/profile: stable equipped-build PL (persisted state and permanent applicable benefits, standardized conditions).
- Optional current effective PL/readiness: temporary effects (World Boss blessing, boosters, party buffs, battle stacks) clearly labeled separately; avoid constant flicker in main score. No permanent leaderboard inflation from transient buffs. Highest achieved PL optional, not a progression resource.
- Loadout/equipment preview: projected PL delta, source breakdown and detailed stat change; warn when a swap changes role or loses synergy. Optimize/equip should consider actual attributes and user goal, not blindly maximize PL.
- Encounter UI: recommended solo/party PL generated from encounter tests and target success rates under realistic auto-play. Show role/team/element/mechanics caveats. Lower PL can still succeed through smart play. Ordinary progress gates remain actual clears and feature requirements, not PL gates.
- Leaderboards: if implemented, use stable versioned score and eligibility, not purchases, inventory value or temporary buffs.

## Calibration and validation
1. Read reconciled combat/stat, progression, equipment, talents, skills, companions, mounts, relics and encounter contracts. Map every stat/effect to a single contribution or explicit exclusion.
2. Compare reference RPG power ratings and failure cases; decide how much of effective performance can be communicated with one scalar. Define initial reference gear/builds across classes, levels and prestige ranges; assign a convenient display magnitude, not a promised stat number.
3. Implement both candidate methods as reproducible tests. Fit against actual combat outcomes (auto first, manual later), report predictive error by class, role, prestige and scenario. Test cases where low PL beats high PL via synergies and skill choice.
4. Include equivalent upgrades, unequipped item changes, dual-class and same-class, hybrid, support/tank, conditional skills, two weapons, Relic overflow, passive effects, temporary blessings, extremely high HP or irrelevant ATK, cap overflow, disabled talents, high prestige exponential growth, empty slots, save/load and migration. Verify no duplicate counting, no NaN/infinity, correct rounding and monotonic useful upgrades under identical conditions; genuine tradeoffs need not increase score.
5. Calibrate recommended encounter ratings from actual clear outcomes, not enemy PL arithmetic alone. Test solo, borrowed AI and real co-op; team recommendations should account for synergy rather than assuming simple sums.
6. Authoritative server computes or caches score on loadout/stat changes, clients render and preview, cannot submit trusted PL. Use debouncing, versioned formula, deterministic rounding and safe numeric scaling/large-number display. Do not run expensive combat simulations per frame or every inventory change; precompute reference weights/lookup tables or cache readiness as needed.
7. Deliver formulas, actual calibrated weights/reference constants, fixture data, sensitivity analysis, sample early/mid/late builds, recommended power curve, code/tests, UI and update migration notes. Label analytic estimates versus verified Studio outcomes.
