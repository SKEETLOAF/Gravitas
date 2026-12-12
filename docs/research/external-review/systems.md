# Progression and economy stress tests

All figures use [economy.py](economy.py) or the arithmetic given here. These are design stress cases. No player telemetry or calibrated launch curve exists in the reviewed snapshot.

## Pace the choices separately from the climb

[Passive economy](../../design/PASSIVE-ECONOMY.md) proposes slower XP than progression v2. From L1, matched normal enemies at 18 kills/min yield L10/20/40/80 after 27/69/168/375 productive minutes. Use L80 and L199 only as old curve checkpoints. [Baseline §3](../../design/REVIEW-BASELINE.md) removes lineage resets. Nothing here establishes their use as actual Prestige gates.

| Profile | L20 | L40 | L80 | L199 |
|---|---:|---:|---:|---:|
| 15 min/day, 75% productive | 4 | 6 | 9 | 20 |
| 60 min/day | 2 | 2 | 4 | 10 |
| 60 min, full 3★ + live XP | 1 | 2 | 4 | 9 |
| 60 min, absent days 2–7 | 8 | 8 | 10 | 16 |
| 180 min | 1 | 1 | 2 | 5 |
| 180 min, full bonuses | 1 | 1 | 2 | 4 |
| 60 min, 24h storage | 2 | 2 | 3 | 6 |
| 60 min, extra 2h skip per return | 2 | 2 | 4 | 9 |

Cells are login day. One session daily, 8h storage unless changed, 10% unboosted equivalent production between sessions after L10. No online Base, quests, boss loot, mastery gates or automatic clears. This deliberately isolates storage and assumes equivalent XP minutes even across levels. The 75% factor proxies retries and travel. At 5% away rate regular L80 shifts to day 5, at zero to day 7. A 24h bank plus full bonuses and skip still reaches L80 on day 3.

**Choose** a visible first Prestige objective independent of floor count. If testing the two-day goal at L80, a regular player by the end of day two has 120+48=168 equivalent minutes. The shortfall is 207 minutes, too large to quietly hide in a starter purchase. First compare a lower first Prestige threshold near the old L40 budget against front-loaded, permanent chapter rewards. Stagger multiclass and Prestige tutorials if both become eligible together. Keep future intervals separate. Measure wall time and failed attempts before accelerating later tiers.

At 50 stages per Floor, 100 Floors cost 42–125 hours even with no farming or failures at 30–90s each. A ten-Floor beta at 45s already implies 6.25 perfect hours. Build one representative Floor, time authoring and QA per distinct mechanic, then budget region size. Compare repeat farming XP/min including travel and failure. A 30s clear at 1.35× yields 2.7× the XP/min of a 60s unboosted clear for equal base awards. Show realized income beside stars. Keep a five-minute dungeon wait useful with targeted outskirts, no extra daily requirement.

## Preserve identity without a paid prerequisite

