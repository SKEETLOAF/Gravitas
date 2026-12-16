# Study notebook

The following local study notes are historical snapshots. Later choices in [the working direction](../ART-DIRECTION.md) supersede earlier alternatives. File names refer to the editable local studies. Private media stays in the vault.


---

Local source **HUD-study.md**

## Tower of All Trades · HUD study · 14 December 2026

Open TOAT.html locally. Use Compare all to judge the same moment across five treatments. Select a view, then change the encounter or switch device. The bottom Menu trigger opens the last previewed menu, starting with Quick. Keyboard shortcuts are 1–5, the arrow keys and M. Full screen keeps the controls outside the image.

The owner asked for whole-screen concepts and placeholder subjects. Nothing here picks a production look. The greybox hall, R6 figures, inventory markers, stage values and desktop key hints are illustrative. The HUD uses the active Mage kit, a reserve Cleric and a separate ally. The wave and boss screens are independent snapshots. Menu destinations, gear and combat are pictures.

### What to compare

1. Meridian uses open rings and a joined class switch. Check how quickly your eye comes back to the road.
2. Panel Break makes a crit feel like a page turn. The active wave sits above the fight, then moves aside for the boss. The burst takes more space than the other damage styles.
3. Bellglass carries one pointed arch through identity, spells and Expedition. Check whether the book feels like the main Menu or suggests Journal.
4. Signal treats the wave count as a five-step climb. Check whether the next step reads from the corner of your eye.
5. Cloudstep gives the route its own place above the action. It separates the three spells by color and symbol. The extra marks trade more space for easier counting.

### Reference anchors

- The latest owner correction in the Gravitas HUD proposal sets the centered Menu and compact radial kit. The proposal is a design study.
- The TOAT vault owner boards 18–29 are useful for spatial continuity. Grade okay as visual targets. The vault taste study grounds the centered path and the small ivory accents.
- The Wuthering Waves duel and Granblue Fantasy Relink party frames in the vault are good references for keeping silhouettes separate from feedback. The Go Go Muffin path image is a good reference for reading the route during Auto. These are reference points only. The screens contain original shapes.

### Review and next check

Good for concept comparison. The first pass repeated the stage layout too closely, split the book label and placed damage over the guardian. The revised set changes the progress layouts, keeps Menu intact and shifts boss damage to the side. The gallery was checked in Chrome including a landscape preview at 844 × 390. Secondary numbers remain small there. Device touch targets, native safe areas, text scaling, motion and live combat density still need a Studio prototype.

**REC · low effort** Compare Bellglass with Meridian by alternating 3 and 1 during Boss. Keep the arches and try the joined class switch if the reserve class reads too far from Mage. This is a single control group change.
**REC · medium effort** If watching Auto is the priority, try Signal’s rising wave markers in the Bellglass hanging banner. That needs a shared wave state and a layout check on narrow phones. Keep only one wave readout.

Local handoff · The game and shared branches are untouched. The HTML includes the original vector drawings. Desktop and phone snapshots are in the ZIP. The next decision is what feels right for TOAT and which single look to take into a playable readability test.


---

Local source **Visual Lab/Readme.md**

## Tower of All Trades · The last dispatch

Independent visual lab · 14 December 2026 · No production decision

Start with the linework comparison, earlier finish study, all four scenes, portraits and lighting controls. The same R6-shaped courier, beacon, stair landing and camera give a fixed comparison. Small changes to the cut of the coat and silhouette are deliberate. No third-party meshes, textures, uploads or paid generators. The reference sheet links to the owner's local image vault, so its images need that PC. All renders and models work independently of those references.

### Line and value revision

The first and third phone references guide this pass. The dark framing around the first face and the fine separations in the third outfit are useful. The second image uses more texture contrast than this small revision calls for. Keep the earlier eggshell material and shaped highlights. Improve the anime read through tapered hair lines and lower eyelids, slightly deeper shadow steps and tighter corners at cloth overlaps. The camera, tint, lighting and reflections stay fixed.

Afterglow’s final contour width increased from 0.89 to 1.16 pixels in Freestyle. The cel mix on most clothing moved from 77% to 81%. Skin gets half the change in band contrast, and the transition remains soft. The scarf bevel is 30% narrower. Freestyle outlines are visible in Render Image. Eevee’s rendered viewport shows the physical and material changes. These outline and shading settings have not been reproduced in Roblox. The Finish board preserves the earlier material-only comparison.

### What to keep testing

The owner liked the cel light and asked to soften it a hint, then add slight highlights. The working interpretation uses broad shadow areas with narrow transitions. Real light changes those areas. The strongest highlight belongs to the eye and clasp. The current pass uses a broad eggshell response on the hair and cloth, with satin reserved for raised trim. The hair uses roughness 0.76 and specular level 0.14. Trim uses 0.58 and 0.20. A light-driven highlight follows selected planes independently of the low surface reflection. In the Shader Editor the Paint strength node adjusts it. The comparison removes the paint pass and modeled hair, clasp and cuff accents in the middle image, keeping the eyes readable. Small modeled glints supplement that light, so a few glints stay fixed under relighting.

