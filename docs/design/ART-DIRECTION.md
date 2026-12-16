# Tower of All Trades · Art direction

15 December 2026 · Owner direction and original Blender studies

**Current target.** Clean Cel carries the light and color. Use a little Woodcut in selected shadows. Keep a recognizable R6 silhouette, confident color and the weight of real cloth. The two R6 bases are approved for fitting. Hair is a study. The interim UI and forest direction are selected. Roblox rendering and performance remain unverified.

[Decision history](art/Decisions.md) · [Reference library](art/References.md) · [Study notes](art/Studies.md) · [Visual board](../references/VISUAL-BOARD.md) · [Recolor standard](ASSET-CUSTOMIZATION.md)

## Reading order and authority

Use this page for the working look, the history for the reasons behind a change and the study notes to reproduce earlier tests. Earlier proposals remain in the archive even when superseded. The project design documents govern gameplay. These studies authorize no gameplay change.

## Lighting and drawing

- Use two or three large, colored light families. Soften the transition slightly, with a tighter edge at contact shadows. Keep the main planes clear when the camera pulls back.
- Stronger tapered contours belong on silhouettes, under overlapping cloth and against dark hair. Use thinner marks on interior seams and faces. Avoid scratchy hatching, heavy all-over outlines and pixel textures.
- Give surfaces an eggshell response. Reserve satin for selected trim. Place the shine with a designed highlight that follows the form. Avoid broad glossy reflections, plastic or clay. Keep a little reflected color in shadows.
- A restrained backlight should separate the outside edge without tracing the whole body. Keep dark sleeves distinct from the torso. Let the focal highlight carry the eye.
- Check a sphere, the folded collar, a portrait and the same character on the same street. Move the key, toggle the rim, swap palette and check the gameplay distance. Watch for shimmer, a fixed painted rim and lost shadow separation.

![Backlight comparison](art/light.jpg)

[Shading sphere comparison](art/sphere.jpg)

## HUD and graphic identity

The brief was to compare full compositions with placeholder subjects. Meridian was the favorite. Panel Break and Bellglass also led Signal and Cloudstep. Preserve open space over the route, a centered bottom Menu and a compact radial kit. Improve visual attraction through framing, rhythm, type and rare high-contrast accents. Keep navigation secondary to the encounter. Test the wave, boss and menu screens at phone and desktop widths. None of the five studies freezes a production UI.

[Current HUD proposal](../research/external-review/suggested-hud-design.md) · [Interaction studies](../research/external-review/interface-flows.md)

## First region and wardrobe

A medieval fantasy forest is the working direction. Bellwood tests the approach, clearing and stone arch. Keep a clear route through near framing, midground landmarks and a softer distant canopy. Vary the slope, scale and grouping of repeated forms. Place vegetation where the terrain supports it. Avoid an evenly spaced toy set. Check depth from the player camera before growing the kit.

![Bellwood study](art/forest.jpg)

The Warrior starter outfit is a promising basis. Use the high contrast of the dark profile reference, soft layered collar, diagonal pressure folds and fur that follows the collar. Model the bends that affect silhouette or overlap. Paint compression, secondary folds and surface variation. Keep scarf continuity from knot to free end. Carry trim with the fabric. The scarf should move more than the coat tails. Check collar, sleeve and shoulder clearance through motion. Keep the starter sword silhouette clean with no decorative gold pieces on the blade.

[Warrior collar study](art/cloth.jpg)

## Character fitting

![R6 pair with adjusted shoulders](art/bases.jpg)

Use the supplied Blender R6 reference. The current masters already include the 0.10125 stud lift on each blank head. Keep the six rigid parts and original rest pivots. Preserve the fuller R6 female surface. Follow its lower curve with tapered ink and a soft cel shadow. Fade the painted line into that shadow at steep angles. Place the curved eggshell highlights high and slightly inward over broader, softly lit upper planes. Keep the collarbone accents faint. [Compare the upper shading](art/upper-light.jpg). Let the two inner shadows meet briefly and soften at both ends. Use half the added shadow from the first outer curve pass. [Softer sides](art/soft-sides.jpg) · [Both bases in five colors](art/body-tints.jpg). One RGB control tints all six body parts and preserves the painted shading. Fade it below the shoulder to leave the upper arc open. [Compare the outer curves](art/outer-curve.jpg). Preserve the underlying spacing. [See the shading change](art/center.jpg). The base should suggest muscle and soft abdominal planes without bony ridges or extreme definition. The female torso has a gentler waist and two round contours blended into the rib cage. Preserve the slimmer arms. Both shoulders are aligned by rigid translation. Each female arm moved 0.019 studs inward and 0.039 down. Each male arm moved 0.005 inward and 0.035 down. No sculpting or welding at the seam. Neutral clearance passed. Movement is untested. Keep cosmetic choice open across both body fits.

