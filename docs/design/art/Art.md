> Working snapshot from 15 December 2026. The [current direction](../ART-DIRECTION.md) records later corrections. Some original file names refer to private working documents.


# TOAT art bible

One page for how Tower of All Trades looks, with numbers a modeller and the Lead can build against. It joins the owner's art rulings (2026-12-14/15), Codex's Blender studies, and the canon visual board on main.

**Labels:**
- **[O]** owner ruling, quoted in the owner notes;
- **[C]** canon on GitHub main;
- **[S]** shown in a study the owner reviewed;
- **[P]** this session's proposal, still to prove in Roblox;
- **[A]** agent pick, which the owner can override.

**Authority:** gameplay docs on main win over this page. This page authorises no gameplay change.

The forest kit list and budgets are in Forest kit.

## 0. The look in one paragraph
Clean Cel light with a hint of Woodcut in the deepest shadows [O "cel primary with the slight woodcut inspo"]. It sits on recognisable blocky R6 bodies [C VISUAL-BOARD, O]. Surfaces have an eggshell finish: a shaped highlight carries the shine, never a gloss reflection [O]. Linework is anime-strong at silhouettes and overlaps, and thin inside [O]. Colour is confident, and it is never plastic, childish, clay-like, muddy or "AI-tendency" stiff [O]. Floor 1 is a medieval fantasy forest [O].

Anchor references, ranked:
1. The owner's dark high-collar profile screenshot.
2. Granblue Fantasy: Relink (V01) for cloth against metal and composition.
3. Wuthering Waves (V02/V05) for grouped hair and depth.
4. James Combridge's Roblox anime slice (V03) for what Roblox can actually reach.

## 1. Taste rules (what the owner accepts and rejects)
| Do | Don't | Source |
|---|---|---|
| Two or three large, coloured light families; a slightly softened terminator; a tighter edge at contact shadows | Uniform rounded shading, the "clay" read | [O] 12-14 linework, 12-15 hair checkpoint |
| Tapered contour on silhouettes, under overlapping cloth and against dark hair; thin marks inside | Heavy all-over outlines, scratchy hatching | [O] 12-14 anime linework, [S] archive |
| Eggshell response everywhere; satin only on chosen trim; highlight shapes that follow the form | Glossy clear coat, broad specular, plastic | [O] 12-14 surface finish, source of shine |
| Model the bends that change the silhouette or overlap; paint compression and secondary folds | Every crease in 3D, or no folds at all | [O] 12-14 body studies and drape |
| Hair as continuous sculpted faces with painted strand direction, value breaks and broken light; split geometry only where the contour or overlap changes | Added strands, "noodly", "wormy", "playdoh" ropes; locs-like ponytails | [O] 12-15 hair x5 |
| Locs as deliberate rounded structure, seated behind a level hairline | A widow's peak on Crown or Briar | [O] 12-15 |
| A restrained backlight that separates the outer edge | A rim that traces the whole body | [S] Backlight plates, [O] 12-14 |
| Varied slope, scale and grouping in scenery; vegetation where terrain supports it | An evenly spaced "toy set", no depth | [O] 12-14 cloth, depth and colour proof |
| Simple starter weapons with clean silhouettes | Decorative gold bits on the blade | [O] 12-14 |
| Less-cute faces (later) | Chibi or cute faces for now | [O] 12-14 |
| Pixel-free painted texture | Pixel or noise textures | [O] 12-14 Warrior revision |

## 2. Values and palette
**Value structure [P]:** five value steps, measured on a greyscale capture at the gameplay camera.

| Step | Use | Rule |
|---|---|---|
| V1 (darkest) | Contact shadow, Woodcut marks, ink | Only under overlaps and in deep forest gaps |
| V2 | Character dark mass (coat, hair) | The hero is **at least two steps** apart from what is directly behind them |
| V3 | Scenery shadow, foliage mass | The frame's largest area |
| V4 | Lit path, lit stone | Sits under the hero's feet, so the dark hero reads on the light road (Bellwood proves it) |
| V5 | Highlights, sky gap, landmark glints | At most about 5 % of the frame outside the sky |

**Floor 1 "Bellwood morning" palette [A, from the Bellwood study]:** these are start hexes for the proof, to be re-measured in Studio.