| Study | Shape, material and light | Trade-off |
|---|---|---|
| 01 Sunlit vellum | Paired curved shoulder plates, shorter hem, warm brushed trim, grain in the ivory cloth | Best separation of cloth and metal here. The hair still has busy internal lines. |
| 02 Moon tide | Three rising fins per shoulder, longer wind layers, open offset dial and blue rim | The beacon is easy to find. Dark sleeves and boots merge in the lower values. |
| 03 Red edition | Sharply cut epaulettes, pointed tails, hatching, hard flecks, paper sky and red disc | Strong page silhouette. The high-frequency grain risks shimmer at game distance. |
| 04 Afterglow | Rounded mantle with feather pleats, ink-dark hair, cool shadows, warm rim, turquoise clasp | Recommended for the next lighting test. The pleats and laces are expensive detail. Check hair separation at combat distance before keeping them. |

Good as art studies. The lighting board isolates the main variables. Switching the sun from left to right moves the cast shadow and changes the face and chest. The moon and clouds are painted scenery and stay fixed. Turning off the cel mix and Freestyle reveals the underlying low-reflection surfaces. That control still uses Blender materials, scene lights and modeled accents. It is not a Roblox simulation. In the recolor test the hero coat, lining, secondary fabric, hair and streaks change while the wick, eyes and light rig stay fixed.

### Editable files

Open **TOAT - Visual Lab.blend** in Blender 5.1. The Scene selector contains the four studies. Choose Courtyard for the full figure or Tailoring for a portrait. The third camera is a spare exploration view. Use Render Image for the final outlines. Rendered viewport shading shows the live materials without the final Freestyle pass. The file contains only the laboratory scenes. The original default scene is still in the live window.

Each courier has six named rigid parent pivots. Move those parents to inspect the layers. This is a static proportion study. There are no Motor6Ds, weights, tested animation clearances or gameplay attachments. Body proxies have small clearance and clothing offsets. The plinth, trim, dial, framing, plants, textile folds and hair remain editable. Curves, beveled parts and solidified panels have deliberately been kept separate. Flat background layers and thin grass are composed for this camera. They will reveal gaps from arbitrary angles.

In a material's Shader Editor, the RGB node labeled **TINT** sets its base color. Use the JSON defaults in Source to restore it. The shared material can affect more than one object in the same study. Duplicate the material to split an individual part. Sky uses a separate gradient. The named channel, default and scope are stored on the materials. Cosmetics and the environment are art controls only. No gameplay status meaning has been assigned. Each study has its own materials.

The lighting path is white Diffuse BSDF → Shader to RGB → color ramp → multiply by tint and surface variation → emission mixed with Principled. Afterglow uses a roughly 0.046-wide blend below each band boundary, an 81% cel mix for most surfaces and 45% on the trim. The 0.087 radian sun, soft fill and narrow specular window support rather than replace that shading. These are local EEVEE settings. To change the direction, rotate the Sun named Key. The ramp reads the resulting light. The stored sky disc remains art-directed.

**Source/lab.py** contains the geometry, palette tables, lighting, tests and reduction code. The saved blend needs no script to use. To regenerate in a fresh visible Blender document, open lab.py in the Text Editor, set ROOT to an empty local output folder and append rebuild() before running. The script writes the lab file and JSONs. Call checks() or small_beacon() afterward for the controls or GLB. Use a fresh folder to preserve existing outputs. The optional sheets.cjs helper lays out existing PNGs with Node and sharp from the original workspace root.

### Measured cost

Counts include evaluated bevels, solidified cloth and curves. They describe Blender source pieces. A source object count is not an engine draw-call measurement.

| Study | Courier triangles / pieces | Dial triangles / pieces | Entire scene triangles |
|---|---:|---:|---:|
| Sunlit vellum | 27,608 / 219 | 10,860 / 46 | 64,656 |
| Moon tide | 27,464 / 217 | 11,096 / 47 | 64,748 |
| Red edition | 18,092 / 229 | 5,752 / 46 | 38,656 |
| Afterglow | 28,680 / 231 | 10,860 / 46 | 65,728 |

Before the finish revision, 1200 × 1050 EEVEE stills took 4.36–4.93 seconds each on this machine after setup. Detail stills took 3.92–4.39 seconds. Shader compilation can add time. These are offline render timings. Runtime frame time, memory and device costs have not been measured.