Leave hair and face separate. Aim for a less cute expression when face concepts start. Reference faces guide styling only. The blank mannequins deliberately isolate fitting.

[Shoulder alignment close-up](art/shoulders.jpg) · [Head fit](art/head-fit.jpg) · [Contour comparison](art/contours.jpg) · [Fit results](art/Fit.json)

## Hair studies

![Six hairstyles](art/hair.jpg)
[Rear silhouettes](art/rear.jpg)

| Study | Shape and correction |
| --- | --- |
| Kestrel | Short male preview. Broken swept fringe and controlled angular tips. |
| Reed | Long male preview. High tie with a rounded gathered back. One directional fall with a few split tips. Avoid a flat nape and parallel ropes. |
| Sable | Short female preview. Pixie supersedes bob. Rounded off-center crown, cheek wisps, gaps in the brow fringe and an optional longer sweep over one eye. Study all three supplied portraits. |
| Willow | Long female preview. Sweep the fringe over one eye. Fork two broad locks at collarbone height and fan the longer back into uneven points. |
| Briar | A slightly messy natural afro above a clean taper fade. Keep the front level and blend the temples and nape. Avoid individual coil shapes. |
| Crown | Half-up locs. Distinct loc structure, roots seated behind a level hairline, softened temple corners and separate cuff tint. No widow’s peak. |

**Hair review.** Earlier layered cuts read well from afar but crossed at the forehead. The revised pixie and ponytail use continuous fringes. Sable’s part softens into the crown and Reed keeps the approved high tie. Willow needed more depth after the thick strands were removed. Carry the ridges down to the shoulder before separating the front and back. Keep the front turn gradual and check both profiles. Preserve the separate forms on locs.

[Willow shoulder fit before and after](art/willow.jpg) · [Compare the revised fronts and backs](art/fringe.jpg) · [Blender checks](art/Hair.json)

The three updated studies have an editable tip weight and Sway control in Blender. Twelve sampled poses cleared both bodies’ torsos and limbs. The remaining contact between separate hair components sits at Reed’s tie. Designs remain open for review.

## Production boundary

The editable Blender studies are local. The original previews here document a point in the exploration. A Blender shader, outline, transparency fade or shape key requires its own Roblox implementation and validation. Keep neutral value maps, independent primary, highlight and trim channels, defaults and a reset test. Test light and dark palettes on both fits. Prioritize one painted hair panel, one shoulder motion test and one foreground tree at player scale before multiplying variants. No Studio performance, animation or runtime recoloring claim follows from these images.


## Companion notes

- The [art bible](art/Art.md) and [forest kit](art/Forest.md) preserve the later working specifications. Painted cel bands and flatter engine light are the selected approach. Use sculpted painted clumps for foliage. Bellwood documents the earlier exploration. Widen the road and combat pockets, curve the path around features and concentrate density away from play space.
- [Interim UI decisions](art/UI.md) cover the later interface choices. Montserrat replaces the earlier type proposal. Keep placeholder icons until the Figma pass.
- Motion and VFX remain research only. Preserve finisher-only hit stop for light chains. Limit camera accents to meaningful hits. Use flat cel and ink over restrained glow. Reduced motion keeps two readable key poses and removes camera kicks, trails and follow-through.
- [Forest asset inventory](art/Forest-assets.csv) records the Bellwood study. [Body fit checks](art/Body.json) and [hair checks](art/Hair.json) describe Blender source meshes only.

## Linen wrap

Use a continuous cloth band as the female player’s base underlayer. The front has one shallow diagonal overlap. The back continues the same fold and the sides narrow below the arms. Give the garment its own tint and keep the fitting mesh intact. [Linen study and dyes](art/linen-wrap.jpg).

[Linen wrap fitting instructions and local source location](art/linen-wrap/README.md) · [Blender checks](art/linen-wrap/Checks.json)

## Face study

[Six expressions on the R6 head](art/faces/README.md) · [On-head comparison](art/faces/Heads.png) · [Matched palette](art/faces/Expressions.png). Two neutral, two feminine and two masculine choices per slot. Keep every combination open. The six faces are accepted as a working baseline. Keep the default spacing. The owner cites Black Desert and Where Winds Meet for customization depth. A modest eye spacing slider with reset is a proposal for later testing.
