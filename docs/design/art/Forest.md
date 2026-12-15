> Working snapshot from 15 December 2026. The [current direction](../ART-DIRECTION.md) records later corrections. Some original file names refer to private working documents.


# Floor 1 forest kit

This spec lists the art kits that replace the greybox `forest` theme in `StageKitsV1`. It is a companion to the art bible.

**Who does what:**
- The Lead places the finished kits under the same ids in `ServerStorage.TOATKits.Road.forest` and `ReplicatedStorage.TOATKits.Scenery.forest`.
- This session models them in Blender and never writes to the TOAT place.

## 1. The budget we must fit (from StageKitsV1 CAPS, stage-assembler §6)
| Per stage | Low | Mid | High |
|---|---|---|---|
| Props placed | 25 | 50 | 72 |
| Scenery triangles | ≤ 40k | ≤ 90k | ≤ 180k |
| Scenery parts / instances | ≤ 80 / 120 | ≤ 160 / 240 | ≤ 300 / 450 |
| Unique kits | ≤ 8 | ≤ 12 | ≤ 16 |
| Unique textures (≤ 512²) | ≤ 6 | ≤ 10 | ≤ 16 |
| Ambient emitters | ≤ 2 | ≤ 6 | ≤ 12 |
| Server road (all tiers) | ≤ 60 parts, ≤ 20k triangles | same | same |
| Whole scene | ≤ 150k triangles, ≤ 300 draw calls | ≤ 300k / 600 | ≤ 600k / 1000 |

**Reality check:** the Bellwood study scene was 510k triangles over 870 objects (Bellwood readme). One Bellwood view costs about **13× the low-tier scenery budget**. The kit keeps Bellwood's composition (framed road, a midground landmark, a soft distant canopy). It rebuilds every piece at game cost.

## 2. Textures (fits the low tier's 6)
| # | Texture | Size | Holds |
|---|---|---|---|
| 1 | `forest_trim` | 512² | Bark, limestone, timber, iron, rope, painted contour strokes (trim sheet) |
| 2 | `forest_foliage` | 512² | Leaf clumps, fern, meadow flowers, red bells, grass cards (alpha) |
| 3 | `forest_path` MaterialVariant | 512² colour, 256² normal | Road surface on the server road's Ground |
| 4 | `forest_turf` MaterialVariant | 512² colour | Lane ground (Grass) |
| 5 | `forest_backdrop` | 512² | Painted distant canopy ring and sky gaps |
| 6 | (spare) | n/a | The landmark's own detail, if the trim sheet can't carry it |

## 3. Scenery kits [P]
- **Triangles** are the final art's target. Every kit stays under StageKitsV1's declared budget class or raises it with the Lead.
- **Tier:** the lowest tier the kit appears on. Low ⊂ Mid ⊂ High.

| id | Piece | Size (studs) | Triangles | Parts | Tier | Weight | Notes |
|---|---|---|---|---|---|---|---|
| `tree_a` | Oak, ordinary | 30–38 tall | 1,400 | 2 | Low | 4 | Trunk plus one clump crown. Shares the hero oak's canopy pieces |
| `tree_b` | Birch pair | 25–34 | 1,200 | 2 | Low | 3 | Pale trunks break up the dark edge of the clearing |
| `rock` | Limestone spur | 7–11 | 400 | 1 | Low | 4 | One bare face and one mossy top. The foot sinks into the ground |
| `bush` | Fern and meadow flowers | 3–5 across | 250 | 1 | Low | 5 | Alpha cards. A no-bloom variant comes from a texture-offset swap |
| `log` | Fallen log or hollow stump | 9–14 long | 350 | 1 | Low | 3 | Broken end turned away from the lane |
| `fence` | Two-rail fence | 8 × 3.5 | 150 | 2 | Low | 2 | Shared end posts |
| `root_bank` | Root bank verge | 12 long | 600 | 1 | Low | 3 | Shapes the path edge. Needs the verge band (§5) |
| `milestone` | Three-step milestone | 3.5 | 120 | 1 | Low | 1 | Carries the Warrior stencil |
| `tree_c` | Fir | 34–46 | 1,100 | 2 | Mid | 2 | Depth on ridges |
| `lantern` | Bell lantern on a post | 9 | 300 | 2 | Mid | 1 | One PointLight on High only, nearest lamp only |
| `crabapple` | Flowering crabapple | 15–21 | 1,000 | 2 | Mid | 1 | Marks old habitation |
| `wall` | Ivy wall run | 8 × 4 | 450 | 1 | Mid | 1 | Swap the broken end |
| `grass` | Grass clump cards | 2–3 | 60 | 1 | High | 6 | Fills under trees, never on the road |
| `firefly` | Firefly motes | n/a | 12 | 1 | Mid | 1 | One ParticleEmitter (existing greybox id) |