**Beacon.glb** is the transfer test. Reduced curve sides, fewer arc samples, simpler bevels and grouping by channel cut 10,860 triangles to 2,256 across six meshes. The mesh totals after reimport into Blender were 88 stone, 88 edge, 492 ink, 1,108 trim, 40 primary and 440 light. The GLB uses flat material factors and no UV textures. The source contains the procedural grain. The reimport view shows what survives. Scale, normals, emissive response and tint must still be checked in Studio. Vertices are duplicated across triangles in this diagnostic export.

### Roblox path and estimated effort

Roblox's general mesh requirements specify a 20,000-triangle ceiling for an individual general mesh and separate requirements for avatar items. Do not collapse the entire courier into one object. Group by moving limb and material, simplify hair and laces, then test import. No production UVs, baked maps, LODs, collisions or rig validation have been completed.

1. **REC · half to one artist-day** for a lighting comparison in an isolated test place. Use the beacon and one mantle. Try directional sunlight with cool ambient fill, adjusting shadow softness under Realistic lighting. Match highlights at arm's length and player distance with shadows on and off. Do not assume EEVEE's light quantization or Freestyle transfers. Fail the test if the face disappears or the accents read as glossy plastic.
2. **REC · one to two artist-days** for a single courier material and geometry pass. Bake neutral fold values and selective ink accents separately from color. Keep the main shadow direction out of those maps. Try split tint regions, restrained roughness and a small emissive mask using Roblox PBR textures. Check a second tint and a moving light. Reserve a complete rig and animation pass until this reads well.
3. **REC · half to one engineering day** to reuse the channel manifest and reduction checks. Validate missing bindings, texture assignments and triangle counts automatically before export. Estimates cover exploratory work only.

### Reference anchors and handoff

- Primary owner anchor, high fit — vault image 08 in two lights. Images 03 and 05 add R6 clothing mass and layered silver details. The latest shared phone screenshot informed the dark fabric and tapered highlights. No subject from the screenshot was modeled.
- Good fit for material separation — the vault's Granblue Fantasy: Relink art and 3D example. Good for soft edge light — the local Wuthering Waves close-up. The original path composition and sky colors also draw on vault images 13 and 16.
- Good for graphic contrast — Metaphor: ReFantazio and the art-direction interview. Red edition experiments with editorial diagonals and open paper-colored space.
- Project inputs — the main visual board and recolor standard. No canonical game or Studio place changed.

The first proof crowded the dial and scarf. The final framing separates them. A second pass removed the hard cutoff above the portrait camera and raised the dark hair values. The remaining question is whether the softened bands hold up under ordinary Roblox lighting on a moving R6 figure.




---

Local source **Passage/Readme.md**

## Windward Stair · Tower of All Trades
Independent color and lighting study · 14 December 2026

Start with Backlight. Left is the original key, right adds the light from behind and a shaped edge. Compare switches the same view between sphere, cloth and distance. Keys 1–6 select individual studies, 7 shows the pairs and 0 shows the original four. Keep Plates beside the viewer. Plate 01 through Plate 06 are individual collages. The original reference pinboard, Intent.html, depends on the local vault and the owner's attached image. Everything else works offline.

### Decision under study

The owner preferred Clean Cel and Woodcut and asked to see both backlit. The model is a stand-in. Its dark sleeves and pale folded collar take their cue from the first owner profile screenshot. The saturated blue, vermilion and pearl are study choices. The original color samples test a shared light rig. The four style samples hold local color, camera and form constant while varying light, texture and tonal treatment. The sky, stone and atmospheric palette also change between styles. Compare a backlit version with its own original to isolate the lighting pass.

| Plate | Main change | Check in the wide frame |
|---|---|---|
| 01 Clean Cel | Narrow light bands, dark thin lines, upper-left daylight | The face and folded collar stay distinct. |
| 02 Gouache | Warm side light, broad shadow, directional flecks and restrained outline | Stone and fabric share a softer texture. The hem loses some definition. |
| 03 Woodcut | Hard raking sun, compressed tones, hatching inside shadows | Stairs and shadows read clearly. Ink can swallow the outside arm. |
| 04 Vesper | Cool rear sun with a violet fill and luminous openings | Strong depth in the tower, low detail on the dark coat. |
| 05 Clean Cel + rim | Cool rear light, gentle cyan band | Most readable everyday option. Look at the hair and right sleeve against blue stone. |
| 06 Woodcut + rim | Warm rear light, stepped amber band | Strong silhouette, with a brighter patch on the path. Check that it stays subordinate to the figure. |

**REC** Try Clean Cel's light bands with Woodcut's selective hatching in one shadow tone. Limit the next pass to a sphere and coat under a moving key. A small shader and camera test should be enough to catch flicker before committing to a look. No equipment or cosmetic production decisions are implied.

### Editable sources