| Family | Lit | Shade | Notes |
|---|---|---|---|
| Canopy | `#8DBE5A` | `#2F5A3E` | Shade leans cool toward spruce, never grey |
| Deep forest | `#1E3A3A` | n/a | Gaps between trunks; carries the depth |
| Path dirt | `#D9B98A` | `#9A7A5C` | V4 road under the fight |
| Limestone | `#CFC6B2` | `#7F8496` | Cool reflected shade |
| Bark | `#6B4A36` | `#3A2A2A` | Umber family |
| Haze | `#A9C7C9` | n/a | Atmosphere colour |
| Landmark red | `#CF3026` | `#8E1E1E` | Bells and pennants only, see §6 |
| Lantern glow | `#FFC590` | n/a | Nearest lamp only |

**Character cloth and hide families [S Forms/palette.py]:**
- Wool: spruce `#147072`, pine `#103448`, pool `#399E96`, charcoal `#23223A`, carbon `#181725`, linen `#E8D5B6`, flax `#C99E79`, cayenne `#CF3026`.
- Hide: copper `#C98055`, honey `#E5A67D`, sepia `#71362E`, terracotta `#994633`, glow `#FFC590`, umber `#472435`.

**Shadow colour [S]:** every material keeps a little reflected colour in shadow (cool sky in the shade, warm bounce under the chin and brim). Never darken by mixing black.

## 3. Shading in Roblox (the hard part)
Roblox has no custom shaders, no Shader to RGB and no full-screen outline pass [C VISUAL-BOARD §06]. The Blender studies use all three, so the look has to be rebuilt from engine features. **[P] working method, still to prove:**

1. **Painted value maps.** Each asset's ColorMap carries its form shading: the cel bands, painted folds, strand direction and the shaped highlight. Albedo stays near-neutral under the tint channels (ASSET-CUSTOMIZATION). Engine light only adds the large key and cast shadows on top.
2. **Flatten the engine's soft gradient** with per-theme Lighting:
   - high OutdoorAmbient and Ambient;
   - EnvironmentDiffuseScale and EnvironmentSpecularScale low;
   - ColorCorrection for contrast and saturation;
   - a light Bloom on V5 only.

   Roughness is high (eggshell) and metalness 0, except satin trim at roughness about 0.45.
3. **Outlines:**
   - Hero, ally and bosses get an inverted-hull shell (a duplicated, flipped, slightly inflated mesh in V1 colour). It costs about +1× the triangles of the parts it wraps, so only the silhouette parts get one.
   - Scenery gets no hull. Painted contour lines go in its trim sheet instead.
   - `Highlight` is capped at 31 at once [to re-verify], so it is kept for UI emphasis, not the art style.
4. **Woodcut marks** are painted into the V1 band of the albedo, sparse, and only on deep folds and tree undersides.
5. **Backlight:** a painted rim strip in the ColorMap on the outward edges (shoulders, hair crown). The engine cannot place a camera-relative rim cheaply. On the hero only, an optional `Highlight` OutlineColor at low transparency is a cheaper test.

**Proof before scale [P]:** before any kit goes beyond greybox, one scratch place (not the TOAT place) tests these together:
- a sphere;
- the Warrior coat;
- one oak;
- one road segment.

Each is checked under the theme Lighting, at the gameplay camera and on a phone, for flicker, value separation and cost. This is the "one painted hair panel, one shoulder motion test and one foreground tree" step that Codex's archive names next.

## 4. Characters
**Bases [O, approved 12-15]:**
- `TOAT Base Bodies/Female.blend` and `Male.blend`, with six rigid parts and R6 pivots.
- The female arms are slimmed; both fits now have separate, height-aligned shoulders.
- Each body is 22,890 triangles. They are the fitting masters, not the in-game mesh.

**In-game character budget [P]:** one dressed hero, measured per character.

| Part | Triangles | Textures |
|---|---|---|
| Body (game version, under the clothes) | ≤ 5,000 | Shares the outfit sheet |
| Outfit (all layers) | ≤ 8,000 | 1 × 1024² colour + 1 × 512² normal (hero) |
| Hair | ≤ 3,500 | 1 × 512² |
| Face | Decal / Dynamic Head later | 1 × 512² |
| Weapon (each) | ≤ 1,500 | Shares the theme's 512² trim |
| Outline hull | about 3,000 | None |
| **Total** | **≤ about 20,000** | **≤ 4 unique** |

Roblox caps one MeshPart at 20k triangles (re-check on the import page). A full scene on the low tier is ≤ 150k triangles / ≤ 300 draw calls (stage-assembler §6), with the hero, ally, a wave of about 6 enemies and the boss on screen. So characters should total about 60k or less, and enemies are capped near 4k each.

