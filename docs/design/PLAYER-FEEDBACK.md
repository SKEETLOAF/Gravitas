# Player feedback, onboarding and reward presentation

Status: selected working presentation contract for TOAT's first playable; timing and preferences require human/device testing. Evidence and replayable presentation study: [engagement research](../research/external-review/engagement.md). Do not treat scripted event counts as retention or enjoyment results.

## Principles
Make the player's decisions visible, keep combat readable, celebrate meaningful progress and make detailed information accessible without demanding attention. The first three-minute loaned-discipline practice is defined in [FEATURE-UNLOCKS.md](FEATURE-UNLOCKS.md); it demonstrates switching before the permanent unlock and does not grant real progress. Basic auto-play and free reversible presets remain viable; deeper configuration is optional.

## Notification contract
Default **Focused**; Quiet is a supported reduced-interruption setting; detailed events remain available through the combat/receipt log. Consider high-density output only as an explicit training or preference option. Never equate a visually hidden reward with a missed or ungranted reward.

| Event | Default presentation |
|---|---|
| Damage, DoT, crit, shield | Local readable numbers/shape and appropriate audio; group repeating ticks by source, target and effect; record exact values. |
| Impulse, Block, Break, interrupt | Distinct contact/pose/audio cues; armor segments/notch visibly change; never pause authoritative combat or hide a warning. |
| XP, Coins, ordinary materials | Update counts on settlement; group receipts at a safe beat or in stage summary. No individual backlog replay. |
| New significant gear, relic, skill or companion | Rarity symbol, name, relevant comparison or synergy, optional chime; persistent Inspect and Equip/Undo where legal. Do not silently auto-equip valuable sidegrades. |
| Level, unlock, promotion, Prestige | Group consecutive levels; announce the useful new choice and what carries forward. Large optional reveal after combat, replayable or skippable. |
| Clear, stars, partner milestone | Actual result/time, personal best delta and next threshold; truthful partner contribution, no automatic consent for rematch. |
| Failure, stalled auto | One trace-supported explanation and one reversible free action; otherwise show relevant timeline. Preserve farm fallback and retry condition; no paid rescue prompt. |
| Summon, selector, purchase | Exact cost, balance, current odds/guarantee or selected deterministic reward before commitment; complete result after settlement, skippable animation; persistent receipt. |
| Return, dailies, invitations | One useful saved goal and real blocker, grouped accrued rewards, independent time-sensitive invitation cue. No compulsory acknowledgment chain. |

Combat warnings and requested confirmations outrank unrelated reward displays. Never steal input focus, hide controls, obscure hazards or stack cards over movement/targeting. During a charge, settle and log ownership immediately; defer nonurgent visual celebration until safe, then coalesce routine rewards and promote the most relevant new find. If the next encounter begins first, retain a persistent inspect link and fold totals into the run log. A queued notification never grants a second reward. Separate background Adventure totals from foreground results. Candidate 2.8s ordinary grouped receipt at safe beat, user-adjustable/suppressible; not a design cap on player-requested inspection.

## Accessibility and asset pipeline
Use [ASSET-CUSTOMIZATION.md](ASSET-CUSTOMIZATION.md): named theme/palette channels, protected semantic warning colors, redundant text/shape/audio cues, reduced motion/flash, separate damage/status/party FX and loot-chime controls, HUD scaling and full controller/touch navigation. Preserve persistent detail; costs wrap instead of truncating. Require readable telegraphs with muted audio and customized palettes.

## Playtest gates
- First compare identical reward amounts, combat trace and outcomes under Quiet/Focused/individual display. Scripted study of 32 events over 14s yielded 1/2/20 notices and 0/0/2.5 seconds of overlap with the warning; this is logic-level evidence only. Real layout, obstruction, fun and device accessibility are untested.
- Formative target 12 testers split idle/action-first, counterbalanced presentation order, touch/controller represented. Check interruption comprehension, drop and synergy recognition, retrieving missed notices, focus and control safety. Rework repeated confusion; a lost grant, hidden hazard, involuntary spend or focus trap is a blocker.
- Separate intrinsic enjoyment from payout: optional equal-reward practice rematch, reversible tactical choice vs fixed rotation, record voluntary rematch, prediction, independent build change, pressure and enjoyment. A satisfied short session is a valid outcome.
- Later instrument actual first-session exits, next-day voluntary encounters, D7, friend returns, missed hazards and menu churn; account-level assignment, predeclared denominator and sample size. Do not infer retention from automated time logged in or synthetic model results. Retain Quiet and persistent log independent of experiment winner.
- Use trace evidence for combat diagnoses; preserve high-density analysis and elaborate player-requested reveal gallery as future concepts, not mandatory interruptions.

For exact experimental assumptions and research citations, see the linked engagement study. Keep the canonical UI behavior here; revise it in place after testing.