Windward Stair.blend holds the originals and the palette sphere. Backlight.blend holds the two favorites plus their sphere scenes. Blender uses Daybreak as the internal name for Clean Cel. C scenes contain the courier and the perspective street, S scenes contain the matching sphere. Use Render Image for final contour lines. The saved cameras are Stair for the full scene and Face for close work. In each C scene the camera angle and architecture match. The narrow test street is intentionally staged for this view. It is not a complete level. The environment uses physical piers, tiers of arches, lamps, a raised walkway and a tower cluster. The painted sky and cloud layers stay fixed. The 3D geometry, lines and materials were authored locally in Blender. No external meshes or textures were downloaded.

The sphere material uses a white diffuse light measurement, a colored ramp, restrained rough-surface lighting, a stylized grazing color and a fine contour. Edit the ramp labeled Light in the Shader Editor. In the two backlight scenes, adjust the area lamp named Backlight. Its power also drives the brightness of the painted edge. The painted side is defined independently by a dot product against a fixed direction. Moving the lamp alone will not rotate that mask. The sphere lamp has lower diffuse spill so the floor does not compete with the edge. The collar and cloth use the same palette families. No glossy clear coat.

The Blender files stand alone. For rebuilding, run studio.py then passage.py in the same Python namespace inside a fresh visible Blender window with ROOT set to a writable folder containing Plates. Call sphere() and ball_test(), then studyball(j), frame(j), render_frame(j), master(j) for j from 0 to 3 in sequence. Run export_set() before back_shots(0), back_shots(2), export_set(True). Source/editions.cjs and plates.cjs arrange existing renders with Node and sharp from the directory containing Passage. The layout commands are node Passage/Source/editions.cjs base, node Passage/Source/editions.cjs rim and node Passage/Source/plates.cjs.

### Scope and limits

The 1920 × 1080 full shots took about 10–12 seconds per frame after setup on this workstation. The main sheets are 4008 × 2698 pixels. These are EEVEE illustrations. The reference character has rigid R6-style parent pivots. Its clothing is a temporary silhouette test. No weight, movement, collision, device performance or Roblox shader parity is claimed. Freestyle contours, Shader to RGB, generated-coordinate hatching, camera-distance haze and driven edge color are Blender techniques. The next engineering proof would isolate the light response, a neutral fold texture and an independently tinted rim under actual Roblox lighting. Static screen composition cannot establish how well it will work in motion.

The original game and prior visual lab remain separate. The owner vault's garden path and moonlit architecture informed the route and haze. The four treatments are alternative readings of the same subject. Visual review corrected a floating foliage layer, a bridge that crossed the distant spire, and excessive backlight spill in the sphere setup.


---

Local source **Bellwood/Blender/Readme.md**

## Bellwood · First ascent

Open **Bellwood.blend** in Blender 5.1 and select Rendered shading or press F12. The EEVEE materials use Shader to RGB. Solid shading displays the base colors only. The road camera frames the clearing and On the verge gives a closer view. These are independent scene files. No external textures or linked rigs are needed.

| File | Where to start |
| --- | --- |
| Bellwood.blend | Frame 1 shows the Warrior. Frame 2 restores the neutral fit. Frame 3 turns the same rig toward the bell. These are poses for review. |
| Warrior R6.blend | Standalone character with a studio floor. Use frame 2 to fit new clothing. Switch between the front and back cameras. |
| R6 fitting.blend | Six bare part envelopes on a one-stud grid. The rectangular head shows the whole part envelope. The dressed version has a separate rounded visual shell and keeps the head box hidden from render. |

### Scale and fit

One Blender unit equals one stud. The character faces minus Y with Z up. In Roblox width × height × depth, torso is 2 × 2 × 1, each arm and leg is 1 × 2 × 1, head is 2 × 1 × 1. The standing envelope is five studs high. The measurements in scene report.json use Blender X, Y, Z order. Standard.json preserves the source Roblox axes. The HumanoidRootPart bone is the rig root.

The starting armature came from the local LihFolk R6 Blocky reference. The arm and leg pivot offsets and head bounds were corrected against the local Normal R6 joint and part measurements. Each body part has rigid weights. The cosmetic anchor empties are bone-parented. Use the armature in Pose Mode to check fits. The helmet and hair clearance check should use both the visible shell and the head envelope. Keep clothing separate when adjusting the fit.

In the Shader Editor change RGB nodes labeled Recolor. For the scarf, change the red fabric and vermilion highlight together. The fixed right knot, one forked tail and two repair loops are shared across both views. The contact wash on the dirt is centered on the presentation mark at the origin. Reposition that shader mask if moving the character. Some scenery casts reduced shadows for the illustrated composition.

### Scope and checks

The study covers one road bend with a bell arch, oak, lamp, milestone, flowers and layered forest. The backdrop is arranged for the road cameras. The lodge and bridge are outside this slice. Clean Cel lighting carries the forms. Woodcut shading appears mainly in the darker parts of the outfit.

