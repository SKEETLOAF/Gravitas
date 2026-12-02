# Equipment and cosmetics
Updated 2026-11-26. Overall itemization direction approved; exact rolls and costs open.

Prestige labels denote intended progression ranges/release windows, not mandatory lineage prestige; shared system access uses Character Level and usually adventure-stage clears. See PROGRESSION.md.

## Item identity
Equipment does not require individual wearable models; cosmetics determine appearance. Shared weapon-family visuals recommended. Class-relevant loot picked up during adventure. Gear sets grow stronger and more varied with progression. Item level and rarity separate. Existing slots in [Combat](COMBAT-FOUNDATIONS.md). Primary equipped weapon contributes 100% stats; secondary contributes 50% independent of wielded weapon. Starting multiplier subject to balance testing. Future items/relics (relics introduced in Prestige II) may enhance talent effects beyond normal investment; prior effective-rank concept requires reconciliation with single-purchase nodes (TALENTS.md). No specific affixes approved.
- Standard equipment has slot-specific primary attribute; accessories may roll any primary attribute.
- Secondary attributes may be any stat at smaller relative scale, with slot-favored probabilities permitted, never mandatory restrictions. Primary/secondary overlap and repeated secondary types allowed. Each rarity adds exactly one secondary line.
| Rarity | Secondary lines |
| --- | ---: |
| Common | 0 |
| Uncommon | 1 |
| Rare | 2 |
| Epic | 3 |
| Legendary | 4 |
| Mythic | 5 |
| Secret (dark purple, gravity/dark matter aesthetic) | 6 |
Primary line separate. Exact rolls, rarity value ranges and drop odds open.
Proposed slot primaries: weapon and hands ATK or MATK; head Magical Defense; chest Health; legs Defense; feet Defense or Magical Defense; accessories unrestricted. Exact mappings except accessory rule open.

## Equipment development
Slot enhancement carries investment across replacements. Item-specific attributes remain on individual item. Mixed set bonuses supported; proposed 2/4/6 thresholds where appropriate, early stat benefits and later mechanical synergy. No named sets/values finalized.
Recommended ordinary drops, dungeon set rewards, targeted acquisition/crafting through dungeon materials, salvage, class-aware loot preference across equipped classes. All equipped gear is shared and unchanged when switching classes. No offline equipment. Default auto-pickup and recommended equip; optional filters and opt-in automatic salvage, protect locked/saved items. No mandatory extra gem/socket systems established.
Reforge/Recast (Prestige 0 unlock, owner-confirmed): use a shared reforge material to change all or selected attribute identities, reroll existing value to seek higher roll. Show current value and min/max ranges plus replacement pool before rolling; preview costs and probabilities, consider line locks and retain-old option. Exact rules and whether Reforge and Recast are separate operations remain open.

Equipment Enhancements are slated for Prestige II (owner direction, responding to the proposed conditional equipment enchantment system). Exact mechanics and naming remain open; distinguish this future system from ordinary slot enhancement and Prestige 0 Reforge/Recast, neither of which is moved by this decision.

## Cosmetics and Style Score
Owner replaces individual cosmetic statistical bonuses with a Sword x Staff-inspired permanent Style Score collection progression. Cosmetics retain the seven equipment rarity tiers (Common through Secret). Acquiring cosmetics advances a shared 0/100 Style Score bar (owner-confirmed), and higher rarity contributes more progress. Owner confirms a maximum of 10 Style Ranks for now, with a small permanent bonus at each rank. Owner approves Rank 0 starting at 0/100 and increases the XP requirement by 20 after every rank-up (owner-confirmed). Cost to attain rank r = 100 + 20*(r-1); ranks 1–10 cost 100/120/140/160/180/200/220/240/260/280 respectively, totaling 1,900 XP at Rank 10. Overflow carries across rank thresholds. Each rank grants +0.5 percentage points to each of the six main attributes (+5% at Rank 10), not soft attributes. Track lifetime Style Points beyond the rank cap for future expansion without additional combat bonuses. Style milestones grant modest collection-wide statistical benefits independent of currently worn appearance; players can freely choose what to wear. No direct cosmetic-specific or outfit-set statistical bonuses. Recommend counting each unique unlock once, with accessible free acquisition paths and bounded cumulative combat benefits; duplicate handling, final Secret weight and eligible cosmetic categories remain open; initial 10-rank cap and main-attribute rewards confirmed. Owner requires Style point contributions in multiples of five. Owner specifies doubling Style contributions 5/10/20/40/80/160; mapped in ascending order from Common through Mythic, with Secret 320 inferred as the next doubling step pending confirmation. Overflow above the current rank's XP requirement carries forward; rank rewards and cap defined above. Direct purchases, summons and earnable free spins remain acquisition options. Categories may include outfits, hair/accessories, weapon skins, auras, animations and companion skins. Exact odds and catalog open.

## Titles
Owner confirms earned titles grant small statistical bonuses comparable in scale/purpose to cosmetic bonuses. Titles retain the seven equipment rarity tiers and the existing working title bonus ladder (Common 0.5%, Uncommon 1%, Rare 1.5%, Epic 2%, Legendary 2.5%, Mythic 3.25%, Secret 4%; +0.5 percentage points ordinary tiers, +0.75 at Mythic/Secret). Title bonuses remain separate from Style Score unless owner later changes this. Target attributes and aggregate limits open. Recommend ownership-based bonuses independent of the displayed title, with cumulative limits to prevent uncontrolled stacking; exact ownership/equip behavior, caps, acquisition categories and values remain open. Class Mastery, achievements and milestones are established title reward sources (PROGRESSION.md).

Proposed economy reference (2026-12-02): [REWARD-ECONOMY.md](REWARD-ECONOMY.md) and [economy-reference-v1.json](fixtures/economy-reference-v1.json) specify candidate individual kill rewards, conditional equipment odds, persistent slot costs, reforge/recast, collection guarantees and offline accounting. Twelve standalone arithmetic comparisons passed; final values, acquisition rules and measured economy balance pending. This does not authorize live monetization or change previously approved mechanics.
