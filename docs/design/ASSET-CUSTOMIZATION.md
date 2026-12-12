# TOAT — Recolor-ready asset and UI production standard

Owner direction, 2026-12-12: when creating VFX, models, UI or other applicable assets, create them in a way that allows color customization through a future gamepass or entitlement. Design this capability into source assets now; do not defer it until customization ships. The goal is to avoid reauthoring assets later.


## Visual style and phased production
Owner target: anime-stylized Roblox, semi-realistic material/lighting response with restrained cel-like shading; avoid plastic/toy appearance and hyperreal detail. [Visual and media board](../references/VISUAL-BOARD.md) sets reference hierarchy, production examples and technical sources. Validate the style with one representative rig, material swatches, VFX and arena section after greyboxing; do not produce final maps before layout, combat, readability and performance pass. Compare supported Studio lighting/material options rather than assuming custom shader access. Player rig is R6 (owner-confirmed 2026-12-12). Preserve recognizable block-based character proportions; anime hair, face, modeled armor/clothing, materials and selective cel-like shading provide the style. Exact mesh styling, palette and final art remain open. Greybox with a plain R6 rig; establish R6-compatible attachment and animation conventions before polished gear, and check clipping, silhouettes, weapon grips and combat timing. Other creature rigs may differ. Do not rely on R15-only deformation or clothing support.

## Scope
All newly authored applicable content: character bodies, hair, eyes, cosmetics, accessories, weapons, Companion/Mount models, environments and decorations where appropriate, skill effects, Energy, auras, trails, particles, beams, lights, textures, UI themes, icons, gradients and animations that drive color. Not every color needs to be player-editable: identify channels that may be customized versus semantic, faction, accessibility, readability or otherwise protected channels. Do not silently make enemy telegraphs or rarity/status meaning ambiguous.

## Production requirements
- Store source files, layered masters, reusable material/texture masks, neutral or tintable base artwork where practical and provenance/licenses. Avoid baking final palette into the only available flattened texture, decal, mesh, VFX sprite sheet or icon.
- Define named, stable tint channels (e.g. primary, secondary, trim, accent, emission, Energy, trail, highlight); document defaults and target parts/materials. Channels should be semantic, not dependent on an artist's current hierarchy or file name. Use data-driven palette bindings and immutable defaults; separate cosmetic appearance from gameplay attributes and element identity.
- For models, plan independently tintable parts, surfaces or texture-mask workflows; preserve shading, material response and detail. Test the actual Roblox rendering path rather than assuming runtime recoloring of arbitrary texture maps is possible. If a runtime limitation requires alternate texture variants or separate parts, retain the editable source and document tradeoffs.
- For VFX, separate effect geometry/timing from palettes and bind supported particle, beam, trail, light and gradient colors through reusable parameters. Retain neutral-source textures and intentional fixed-color exceptions. Distinguish animation curves for opacity, brightness and hue. Preserve recognizable silhouettes and hazard signals under recoloring.
- For UI, use theme tokens and reusable styles rather than hardcoded widget colors; keep rarity, warnings, status and interaction states accessible through shape/icon/text as well as color. Keep original icon artwork or tintable masks; don't require re-exporting every menu for a palette change.
- Provide a consistent appearance descriptor/schema: asset ID, schema version, channel IDs, defaults, applicable controls, compatibility and entitlement metadata. Design for migrations, old save compatibility, resetting to defaults, and client previews. No custom color should alter hitboxes, skill damage, timing, collision or authoritative game state.
- Separate account entitlement from each character's saved appearance. Validate allowed values server-side, render safely client-side; user-supplied arbitrary assets are not automatically authorized. Support reduced VFX and accessibility settings independently of paid customization.
- Do not impose arbitrary premium vanity slot caps; research practical Roblox constraints and scalable rendering/visibility. Free character creation remains meaningful. The future Expression entitlement can expand design tools, not make recolor-ready asset architecture conditional on its launch.
- Apply this to prototypes where reasonable without blocking playability-first graybox work; before promoting an asset to reusable production content, satisfy the standard. Record any exception and its migration plan.

## Suggested acceptance gates
1. Show the same representative asset in at least three distinct palettes and restored defaults without duplicating the gameplay definition or manually editing the source between previews.
2. Verify color channels remain independent and do not unintentionally tint protected details.
3. Verify appearance survives save/load and supported character changes; older data with missing channels resolves to defaults.
4. Compare default and customized combat readability, colorblind indicators and reduced-effect mode; test on representative low-end/mobile hardware.
5. Confirm customization cannot change authoritative mechanics and entitlement validation cannot be bypassed.
6. Record asset source, editable palette path, known Roblox limitations and verification status.

These are design/production requirements and candidate acceptance checks, not a claim that the asset tooling exists or has been tested. Codex should evaluate the most practical implementation before choosing materials, texture workflows or UI technology.