Verified the six mesh dimensions and centers at rest and six joint pivot positions. Reopened each saved file as a Blender library and checked its camera, armature, body meshes and pivots. The forest scene evaluated to 510,251 triangles over 870 visible geometry objects, with 13,196 triangles in the largest evaluated object. The source models remain editable. The counts describe this Blender study only. There is no Roblox import, device measurement or walk-cycle clearance test.

**REC** Check the shoulder, cuffs and split coat against one walk loop before adding equipment variants. This takes one rig and one motion pass.

**REC** For a Roblox trial, start with the foreground oak, one grass cluster and the arch. Instance repeated leaves, simplify distant tree crowns and test the three resulting assets at gameplay distance. Rebuild the material response for Studio and compare it with Bellwood.png.


---

Local source **Warrior/Atelier/Fitting guide.md**

## Warrior · Bellwood clothing study

Open Warrior.blend in Blender 5.1, choose Rendered shading or F12 and play frames 1–72. Wind.mp4 is the same three-second loop at 24 fps. Warrior - neutral.blend clears the body pose for fitting. Warrior - display.blend shows the sword beside the clothes. All three contain editable geometry.

### Body and attachments

The six MBlocky meshes come from the supplied Blender R6.blend. Their local vertex positions and face indices match the source. A rigid orientation change takes the source from Y up to Blender Z up. Unit scale stays at one. The blank rounded head uses the source geometry. The body materials are neutral display substitutes.

This is a separate fitting armature using the R6 rest pivots. The original variant selector, appearance scripts and rig control interface are outside this file. Select Warrior • R6 and enter Pose Mode. The Torso, Head and four limb bones carry the six mounts. The body and wardrobe are separate children of those mounts. For a bare form, hide the numbered wardrobe collections from 02 onward. Use the neutral file to compare a new garment with the block silhouette. Check raised arms and a stride before approving movement.

### Repeatable art pass

1. Study the silhouette against the dark raised collar in the owner’s profile reference. Preserve a visible shoulder on the unarmored side. Use the Granblue drawing and its 3D counterpart for the way the cloth compresses where it meets leather. Keep heavier shading tucked into creases.
2. Fit an unscaled base. Block the smooth coat first, then model broad diagonal folds that end at the belt and gathers above cuffs and boots. Rotate the view to check the inner sleeve. Use a continuous skirt panel with material bands and an inner lining. The belt and diagonal lapel hide the transition to the body.
3. Establish the fur with an undercoat and sweeping groups of tapered locks. Follow the collar turn. Offset the shorter tips and tint the recessed layer cooler. Use close side light to catch floating tufts. The curved metal and embroidered arcs echo that direction.
4. Review wool, leather, fur and metal separately. Pigment, a softened EEVEE light ramp, small yarn marks, a restrained edge light and matte surface response build the finish. The fabric marks are procedural. There is no pixel skin or player-facing material selector.
5. Pin the silk at the knot and the heavier wool at the waist. Select the scarf end or either coat panel, then open Object Data Properties → Shape Keys. Each fabric uses Rise, Return and Ripple curves. The same motion drives its trim. Preserve the matching curves on the trim when retiming a piece. The motion is an authored loop. A live wind field or collision solver is outside this study.

### Review and limits

The initial scarf crossed the sleeve. Moving its free section farther behind the shoulder cleared the sampled frames. Fitting report.json records vertex movement across the full cycle and the mesh checks. The contact test covers the main scarf surface against the right sleeve in the presentation pose. It does not guarantee clearance through arbitrary actions. The separate neutral fitting file includes the same wind keys.

The evaluated look-development scene contains about 708k triangles at full subdivision and 396k in the working viewport. That includes the studio. The coat panels and fur are high-detail source geometry. Roblox import, automatic cosmetic attachment, dynamic wind and custom material controls remain untested.

**REC** Use the neutral version for a single walk and arm-raise trial before adding another outfit. Check shoulder clearance, the inner cuffs and the split hem at the stride extremes. This takes one short test clip.

**REC** Simplify one cuff into a continuous form and one set of silhouette tips. Compare it with Collar.png from the gameplay camera before simplifying the whole outfit. This keeps the first optimization pass to one accessory.


---

Local source **Forms/Bases/Readme.md**

## TOAT · R6 body studies

Open Male.blend or Female.blend in Blender 5.1. Switch to Rendered view with scene lights and world enabled, or press F12. Both files use EEVEE and open in the neutral fitting pose. The two heads come from the supplied Blender R6 file. The arms, legs and torsos are custom surfaces on the matching six-part fitting rigs. The original body references are stored hidden. To compare, disable collection 02 and enable the source meshes in collection 01.

### Art direction

The front comparison in Both.png uses the same camera, pose and colour. Turn.png and Back.png show how the silhouette changes with angle. Umber.png tests one darker pigment under the same lights. The blank adult mannequins have simplified surfaces with no clothing or intimate details.

