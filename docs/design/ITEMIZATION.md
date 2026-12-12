# Equipment, cosmetics and titles

Status: selected working design, 2026-12-12. No implementation dependency; balance values are hypotheses. Older seven-rarity fixtures are historical and must not silently drive current drops.

## Equipment
Shared equipped gear persists through class switching; two weapons use the combat resolver's primary 100% and secondary 50% reference contributions, independent of currently wielded weapon. No character-level equip restriction, durability or enhancement failure. Item identity, intrinsic item level, rarity, rolls and optional set are separate from persistent slot enhancement. Cosmetics determine appearance; no requirement for a unique model for each stat roll. Use recolor-ready asset standards.

| Native equipment rarity | Secondary lines |
|---|---:|
| Normal | 0 |
| Rare | 1 |
| Legendary | 2 |
| Mythic | 3 |
| Secret | 4 |

Slot-specific primary; secondary lines may be any authorized stat at smaller relative scales, repeats permitted, soft slot preferences allowed. Accessories allow any eligible primary/secondary. Working primaries: weapon/hands ATK or MATK, head MDEF, chest HP, legs DEF, feet DEF/MDEF. Exact slot count and roll budgets require calibration. Secret uses dark purple and exceptional acquisition; never a necessary random gate. Preserve the owner's latest five-grade ladder; former Uncommon/Epic granularity can return only if it creates a meaningful choice rather than filler.

Drops from Adventure, dungeons and crafting, not a summon pool. Data-driven content-level/slot/rarity pools, modest class-aware weighting, explicit source eligibility, targeted crafting and deterministic upgrade paths. Rare gear must be useful without a matching set; 2/4-piece sets are candidate opt-in synergies. Do not force 6-piece or introduce mandatory sockets now.

## Improvement and materials
Persistent slot rank applies to the current item's eligible primary; reference +2% per rank additive, no blanket amplification of secondary stats. Preserve enhancement on replacement. Initial +10/+20/+30/+40 content windows and cost curves in [ADVANCEMENT-LADDERS.md](ADVANCEMENT-LADDERS.md) are comparison budgets, not level gates.
- Ore enhances slots; Refinement Ore improves existing roll value; Reroll Ore changes one selected secondary attribute identity. Show current result, possible range/pool, cost and proposed result before retain/replace decision. No destructive default or automatic premium spend. Initial prototype uses earned resources only.
- Advancement Ore remains a distinct rarity-graded milestone material if tests justify it; do not conflate it with Refinement Ore. Preserve its existing milestone concept and compare against a single Ore sink before finalizing. Salvage yields depend on rarity; exact values and item-level effects open.
- Item-specific advanced Enhancements remain a later optional mechanical layer, distinct from slot upgrades. No hidden increase in enhancement investment when changing gear.
- Material grades Normal/Rare/Legendary/Mythic/Secret when applicable; adjacent refinement 4:1 working rule, preview base equivalent (four steps = 256). Ordinary construction materials ungraded. No mandatory paid roll improvement.

## Inventory
Working equipment storage 25 +25 per Character Prestige; paid expansion candidate grants another 25 at 29 Robux (not live pricing). Other inventories avoid arbitrary small caps but implement actual safe storage limits and pagination. Author immutable item IDs; lock, favorites, preset reference and equipped state protect salvage and transfer. Preview ordered auto-dismantle filters; opt-in only. Durable overflow receives unclaimed eligible items, never silently deletes protected gear. At 48 hours and two items/hour, allow for 96 gear opportunities even with a full bag; rate/claim rules follow PASSIVE-ECONOMY.md. Batch ordinary materials, test repeated full-storage claims and safe recovery.

## Appearance and collection
Default vanity slots: Upper Body1, Lower Body1, Shoes1, Head1, Face1, Hair1, Accessories2, Misc1, Trail1. Suits occupy upper/lower, optionally shoes. Weapon, Companion and Mount appearance separate. Meaningful free creation, transmog candidate, Expression expands editing/layering without arbitrary paid slot limits (actual engine/security/readability constraints apply). Preserve named recolor channels from first creation, no effect on combat mechanics. See [ASSET-CUSTOMIZATION.md](ASSET-CUSTOMIZATION.md).
Retain Style Score concept: unique eligible cosmetic unlocks grant rarity-weighted points once, ranks 0–10, rank r needs 100+20(r−1), cumulative 1,900. Existing +0.5 percentage points to six main stats per rank, +5% cap, retained as a balance candidate only; equal attainable earned cosmetics, no bonus based on equipped appearance or purchased-only slot count. Five-grade candidate point weights 5/20/80/160/320 preserve previous rarity-relative weights after removing Uncommon/Epic. Test free attainment and whether collection power creates pressure to buy; if so keep ranks and replace stats with cosmetic milestones rather than discard collection progress. Count unique unlocks even after appearance changes; account vs per-save benefit must not duplicate.
Earned titles likewise retain modest bonus concept independent of displayed title; previous seven-grade ladder 0.5/1/1.5/2/2.5/3.25/4% maps to five grades 0.5/1.5/2.5/3.25/4% as candidate. Do not add every owned title indefinitely; test best eligible title contribution with an explicit cap or a separate capped achievement track. No final aggregate bonus chosen. No direct outfit/set stats or premium-only combat rank.

## Verification
Test item level vs rarity, 0–4 secondary lines, duplicate stats, both weapon contributions, slot replacement, retain-old reforge, salvage and material accounting, equipped/preset protection, overflow, independent cosmetic state and power attribution. Historical economy/advancement fixtures require migration to five rarity grades and Coins; no calibrated drop rates, costs or actual gameplay tests claimed.