**Worst case on Low:** the eight Low kits, 25 props at the weighted mean of about 700 triangles, come to about **18k**. That is well under 40k and leaves room for §4.

## 4. Fixed pieces per stage (not prop slots) [P, needs the Lead]
These need small additions to the assembler. They go to the Lead as a hand-over, not an edit.
- **`landmark` slot, one per stage, all tiers.** The Bell arch (26 tall, 12 clear width, about 2,500 triangles) frames the exit beyond the boss, as in Bellwood. A bare-arch variant stands deeper in the woods on other stages.
  - **Hero oak (Bellflower oak, about 3,500 triangles):** used as a landmark on dungeon stages 10, 20 and 30.
- **`backdrop`, all tiers.** Three cylinder card rings (near, mid and far canopy) with sky gaps, about 1,500 triangles, one texture, and CastShadow off.
- **`verge` band.** Flat pieces from 0 to 2 studs off the road edge: root banks, worn paving patches, grass lip cards. They have CanCollide, CanQuery and CanTouch off, ≤ 300 triangles each, and stay on V3–V4 values. Today `PROP_CLEARANCE = 6` keeps every prop 6 studs away, so the verge needs its own slot list.
- **`maxPerStage`** on hero pieces, so the picker can't place two hero oaks.

## 5. Road [P]
- The server road stays the assembler's blocks and discs (≤ 60 parts) for collision and `World.groundY`. Art changes only its look:
  - `forest_path` MaterialVariant on Ground (StageKitsV1 road colour `150,128,96`, re-tinted toward path dirt lit `#D9B98A`);
  - `forest_turf` on Grass.
- The road shows no seams. Verge props hide the block edges.
- Value: the road is V4, so the V2 hero always reads against it.

## 6. Composition along path_a [P, Go Go Muffin road]
Path waypoints run x −18 to 16, z +30 to −372, width 14. The 4 waves sit at 82/161/240/319 and the boss at 437 [StageV1 via study].
- **Walk gaps (between waves):** framing trees on alternating sides, at a bigger scale near the camera side.
- **Wave pockets:** an open clearing feel with low props only (bush, grass, rock); nothing tall within 10 studs of the fight centre, so telegraphs stay visible.
- **Boss room:** the widest clearing. The landmark sits behind it on the camera axis.

## 6b. What the Block pass showed (2026-12-15)
**Source and setup:**
- File: `Gravitas RPG/Forest Kit/Forest Kit.blend`, rebuilt by `blockout.py`. Axes are Roblox (x, y, z) → Blender (x, −z, y), 1 unit = 1 stud.
- Owner picks are in force: painted cel with flat light, sculpted painted clumps, forest road kit first.
- Camera: the game's FollowCamera (pitch 26°, 30 studs back, 30° side yaw, vertical FOV 60).

**Findings:**
1. **The bottom half of the frame is turf.** The near verge on the camera side needs low ground cover (grass, fern, verge banks, paving patches) more than trees, so ground detail carries the frame [P: `grass` and `bush` move to Low, see below].
2. **Tall trees beside the road block the view down the S-bend.**
   - Keep tall kits (`tree_a/b/c`) on the far side of each bend and beyond 12 studs on the camera side.
   - Slots on the inside of a bend toward the camera take low kits only [P: the picker needs a "camera side" flag per slot, a Lead hand-over].
3. **The 14-stud road reads as a plaza against a 5-stud hero.** The art can't change width (combat uses it). So the `forest_path` texture paints a narrower worn track (about 6–8 studs) down the middle, with grass creeping in at both edges. The collision stays 14.

## 7. Done means
1. Each kit renders at the gameplay camera, in greyscale and in three palettes plus a reset.
2. The Blender counts are logged per kit, and the Lead re-measures `SceneTriangleCount` and `SceneDrawcallCount` in Studio (study proof step 4).
3. The Low tier on a phone shows the same framed road read as High, only sparser.