The supplied references 4 and 6 guided the squared limbs and smooth waist. Reference 3 located the muscle groups and 5 informed the shoulder blades. Reference 8 guided the tapered shadows. The earlier pass cut too many dark lines into the ribs and knees. In this pass, shallow geometry carries the larger forms and a grayscale texture carries sparse accents. The rim is directional and the main shading uses live light thresholds.

### Editing

- **Colour** — Select any visible part. In the Shader Editor, change the RGB node labeled “Change skin here • all six parts”. The packed 1536 × 1536 grayscale image uses the Tone UV map. Both arms share one patch and both legs share another. The head samples neutral pigment, leaving its original face UVs available.
- **Definition** — Reduce the Definition mix factor for lighter painted marks. Each torso and limb also has a Relax definition shape key. At one, the secondary relief fades. Zero is the authored shape.
- **Fitting** — The Opposite fit shape key previews the matching part of the other body. Use it with Relax definition set to zero. For a full fit comparison, switch the torso and all four limbs together. This transfers the geometry only. Each file keeps its own paint. The heads and joint positions already match the R6 guides.
- **Posing** — Reveal the hidden R6 armature in collection 01. Pose its six body bones. Clear rotations to return to the neutral fit. The cameras and lights are separate from the body.

### Evidence and limits

Both saved scenes were read back and rendered. Each has six visible body meshes, 22,890 surface triangles before the preview outlines, a packed value map and the same seven bones including the root. The largest mesh is the torso at 8,620 triangles. Checks.json records the mesh checks and fit error in Blender units. No open or nonmanifold edges were found. The two rigs share rest pivots. The torso and four limbs share face indices, and applying the alternate fit reproduced the other surface to within 0.000001 stud.

These are Blender studies. The EEVEE Shader to RGB thresholds and rim treatment need a separate Roblox approximation. Exclude the Ink modifiers and hidden guides from any export test. No Studio import, animation clearance test or cosmetic delivery system was attempted here.

**REC** — For the first garment test, keep one cosmetic choice and two fitted meshes. Transfer the matched body displacement onto one simple garment, then adjust ease at the chest and underarms. The cost is one extra fit mesh and a movement check on each shape. The shared controls do not guarantee clipping-free garments.


---

Local source **Forms/Contour/Readme.md**

## Tower of All Trades · R6 contour study

Open Female.blend or Male.blend in Blender 5.1. Use EEVEE in Rendered view with scene lighting, or press F12. The previous files in Forms/Bases are unchanged.

### Comparing the forms

Front.png and Back.png use the same camera and neutral pose. Each three-view sheet shows the front, a turn and a side cutaway. Only the side cutaway hides the arms. Profile comparison.png shows the old female sculpt on the left and the revised one on the right under plain diffuse lighting. Both saved bodies include all six parts.

The female chest has a broader arc with a longer transition into the ribcage. Its frontmost point moved from 0.805 to 0.732 studs forward of the torso center. The waist is slightly fuller, with a softer turn into the hips. The male upper torso tapers more gradually into the abdomen. Both have sloped shoulders, lightly contoured elbows, thighs and calves, and square R6 end planes. The references for this pass were the owner's images 4 and 6 for block proportions and 3 for anatomical placement.

### Editing and fitting

The visible heads and hidden reference parts come from the supplied Blender R6 file. The five sculpted parts are custom surfaces. Keep source guides hidden during normal viewing. The R6 armature is hidden in collection 01. Reveal it to pose the six parts.

Use the RGB node labeled Change skin here in the shared body material to recolor the six parts. The packed grayscale map adds highlights and short interior shadows. Lower the Definition mix factor for quieter painted accents. On each sculpted mesh, Relax definition reduces the modeled relief. Opposite fit previews the matching surface on the other body. Use only one shape key at a time and return both to zero for the native fit.

Checks.json includes the reopened mesh checks, source pivots, triangle counts, transfer errors and neutral intersections. There are 22,890 triangles per body before preview outlines. The torso and limb surfaces were checked against one another in the neutral pose. The head joint and preview outlines were excluded from that overlap test.

These are Blender art studies. The cel shader and outlines are for EEVEE. Studio rendering, garment movement and in-game cost remain untested. For the next fitting test, check the same garment at both shoulder and waist shapes through an arm raise and a walking pose. Allow for two fit adjustments while keeping a single cosmetic choice.


---

Local source **Forms/Balance/Readme.md**

## TOAT · R6 torso studies

Open Female.blend or Male.blend in Blender 5.1. Use the Rendered viewport with scene lights and world enabled or press F12. Both files use EEVEE. The prior Contour files remain intact.

Comparison.png shows the previous female torso on the left and this revision on the right. Surface.png repeats the check with the painted material and outline switched off. The side cutaways on the three-view sheets hide the arms to reveal the silhouette. Both models include all six parts.

