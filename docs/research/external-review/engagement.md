# Why try one more fight?

Independent working choices · 12 December 2026 · FP03–11. Sources accessed that date. [Interactive feedback study](feedback.html) · [Guardian assumptions](play.md) · [progression constraints](systems.md)

**Make the player's plan visible in the action.** A player who only checks in can still recognize their own decision at the moment the character survives. Give someone who stays to watch a second question they can answer by playing. “Can I drop my safety preset and still beat my best time?” is a better reason to replay this Guardian than another claim button.

## A testable reason to change builds

Run [guardian.py](guardian.py) and read the final four lines. Same L20 offensive and defensive stats, full pressure, no active aiming, no extra swap delay, recovery pattern. Only Energy regen and the preset change.

| Energy/s | Cycle both kits | Reserve Heal |
|---|---|---|
| 2 | Dies at 48s with 1,851 boss HP left | Wins at 77.2s with 700 HP |
| 6 | Wins at 68.9s with 827 HP | Wins at 70.3s with 659 HP |

Use these two cases as a paired practice room. Offer the rematch with **one** reversible change. Show the two attempts side by side on completion. Once the build can fund more casts, let the player discover when switching back helps. The policies change skill order, swaps and Protect usage too. This comparison cannot isolate the effect of reserving Energy. Avoid advice like “Always save 16.” For the real test, keep the same rotation and toggle just the reserve predicate. Log skipped actions and actual healing. Suppress a diagnosis unless the trace supports it.

Apply the same principle to the four parts of the play experience.

| Moment | What the player gets to do | Check that the design works |
|---|---|---|
| Watch | Choose a free visible signature such as cloak trim. Carry it through promotions and stance changes. On a save, show the signature on the same character switching roles. Give specialization a distinctive finisher using the same cue space. | Can a spectator identify their character and what it did in a busy duo? Keep protected hazard colors separate. |
| Intervene | At the exposed Armor notch, focus the next legal blow. A successful interrupt cuts the windup sound and collapses the charge graphic on contact. Auto defense has its own shield response. | Players should distinguish an interrupt, a block and a miss without reading a damage report. Compare solo and partner attribution. |
| Experiment | In the [opening loan](play.md), run one exchange before explaining advanced settings. Offer one guided change if needed, then a free retry. Later, a matching Water relic can fit because of an existing item. Let players inspect the reason and undo the loadout. | Ask for a prediction before retrying. Count independent transfer to a different enemy or relic. A copied button sequence alone is weak evidence of understanding. |
| Return | Reopen on the avatar in motion. Show one saved goal that changed while away and any real blocker. Let the player spend, change target, return to friends or leave in one step. | Can a short-session player finish one intended task and leave satisfied without clearing a dashboard? |

### Why these choices