[FFXIV](https://na.finalfantasyxiv.com/a_realm_reborn/game/) demonstrates changing disciplines on one character. [Last Epoch](https://support.lastepoch.com/hc/en-us/articles/46363248708251-How-do-I-respec) separates mastery and skill respec friction. Retain primary lineage for identity and free secondary training for access. A Warrior can train Cleric in slot two, meet both parent ranks and complete the Paladin trial without buying Class Freedom. Give a permanent earned primary-change route after the first promotion. Test paid instant saved configurations only if players still value the convenience.

- Apply character XP once per save. Split one mastery budget 50/50 or 100% same-class. For a hybrid allocate its share to its own mastery and split that same share between parent rank ledgers, never mint more character XP or TP. Measure time to second viable build. If lagging, boost only below the leading mastery with a hard catch-up stop. Preserve all five foundations, kit IDs and native weapon rules.
- Favor the detailed [talent contract](../../design/TALENTS.md) for testing. Preview at L15, open at L20 with first spend visible, preserve 30/30/50 sections and one purchase per node. Bind earned budget to global save progress and section eligibility to discipline development. Never mint TP by switching. At P11 a minimum of 12 violates the universal ceiling of 11. At P21 a 50-point section buys at most two nodes at minimum 22. Freeze escalating minimums before they collapse route count, then price transformative nodes by effect. Preserve per-node floor rounding including zero P0 ordinary surcharge. Respec by replaying original costs.
- Keep Companion innate behavior fixed. Treat element and physical/magic source as previewable move properties for the experiment. Compare one guaranteed Companion before talent selection and a guaranteed Mount after first Prestige, against simultaneous unlock. [Muffin’s CC1 guide](https://boarhat.gg/games/go-go-muffin/guide/cc1-guide/) shows a free mount alongside new banners. Avoid requiring a second random acquisition just to try a role.

## Growth and power counterexamples

| Stress | Working decision and retest |
|---|---|
| 1.5 per Prestige compounds to 4,988× at P21. With 82.15 starting Energy and cost 10 + 5% max, replenishing one cast at 4/s takes 3.53s initially and 5,124s at P21. Pure proportional regen falls to 1.03s. | Test flat plus proportional regen matching the cost components. Scale the Energy contribution from nominal committed cost before efficiency, normalized to reference cost at that Prestige. A 20% discount must leave per-hit output unchanged. Cap voluntary extra spend separately. Scale defense K with reference defense or fixed K drives mitigation toward immunity. |
| 6+21+9 capacity leaves 24 overflow. At +20% each, affected output hits 5.8×. Two matching Legendaries cost 5, two matching Normals still cost 2. | Preserve elemental puzzles as in the budget trade-off of [Warframe polarity](https://wiki.warframe.com/w/Polarity). Compute overflow before discounts. Compare linear against 1 + x/(x+6) on eligible numeric payloads only, 1.8× at 24. Never amplify proc count, odds, cooldowns or permanent collection milestones. Check if late capacity loses value versus other talents. |
| In [guardian.py](guardian.py) nominal flat reserve, +20% ATK cuts 70.4s to 56.95s. +20% MATK keeps 70.4s but raises finishing HP from 346 to 649. Rush gains nothing from MATK. | Keep [PL](../../design/POWER-LEVEL.md) stable and advisory. A fixed equal-weight score ties these upgrades. Prefer role-specific reference scenarios for upgrade advice. Compare useful sustain against actual missing HP and a fixed ally, Break against interrupts saved. Hold out one boss and one class when fitting. Reject a higher-PL auto-equip that removes the only cleanse. No calibrated weights claimed. |

## Guarantee one thing the player actually wants

Supersede [earlier summon assumptions](../../design/SUMMONING.md) only inside this experiment. Four separate pool counters. Tier starts at 0/50/150/300/500 completed draws. Linear hazard from 1/2/4/7/10% to 10/12/14/17/20% by roll 39, certain Legendary at 40. Middle endpoints are assumptions. On Legendary, 50% wishlist, otherwise off-list then guaranteed list next Legendary. Equal shares within a fixed list. Exact mass propagation tracks misses and guarantee state, with a second distribution excluding paths that already hit the desired item.

| Starting tier and list | Median draws | 95th | 99th | Miss after 80 | Expected desired copies in 500 |
|---|---:|---:|---:|---:|---:|
| Fresh, one | 31 | 63 | 74 | 0% | 23.97 |
| Fresh, three | 68 | 219 | 310 | 42.32% | 7.99 |
| Max tier, one | 11 | 31 | 42 | 0% | 38.98 |

**Select one protected focus.** Keep half of a normal Legendary’s mass on it. Extra preferences only redistribute the other half. Any nonfocus result owes the focus next Legendary. Preserve debt across tier, focus edits and class changes within that pool. Preview the newly selected target before confirming. If no alternative exists, assign all mass to focus. Defer native Mythic until coincident 40/200 guarantees can both settle without stealing a result.

At 40 daily draws split evenly, the focus ceiling is eight days and max tier takes 50 days. Concentration cuts these to two and 13 days. Tickets earmarked for locked pools change both. Track actual usable income by pool. Expect 36.12 Legendaries in the first 500 versus 58.63 in the next 500. Test advancement against 24 focused copies before setting star costs. Duplicate credit and Stardust must be mutually exclusive per copy. A 4-to-1 ladder costs 256 base units across four steps. Preview base-equivalent cost and reserve pinned recipes before combining.

## Guilds and routine

With 25 seats added per level and costs indexed to 25% attendance, five steady contributors take 6.25× reference time to L10 under linear credit, 2.40× under square-root credit. Ten take 3.12× and 1.70×. Equal reference time per upgrade is a sensitivity assumption. Use square-root scaling on aggregate weekly contribution for permanent facilities, linear personal rewards and a separate active tier. Count one account across saves and exclude recycled donations. Refit early and late costs separately to the 7/100-day goals.

[Sword x Staff players](https://www.reddit.com/r/SwordxStaff_Official/comments/1xnjbj9/is_this_game_time_consuming/) described background completion and time traded for better grades in November 2026. Test four of six eligible dailies for full core income, including a non-party route. Keep the last two as alternatives. Reject task sets needing a scheduled boss, a rare roll or two dungeon entries. Measure attentive minutes separately from elapsed time. Carry the 14-day guide forward on missed days.