The previous chest read as one band from the front. The new surface recedes at the sternum and rounds into separate lower arcs. The torso stays a single mesh. Both waists have a subtle taper and the abdomen and obliques use shallow relief with soft painted shadows. Shoulders, limbs and heads retain their earlier forms.

### Adjusting the bases

- Change the RGB node labeled Change skin here in the shared body material. Definition adjusts the grayscale accents packed into each file.
- Relax definition reduces modeled relief. Opposite fit previews the corresponding mesh of the other body. Keep both shape keys at zero for the native fit. Test only one at a time. The alternate shape retains the current texture.
- Reveal the armature in collection 01 to pose the character. Leave the source guides hidden. The Ink modifiers are for Blender previews.

Checks.json records the mesh checks and file readback. Intersection checks cover the torso and four limbs in neutral pose, excluding the head joint and outline. The matching vertices support separate garment fits. Motion clearance, clothing and the in-game appearance still need testing in Roblox.


---

Local source **Forms/Figure/Readme.md**

## TOAT • R6 figure study

Open Female.blend or Male.blend in Blender 5.1. Use EEVEE with Rendered view and scene lights, or press F12. The previous Balance files are unchanged.

### Reviewing the sculpt

Comparison.png shows the previous female base on the left and the revised base on the right. Surface.png repeats the same view with a plain diffuse material. The three-view sheets hide the arms in the side cutaway to show torso depth. The saved bodies include all six parts. Side light.png is an additional lighting study.

The new female torso uses a more spherical section on each side with a blended transition into the rib cage. Both abdomens have a curved lower wall, a shallow center line, a navel and oblique planes. The limbs, heads and rest joints remain as in the previous study.

### Controls

Select the female torso and open Object Data Properties → Shape Keys. **Softer curve** at 0 is the new rounded shape. Set it to 1 for the softer intermediate sculpt from this pass. Values in between blend the two shapes. The painted tones stay the same.

**Relax definition** reduces the sculpted muscle relief. **Opposite fit** transfers the matching surface to the other base. Use these independently with the other shape keys at zero. Set all keys to zero for the default fitting pose. Reveal the armature in collection 01 to pose the body. Keep the source guides hidden.

The shared skin shader has one RGB node labeled Change skin here. The Definition factor controls the packed painted accents. The outline modifiers and cel lighting are for Blender previews.

### Verification

Checks.json records the mesh readback, pivot and topology checks, surface transfer errors and neutral intersections. The intersection check covers the two arms, two legs and torso, excluding the head joint and preview outlines. This is a Blender study. Roblox lighting, animation and garment clearance have yet to be tested. The increased front volume makes the chest the first area to check on the next outfit fit.


---

Local source **TOAT Base Bodies/README.md**

## Tower of All Trades · R6 base bodies

15 December 2026 · Local Blender fitting masters

Start new work from copies of **Female.blend** and **Male.blend**. Keep the six body parts, R6 pivots and blank heads as the reference for face, hair and cosmetic studies. Offer both fits for each cosmetic. The original pair remains in `Forms/Figure`.

The slim female arm profile is preserved. To align the separate R6 shoulders, the female arms moved inward by 0.019 studs per side and down by 0.039. The male arms moved inward by 0.005 and down by 0.035. Arm shape, torso and pivots stay fixed. Opposite fit was updated on both models.

### Working in Blender 5.1

- Open either file in EEVEE rendered view with scene lights. Press F12 for the saved camera. Reveal the armature in collection 01 to pose. Keep the fitting guides hidden.
- Fit with all shape keys at zero. **Opposite fit** previews the other surface per part. **Relax definition** softens muscle relief. **Softer curve** on the female torso restores the softer earlier contour at 1. Use each control on its own.
- Adjust the skin material's **Change skin here** RGB node and **Definition** factor for color and painted accents. Preview ink and lighting are Blender effects.
- See **Shoulders.png** for the new arm spacing on both bodies and **Preview.png** for the full-length pair.

### Checks

Both masters were reopened. Checks.json records each translation, unchanged pivots, opposite fit and neutral clearance. The torso, head and legs match the previous geometry. Each body has 22,890 source triangles. Check sleeves and the wardrobe through motion before production. Studio import, lighting, clothing and animation remain untested.


---

Local source **TOAT Hair/Collection/README.md**

## Tower of All Trades · Six hair studies

Open any of the six .blend files in Blender 5.1 with EEVEE rendered view. The editable hair mesh is under Hair in the Outliner. It shares the head mount and can be worn on either fit. The different body and color combinations are examples. Both arm positions match the revised R6 masters.

### Fitting and paint

Sable follows the three supplied pixie portraits. The part sits slightly behind the hairline. The roots soften together at the crown. The side fringe follows one continuous surface. Long sweep at 1 gives an optional over-eye silhouette.

