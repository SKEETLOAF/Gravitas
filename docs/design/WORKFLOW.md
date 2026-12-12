# Design notebook workflow

Current project identity: **Tower of All Trades (TOAT)**, formerly Gravitas. See [Power Level and combat readiness](POWER-LEVEL.md) for total build-power calculation requirements.

> **December 12 review handoff:** Read [REVIEW-BASELINE.md](REVIEW-BASELINE.md) first for the latest consolidated owner direction and known conflicts, [ASSET-CUSTOMIZATION.md](ASSET-CUSTOMIZATION.md) for recolor-ready production standards, and [CODEX-REVIEW.md](CODEX-REVIEW.md) for independent review instructions. Existing specifications below retain useful detail but contain older assumptions pending reconciliation. Do not implement conflicting rules without reviewing their provenance.

- Start with [current direction](DIRECTION.md) and the [master tree](MASTER-TREE.md). The master tree is a stable index, not a commitment or release schedule.
- Keep one canonical system document per subject. When a decision changes, edit its current rule in place, update affected cross-references, and remove obsolete alternatives or examples that no longer help. Git history retains previous versions; do not append chronological correction logs to active specifications.
- Distinguish Established (owner-confirmed), Proposed (under review), Future (deferred), and Open (not yet decided). Never silently promote assistant examples into canon.
- Maintain [design learning notes](DESIGN-LESSONS.md) as critique, reference comparisons and tests reveal reusable principles. Consolidate lessons separately from canonical rules; distinguish preferences, hypotheses and verified results. Reuse lessons when reviewing subsequent kits.
- Preserve meaningful unresolved alternatives and implementation questions, but avoid repetitive recaps, speculative filler and redundant copies of specifications.
- Keep this project separate from ORBIT!, OMDB and other Roblox concepts. Do not import their mechanics without approval.
- Maintain concise README navigation and stable branch IDs. Validate links, current terminology and contradictions after changes.
- Optional depth is a game-wide requirement; ordinary play should not require detailed mechanical knowledge.
- Current combat deliverable: [combat resolution contract](COMBAT-CONTRACT.md) and [arithmetic fixtures](fixtures/combat-reference-v2.json), proposed formulas and twenty standalone JS checks; no Luau/Studio validation. Next action/automation contract and owner review of combat conventions.
- [Action/automation contract](ACTION-AUTOMATION.md) drafted with 32 acceptance scenarios; scenario implementation/Studio testing pending. Attribute extensions carried as working baseline following owner's go-ahead, not final tuning. Next: owner review of automation choices and reference progression/balance.
- Current priority: follow [development roadmap](DEVELOPMENT-ROADMAP.md) to define launch scope/player journey and complete shared combat/automation contracts. Talent economy/access and skill inheritance approved; talent effects, milestone perks, numerical balance, hybrid cap, presets and stacking remain open. Ten class drafts structurally verified, not gameplay-tested. Future kit design follows validated shared contracts.
- No gameplay implementation is represented by this design notebook.

## Playability-first production
Owner approves prioritizing entertaining playable gameplay over full aesthetic polish. Use [launch scope](LAUNCH-SCOPE.md) and [first playable](FIRST-PLAYABLE.md) as the working handoff; keep proposed scope/fixtures separate from approved mechanics. Combat timing, readability and feedback remain early requirements. FP00–01 can begin with actual workspace/tooling inspection while remaining contracts are reviewed. No implementation or Studio tests are claimed.

## Legendary class skill weapon compatibility
Owner direction (2026-11-27): both native Legendary Core Skills and both native Legendary ordinary active skills of a class must work with either of its compatible weapons; no mandatory single weapon for class-defining Legendary skills. Preserve normal skill acquisition and class eligibility. Use weapon-appropriate choreography and skill-defined range, without requiring another equipped weapon. Dedicated weapon skills remain weapon-specific; existing Normal/Rare starting-skill restrictions are unchanged pending further owner direction. Rarity advancement improves scaling without changing original compatibility (owner-approved). Test both weapon loadouts and inherited skill eligibility; do not infer universal cross-class access.