- In a [2020 action RPG study with 3,018 players](https://doi.org/10.1016/j.entcom.2020.100359), both feedback extremes underperformed the middle settings on several outcomes. A [preregistered CHI 2024 study, n=1,699](https://people.csail.mit.edu/dkao/pdf/3613904.3642656.pdf) found benefits from tying feedback to success. Curiosity predicted voluntary playtime in its model. Neither establishes an ideal toast count for TOAT. Vary the consequence people can see before increasing volume.
- [Ryan, Rigby and Przybylski, 2006](https://selfdeterminationtheory.org/wp-content/uploads/2020/10/2006_RyanRigbyPrzybylski_MandE.pdf) link choice, competence and connection to enjoyment and future play in their MMO sample. [Customization research](https://www.sciencedirect.com/science/article/pii/S0747563215001090) gives a reason to test personal attachment. Let players keep a favorite look even when upgrading, and show each partner's actual contribution on a shared clear.
- [Andersen et al., 2012](https://grail.cs.washington.edu/projects/game-abtesting/chi2012/) found tutorial benefits varied substantially by game complexity across 45,000+ players. [Roblox onboarding guidance](https://create.roblox.com/docs/production/game-design/onboarding) emphasizes experiencing the core loop. Spend tutorial attention on why a saved rule changes a future action. Let the first visible pickup and its counter teach collection.
- [Idle-game survey, n=1,972](https://doi.org/10.1016/j.ijhcs.2018.09.006) separated checking, time and social activity in Neko Atsume. [Engagement reward survey, n=178](https://doi.org/10.1145/3549489) found both motivation and obligation. Measure satisfying short visits and voluntary friend returns separately from time logged in. Keep the guide cumulative and let routine rewards arrive without a streak-loss screen.

## Pop-ups, impacts and the detail underneath

The proposed default is **Focused**. Preserve the celebration and let the player decide when to look closer. In a live fight one fixed area carries tactical cues. Keep reward cards below the playfield, away from movement, target and action controls. Never take focus for an unsolicited card. Receipt, display and inspection are separate events.

| Trigger | First thing seen or heard | Detail and repeat behavior |
|---|---|---|
| Normal hit, crit, DoT | One number near the affected target. Stronger contact sound for a crit. Animate the lost portion of HP. | Group ticks by owner, target and effect. Keep exact ticks in the report. Show immune once on transition. Avoid printing a status on every hit. |
| Bash, shield, Break | Contact sound matches the target material. Armor segments fall. Use a distinct crack only when Armor actually breaks. Shield shows absorbed amount. | Test a short local pose accent on a heavy finisher. Never stop the server clock, camera controls or warning timer. No camera shake required. Log the actor, action and interrupted attack. |
| Ordinary XP, coins, Ore | Counters move immediately on settlement. During the next safe beat, show a grouped receipt if useful. | Carry the unshown total across a warning. Merge it into stage totals if the stage ends. Never replay a backlog as individual cards. Keep separate totals for background Adventure. |
| First useful find | A rarity symbol, item name and one relevant comparison. “Keeper’s Knot · Your Water pair makes it fit.” One optional rarity chime. | Inspect shows current/new capacity, exact effect, lost bonus and source. Keep, equip or undo. A duplicate only interrupts the summary if it reaches a pinned advancement. A valuable sidegrade never auto-equips. |
| New level or class milestone | “Level 20 · Talents unlocked.” Pair the character pose and sound once. | Group multiple levels. Surface the first usable choice and show when a point becomes available. A major promotion can have a replayable full reveal after the fight. Show what carries forward. |
| Victory, stars, friend | Animate earned stars once. Keep actual time, best delta and the next threshold together. “Iris broke Armor. You blocked the follow-up.” | Show only actions that happened. Repeat farms get cumulative totals. Offer a rematch with the same partner without damage rankings or automatic consent. |
| Loss or stalled farm | One evidence-based reason, one reversible action and a safe fallback. “Heal needed 16. You had 11.” | Show the last relevant events. If evidence is ambiguous, show the timeline. No paid rescue. After repeated identical failures keep farming and pin the retry condition. |
| Summon or choice chest | Before a commitment show the target, exact cost, remaining balance and guarantee state. Reveal the result after settlement. | Skip to the complete grid, mark first copies and actual duplicate credit. Reopen the receipt. No fake near misses, automatic repeat purchase or replacement of Tickets with Orbs. |
| Return, dailies, invites | “8h stored · Shield upgrade ready.” Active party safety and expiring invitations stay separate from ordinary earnings. | Auto-credit unconditional grants once. A single pending choice remains available. No red badge for reading, store visits or unowned offers. Open the detail view on request. |

**Delivery rule.** When a charge starts during a rare drop, update ownership once and retain the find in the log. Present the warning immediately. After the danger ends, promote the highest relevant new find and fold routine items into totals. If a second encounter starts first, keep a persistent inspect affordance. Never delay combat for ceremony. User-triggered confirmations stay readable until resolved. Restoring a session restores pending choices, never a second grant. Use the [settlement rules](delivery.md).

Give separate toggles for damage numbers, status words, party FX, pickup detail, loot chime threshold, motion and shake. Mirror sound with shape and text. Scale the card height and wrap, never truncate a cost. Keep the warning actionable without sound. [Diablo IV added configurable combat text](https://news.blizzard.com/en-us/article/24123440/diablo-iv-1-5-0-patch-notes) and [rarity-selective loot audio](https://news.blizzard.com/en-us/article/23954932/combatting-demons-with-accessibility-in-diablo-iv). [Xbox 109](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/109) supports suppressing unrelated interruptions and [116](https://learn.microsoft.com/en-in/gaming/accessibility/xbox-accessibility-guidelines/116) distinguishes reading time from combat timing. [Impact research](https://ieeexplore.ieee.org/abstract/document/10017782) suggests audio coherence and hit stop as candidates, based on game comparisons, without a validated timing constant.

**When several rewards land together.** Suppose one boss triggers a personal record, two levels, a first relic and three completed dailies. Keep the boss defeat audible. The end card leads with the record and the relic pairing, puts both levels on one line and places the daily grants in the receipt. A pending talent point remains in Talents. On rapid re-entry collapse the card into Run log. No acknowledgement chain. For the initial test, give a grouped pickup 2.8 seconds in the safe area and keep Inspect available afterward. Let players extend or silence the display. A voluntary reveal can take as long as they like.

### What was actually tested

Open [feedback.html](feedback.html) locally. Choose a density to reset, then Play. Focus during seconds 4–6.5 or leave Auto on. Inspect the drop, undo it, open Run log, skip or view the separate return example. The demo uses invented items and scripted outcomes to isolate presentation. It pauses for inspection, unlike live co-op. No data leaves the page.

| 14-second burst, identical 32 events | Reward notices | Peak floating pickups | Time pickups coincide with charge |
|---|---:|---:|---:|
| Quiet | 1 | 0 | 0 s |
| Focused | 2 | 0 | 0 s |
| Every drop | 20 | 5 | 2.5 s |

Count the rare card, grouped pickup receipt and individual pickup cards. Exclude tactical cues, hit text, counter updates and stars. Individual pickups last 2.1s. These are exact time overlaps for a deliberately dense trace, not measured visual obstruction or fun. Every run delivered 260 XP, 136 coins, 8 Ore and one relic. JavaScript checks exercised all three modes with and without focus, skip, log, equip/undo and return preview using a simulated DOM. The SVG was rendered separately. Browser layout, sound quality, device controls and human reactions remain unverified. The example bundles some effects together. Isolate grouping alone in player tests.

**Shortening notices alone failed.** At 0.8, 1.5, 2.1 and 3.0 seconds per ordinary pickup, the peak stacks were 3, 4, 5 and 7. Every setting still overlapped the entire 2.5-second warning. Group or defer first. Reproduce in the page console with `[8,15,21,30].map(life => measure(2,140,life))`. Parameters are mode index, elapsed tenths and pickup lifetime in tenths. The proposed live safe-area display remains a playtest choice.

## Keep the Tower interesting after the tutorial

[AFK Dungeon reviewers](https://apps.apple.com/us/app/afk-dungeon-idle-action-rpg/id1554265852?platform=watch&see-all=reviews) questioned offline progress on a critical resource. [Sword x Staff reviews](https://apps.apple.com/us/app/sword-x-staff/id6751270546?platform=iphone&see-all=reviews) describe stretches of only doing dailies. [Go Go Muffin reviews](https://apps.apple.com/us/app/go-go-muffin/id6503228738?platform=ipad&see-all=reviews) include both affection for routine and frustration with tapping badges on Auto. These are sampled accounts, not prevalence estimates or verified current mechanics.

- **At a wall**, show whether the pinned resource accrues offline and the next targeted encounter that yields it. Offer a lateral challenge using the same arena, such as protecting a moving ally instead of racing the clock. Let Auto complete it. Compare voluntary returns to that route after its first-clear reward is gone.
- **Across a chapter**, reveal a landmark beyond the normal route. Let the player pin it during Auto and later choose a short detour that revisits an earlier mechanic from a different angle. Give the detour a distinct visual discovery and an Atlas entry. Never require it for dailies. [Exploration research, n=254](https://research.utwente.nl/en/publications/level-design-patterns-that-invoke-curiosity-driven-exploration-an/) found goal context affected exploration. Compare discovery with and without a task marker before adopting a checklist.
- **Across weeks**, let partners save a shared challenge and compare their next clear to their own previous one. Preserve the avatar's outfit and the names of the pair's chosen presets. Use reminders only when requested. A missed week leaves the challenge intact.

## How to decide whether it is fun

1. **Comprehension first.** Recruit 12 formative testers, evenly divided between idle-first and action-first. Include touch and controller in both groups. Counterbalance the three presentation orders, two testers per permutation. Ask what stopped the blow, which item dropped, why it fits, and how to retrieve a missed card. Observe unprompted use first. Rework repeated confusion. Any lost grant, hidden warning, involuntary spend or focus trap blocks progression to the next test.
2. **Enjoyment apart from rewards.** In a playable build, grant the same loot up front. Offer a short optional practice rematch with no additional payout and an equally visible exit. Compare a fixed rotation with a reversible tactic, matching stats, timing and presentation. Ask what people wanted to try. Record chosen rematches, correct predictions, independent build changes and [IMI interest/enjoyment and pressure subscales](https://selfdeterminationtheory.org/intrinsic-motivation-inventory/) separately. A brief satisfied visit is valid. This test alone cannot measure long-term appeal.
3. **Retention after comprehension.** Randomize by account, preserving assignment across saves. Compare grouped vs individual safe-area receipts with identical reward amounts, warning protection, hit effects and sounds. Use first eligible assigned players as the denominator, including exits. Primary measure is a voluntary new encounter on the next day. Track missed hazards, repeated menu opens, first-session exits, short satisfied visits, friend returns and D7 separately. Exclude unattended auto-advances from intentional actions. Log aggregate events, never message content. Set sample size from a pilot baseline and minimum meaningful change before launch. Follow [Roblox experiments](https://create.roblox.com/docs/production/experiments). Retain Quiet and the full log regardless of winner. Reject gains driven by confusion or pressure.

**Reserve.** Keep lavish per-drop celebrations for a player-requested reveal gallery or uninterrupted cash-out after farming. Revisit if players miss rare finds despite persistent inspection. Keep high-density combat readouts for training or build analysis. Retire a fixed reward-every-N-seconds schedule unless voluntary play improves without masking poor combat.