Reed keeps the high tie and gathered arc. The two front points belong to the crown. The tail falls from the band and separates only at the bottom. Its only overlapping components meet at the binding.

Willow has one continuous, lined surface. Broad ridges change direction at the temples, pass around the shoulders and open into offset points. A shadow along one side of each ridge gives the impression of a second layer. The three revised cuts use Paint UVs and a packed neutral mask with value in red and broken highlights in green. The Depth attribute shapes the painted shadows. Sable also uses a Crown mask.

Adjust Primary and Highlight on each hair material. Trim controls Reed’s band and Crown’s cuffs. Briar retains a density mask at the fade. Crown’s separate loc forms are intentional.

### How to check the fall

Select the revised hair under Hair in the Outliner. Under Object Data Properties, move the Sway shape key from −1 through 0 to 1. Zero is the saved rest pose. The Sway | tips vertex group gives the ends more freedom. The roots and tie stay fixed. There are no keyframed clips.

Checks.json records Blender readback, packed textures, color swaps and torso and limb surface intersections on both R6 bases. Sable was checked in both fringe lengths at all three sway values. Willow and Reed were checked at all three sway values. Hair meets the head by design. Reed's intersections between separate components are confined to the tied base. These samples do not cover intermediate motion, outfitted shoulders, Roblox import, shader parity or phone performance.

## Updated fitting study

Willow uses the supplied silver-haired portrait for its diagonal fringe and the contrast between short front locks and long hair behind the shoulders. The two broad locks fork near the collarbones. The back opens into a wider fan with uneven tips. Lavender, tapered shadows and broken satin highlights keep the TOAT palette. The lined shell uses 16,496 triangles. The Sway control leaves the roots fixed.

The head meshes moved up 0.10125 studs in both bases and all six hair studies. The head adjustment preserved the R6 pivots, torso and limb positions. The hair follows the head with a smaller lift at the long ends.

### Female contour revision

Use the fuller R6 female base from before the smaller resculpt. The new paint follows the lower arc with a warm crease and a soft band of cel shadow. The highlight arcs now sit about 0.08 studs higher and 0.08 studs closer to the center on each side than in the Soft Contact pass. A broader, softer patch of light covers the upper curve. A tapered band of shadow turns the outer edge toward the ribs and fades as it approaches the shoulder. The central contact, raised light and lower ink remain intact. The clavicle accents retain 18% of their earlier contrast. A short tapered contact shadow joins the inner curves. The center study compares the same geometry before and after that shadow. The earlier outline study compares the sculpt and the two fuller passes.

The packed Tone texture uses red for frontal ink and green for softer profile shading. The Blender material blends them by view angle so the painted line stays clear of the silhouette in profile. This effect requires a separate Roblox test. For a static preview, try a neutral mix of the two values under the same tint. Fit.json records the vertex comparison against the fuller body source and the sampled hair checks. The male shape is unchanged. Opposite fit matches the restored surface.

After reloading all eight files, the head and torso had zero intersecting surface pairs at rest. Fit.json records the separate tests against both bodies. The shoulder and chest checks use blank fitting bodies. Verify the fringe with eyes, and the shoulder fork with the warrior collar, before production.

[Willow](willow.jpg) · [Head fit](head-fit.jpg) · [Contour comparison](contours.jpg) · [Measurements](Fit.json)

## Recolor both R6 bases

Open either base in Blender. Select any visible body part. In the Shader Editor choose the painted cel material in the first slot. The teal RGB node **Change skin here • all six parts** near the upper left accepts the full color picker, including hex values. The six parts share the material. To give a second figure an independent tint, assign it a separate copy of this material on all six parts.

Use the EEVEE rendered view or F12. Near black, a faint cool fill reveals the shadow bands. Bright colors reserve room for highlights. The chosen RGB is the base value and the final pixel includes the cel lighting and rim. The grayscale paint controls shading. Ink and hair keep their own materials. These Blender controls have not been transferred to Studio.

The softer female outer curve uses half the additional lateral shadow from the previous study. The center, high light arcs and body shapes are unchanged. The files open with the original tint. Both reopened bases were rendered in umber, jade, violet, black and white.

## Linen wrap

The [linen bandeau](linen-wrap.jpg) follows the owner’s two gray R6 wrap references. The first pass stepped at the back seam. Matching the fold height and slope at both ends of the UV strip fixed it. The separate torso layer uses one material, a packed neutral fold map and 2,288 triangles before thickness. The evaluated version uses 4,928. All 429 central front rays met cloth first. Rest, two arm swings and one torso turn cleared the body. The Willow preview offsets the tips up to 0.038 studs using a separate shape key. It cleared the band and limbs across 21 sampled sway values. Validate outfit clearance and baked tint in Studio before production.