**Fitting rules [O]:**
- Standard unscaled R6.
- Cosmetics are rigid accessories per body part, and each cosmetic comes in two fits (female and male) that either body can wear.
- Check every piece front and back, at rest and with the arm raised.
- Keep the scarf continuous from knot to free end. The scarf moves more than the coat tails.

Cloth motion (scarf, coat tails) is a skinned-bone accessory driven client-side by wind [P R&D: confirm skinned accessories on an R6 Motor6D rig]. Low tier falls back to a rigid pose.

**Hair [O]:**
- Six studies: Kestrel, Reed, Sable, Willow, Briar and Crown (see the archive table).
- Distance silhouettes pass. Close-ups of Reed, Sable and Willow still need the continuous-face rebuild.
- Hair takes the `hair` tint channel. Locs get a separate cuff tint.

**Faces:** they come later, as a separate study. The brief is "less cute" [O].

## 5. Starter outfit set (the five foundations)
Only the Warrior exists [S]. The other four are **[P] briefs** for the owner to pick from. Each follows one grammar: **one signature silhouette shape, one material contrast, two tint channels, and the canon primary weapon** [C WEAPONS].

| Class | Position [O] | Signature shape [P] | Material contrast [P] | Default channels [P] | Weapon [C] |
|---|---|---|---|---|---|
| Warrior | Front | Fur-collared split coat and long scarf [S Bellwood] | Wool against fur and leather | pine coat, cayenne scarf | Sword (clean blade, no gold [O]) |
| Ranger | Back | Short hooded half-cape over one shoulder, bracer | Waxed canvas against hide | spruce, flax | Bow |
| Mage | Back | Long two-layer robe with a high standing collar | Matte wool against satin trim | charcoal, pool | Magic Staff |
| Assassin | Middle | Fitted wrap with a long neck sash, asymmetric | Dark knit against oiled leather | carbon, terracotta | Dagger |
| Cleric | Middle | Tabard over a long tunic, with a stole | Linen against brushed metal clasps | linen, honey | Tome |

**Rules for the set [P]:**
- No two starters share a silhouette at gameplay distance (greyscale thumbnail test at 64 px).
- Class identity never relies on colour alone [owner audience rule]: shape and weapon carry it.
- Every starter is authored at "ordinary gear" fidelity, since gear keeps one base look across rarity [C expression-presentation].

## 6. Readability and protected colour
- **Reserved for combat [P, to agree with the UI/VFX sessions]:** saturated orange-red ground telegraphs and enemy-attack flashes. Scenery in the lane band (road plus 6 studs) may not use landmark red above 40 % saturation at ground level. Landmark red stays above head height (bells, pennants), matching the Bellwood study.
- Rarity, status and warnings use shape, icon and text as well as colour [C ASSET-CUSTOMIZATION].
- The scenery value step under the fight is always V4 (light road). Dark props stay outside the clearance band.
- Fog, glare, dense plants or particles never cover a warning [C environment-presentation §4].

## 7. Recolor channels [C ASSET-CUSTOMIZATION, P values]
Channels are primary, secondary, trim, accent, fabric, leather, metal, hair, eyes, emission and trail, each only where the asset needs it.
- Roblox SurfaceAppearance tints with Color and TintMask (one alpha mask) [C expression-presentation].
- A part that needs two independent tints becomes two mesh regions.
- Every asset passes three palettes plus a reset to defaults (canon gate 1).

## 8. Pipeline
Block → Spline → Polish in Blender, with 1 unit = 1 stud and −Y forward [S Bellwood readme], and `rbx_` names.

Before an asset reaches the Lead it must pass:
1. a greyscale check;
2. a gameplay-camera check;
3. its triangle and texture budget;
4. three palettes and a reset.

The Lead places final kits in the place under the same `StageKitsV1` ids. This session never writes to the TOAT place [boundary].

## 9. Open items
- [x] Owner: the Roblox shading method (§3): "Painted + flat light" (2026-12-15).
- [x] Owner: forest foliage: "Sculpted painted clumps" (Forest kit, 2026-12-15).
- [x] Owner: first kit: "Forest road kit first" (2026-12-15). Block pass done; Spline next.
- [ ] Owner: starter outfit briefs for Ranger, Mage, Assassin and Cleric (§5).
- [x] Both shoulders were aligned on 15 December by moving the separate R6 arms. Motion remains untested.
- [ ] Hair close-up rebuild for Reed, Sable and Willow [O 12-15].
- [ ] Proof place for §3 (needs a Studio slot that isn't the TOAT place).
- [ ] Codex's archive links `art/Decisions.md`, `art/References.md` and `art/Studies.md`, but none of them exist on disk. Its ART-DIRECTION.md is not on main either.
