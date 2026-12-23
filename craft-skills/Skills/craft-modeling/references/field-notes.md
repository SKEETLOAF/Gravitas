# Form and function in the same view

## Worked example · The signal rope

A pier lift is below the deck. The player sees a rope enter a wheel, pass through a slot and drop into darkness. The rope must visibly answer a pull from below.

Compare a solid housing, a fork supporting an exposed wheel and a tall overhead frame. The housing shelters the wheel but hides travel. The frame reads from far away but blocks the deckhand's face in the intended shot. Try the fork first. This choice depends on the camera.

- Sketch the rope path in side view. Keep the straight runs tangent to the groove. Mark the axle center, finger clearance and the slot in the deck. Test a hand proxy and the rig's widest sleeve.
- Block the fork as two cheeks carrying a pin. Make the inner gap visible from the approach. A broad spoke or a paint mark can reveal rotation when the rope texture is too fine. A polished groove and salt on the sheltered cheek have different causes.
- Make the wheel pivot on the axle. For a no-slip guide, angle in radians equals rope travel divided by effective groove radius. A 0.30 unit pull on a 0.15 unit radius gives 2 radians. Check sign from the side and reverse it for the answer. Treat these as test dimensions.
- Use separate collision for the fixed housing. Test that the player can approach and leave without catching on the pin. Compare the source and imported asset at the same distance with the wheel at rest and turned. Check that a simpler distant version still shows the answer.

## Find the earliest failure

| Symptom | Discriminating test | First repair if confirmed |
|---|---|---|
| Reference looks weighty, model looks thin | Match lens and subject height, hide materials, inspect the side | Enlarge bearing surfaces or cut deeper recesses |
| Modular wall reads like tiles | Put two straights, a corner and an end in grazing light | Move seams to structural breaks and vary grouped spans |
| Armor looks good until motion | Pose the actual rig at maximum reach and crouch | Move a joint boundary, redistribute weights or articulate a plate |
| Wheel orbits the shaft | Pause the driver, mark the hub, rotate the wheel alone a quarter turn | If the hub moves, check the pivot and axis. If it holds, inspect the driver's parent and coordinate space |
| Shape vanishes after import | Compare bounds, handedness, normals and material assignments | Correct the export or pivot before sculpting |
| Surface looks noisy from play | Compare thumbnail, clay and lit views | Consolidate fine breaks into a larger readable plane |

## What to compare

Compare the source and engine silhouettes in motion. Verify where the load rests, what turns and what can be touched. For recolorable assets see [TOAT’s production standard](https://github.com/SKEETLOAF/Gravitas/blob/main/docs/design/ASSET-CUSTOMIZATION.md).
