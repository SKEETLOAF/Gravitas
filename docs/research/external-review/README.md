# Tower of All Trades · external review

12 December 2026 · Design snapshot `54a6db5` · external review extended from `a6eb9b8`. Independent working decisions for Codex to evaluate against the [handoff](../../design/REVIEW-BASELINE.md). Tested arithmetic, simplified encounters and scripted UI logic. No Studio or player validation. External links throughout were checked 12 December 2026. Store pages document positioning, community reports identify risks, neither establishes prevalence or commercial performance.

| Integration order | Evidence and next test |
|---|---|
| FP03–11 | [Enjoyment, reward pop-ups and playtests](engagement.md) · download [feedback.html](feedback.html) and open locally to compare three presentation styles; [reward](reward-presentation.js) and [progression](progression-presentation.js) presentation checks. |
| FP03–06 | [Combat and first session](play.md) · weak-point reversal, Heal reserve, choreography, camera/audio and [combat cue budget](combat-presentation.js). |
| FP07–09 | [Progression and economy](systems.md) · test first-session timing, isolate mastery from Prestige, protect targeted summons. |
| Before a second server or shop | [Platform and commercial decisions](delivery.md) · prove one reward owner, replay-safe purchases and cross-device cues. |
| Environment prototype | [Environmental identity and world presentation](environment-presentation.md) · authored modular layouts, Base expression, scene transition and device validation. |
| Expression prototype | [Personal expression and customization](expression-presentation.md) · wardrobe, independent tint channels, portraits, poses, Base displays and [appearance fixture](expression-presentation.js). |
| UI/UX prototype | [Suggested HUD design](suggested-hud-design.md) · owner direction, Base/Play separation, compact tracker, navigation and QoL proposals; not canonical. |
| UI/UX prototype | [Functional interface flows](interface-flows.md) · all remaining screen-level flows, references, acceptance gates; [route test](interface-routes.js) and [combat-text density](hud-density.js) and [burst refinement](hud-density-refinement.js). |

Run `python3 guardian.py` and `python3 economy.py` here with Python 3.10+ and the repository fixture. No installs, network or seeds. Rerun after changing the fixture. Interpret grid counts as sensitivity checks, never player win rates. Each decision below lives with its reason and reversal test. Replace superseded findings in place and retire integrated decisions once the canonical spec carries the evidence.

## Concept reserve

| Intent held back | Why hold it and what would bring it back |
|---|---|
| Offline frontier clears for busy players | A second simulation can skip discovery and duplicate party outcomes. Trial one queued attempt stopping before the next unseen story or boss once offline replay agrees with live settlement. |
| True/primordial variants and family discounts for exceptional finds | Keep rare identities. First establish defense and elemental counterplay and enumerate feasible relic sets. Revisit if each variant creates a new choice without always bypassing the same constraint. |
| Paid random pulls, collectible gift vouchers and Trade Finder | Preserve funding, generosity and liquidity separately. Require the policy, source tracing and recovery gates in [delivery](delivery.md). Direct paid ownership alone cannot stand in for a transferable object. |
| Global boss, stacked VIP, archived top-up tracks | Preserve communal victories, regular benefits and access to old looks. Require a replayable global settlement test for the boss. For commercial tracks prove distinct value and one claim per account before layering. Keep cosmetics obtainable meanwhile. |
| Manual pursuit cancels, clashes and advanced macros | Keep expression beyond automation. Expand after the first Guardian shows an understandable advantage on touch and controller without rapid tapping. Never require the macro editor to clear basic content. |
