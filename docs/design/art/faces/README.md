# TOAT • R6 expression study
16 December 2026 · Character art R&D · Accepted as a working baseline. Keep current defaults. Consider adjustable eye spacing in the character creator.

[Front](Heads.png) · [Angles](Angles.png) · [Matching palette](Expressions.png) · [100 px](Distance.png) · [Mixed example](Mixed.png)

Choose a portrait in Face Mixer.html to start. Use Preview head to keep a combination when changing the host. The four numbers in a PNG filename are the eyes, brows, nose and mouth, in order. Save face PNG produces transparent 1024 × 768 art for the study projection. Save portrait includes the head and hair. The mixer approximates EEVEE color in a static front view. Lighting and skin are fixed to the selected plate.

| Blender choice | Direction | Expression | Eyes | Brows | Nose | Mouth | Preview |
|---|---|---|---|---|---|---|---|
| 1 Vale | Neutral | Skeptical | Steel | Wedge | Straight | Doubt | Kestrel |
| 2 Tavi | Masculine | Easy grin | Open | Split | Wide | Grin | Briar |
| 3 Ren | Masculine | Deadpan | Sleepy | Blade | Long | Wry | Reed |
| 4 Neri | Feminine | Defiant | Wing | Arch | Upturned | Bow | Sable |
| 5 Iona | Feminine | Shy | Veil | Taper | Fine | Quiet | Willow |
| 6 Zia | Neutral | Surprised | Sun | Lift | Soft | Breath | Crown |

## Editing
The local TOAT Faces.blend opens with Vale selected. Use the Scene menu at the top right to switch portraits. Select the head and open the Shader Editor on its first material. Find the teal Face group near the emission output. Use 1–6 independently in the four slots. Set Left iris and Right iris from the character's perspective. Brow ink and Lip tint are independent. Change skin here adjusts all six body parts together. View in EEVEE Rendered mode. Editing inside the group affects every preset. Save experiments as copies.

All 24 designs share the same head coordinates. 1,296 combinations before color. No gender locks. The mixed render uses 4, 1, 6, 3 on Briar with different irises. The preset scenes use the original TOAT hair study bodies as fit references. They are separate from the dressed player masters.

## Art review
The first drawing pass repeated polished arcs and reflections. The correction targeted the art style. The owner’s pixie portraits anchor warm socket color, the upper lash and the interrupted mouth line. Wuthering Waves in the project board informs the separation of dark ink from colored shadow. TOAT Clean Cel with a restrained Woodcut accent keeps deep marks selective. Each reaction has a different lid opening, gaze or mouth tension. The later two neutral, two feminine and two masculine direction supersedes the original split.

Self-review grade **good** for this Blender study. Removing all hair and matching the palette preserved the different attitudes. The first placement sat too low and small. Widening the painted area to 1.16 studs and moving the eye line near 4.52 helped. Willow hides one eye and Sable interrupts the lifted brow. Ren’s thin mouth and Iona’s cheek marks soften first at 100 px. Treat those as review points.

## Production limits and next check
The original head remains 425 vertices and 463 polygons before modifiers. A second drawing projection on the existing surface costs zero extra face triangles. Seven packed face maps feed an EEVEE group shared across six materials. The node graph and secondary UV are study tools. The PNG needs remapping to a target head UV before use in Studio. Runtime cost, device performance and color matching in Roblox remain untested.

**REC** Test one baked face on a duplicate head using its primary UV, with one separate tint mask for both irises. Compare against the 100 px strip. This needs one test bake and one mask. Test a split mask only if separate iris colors are needed in game.

**REC** For Willow, test a second fringe placement in one duplicate scene. Keep the drawing unchanged to isolate how much of the glance survives. No new art set required.

## Local source
The editable master, mixer and development sources stay local in the TOAT vault under 05-Build/Art/Faces. The Blender file is self-contained. The source archive includes the 24 individual SVGs, map PNGs and generators. Edit features.js to regenerate the drawings, then run node build.cjs --maps with sharp available. Building scenes from scratch with heads.py in Blender and the full argument also requires the original six sibling TOAT Hair/Collection files. verify.py is a disposable render check run on the saved file in a separate Blender process. Both scripts exit that process. Running mixer.py on the resulting plates and UV passes rebuilds the offline mixer with Python, NumPy and OpenCV. Third-party reference portraits stay outside the archive.
