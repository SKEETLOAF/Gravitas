# Edit and return to play

## Worked example · The signal rope

Original two-second rehearsal at 24 fps. Frames are zero-based, end excluded. Protect the player's first view of the crank. The story change is that somebody below the pier answers.

| Frames | Picture and cut | Sound and responsibility |
|---|---|---|
| 0–16 | Start from the approach side. Deckhand draws once, pulling the wet guide wheel screen-left. Cut as the grip settles | The axle creaks with the draw. The interaction owns a local camera lease |
| 16–40 | Keep the same side. Line enters from below, glove at the top of frame. Let the wheel rest, then reverse twice at 26 and 33 | Two muted knocks. Use a waiting loop before the first reversal until a real answer arrives |
| 40–48 | Cut on the look toward the crank. Match its position in the returning gameplay view | Leave the second knock's tail in the world. Restore camera and focus before enabling the next local action |

At the first join, match the glove's mark on the rope and the wheel angle. At the second, match the eye target. In the live version the answer is event-driven. A negative response or timeout returns to the retry state without playing the answering tugs. A skip while waiting can restore play with a pending indicator. Resolve the actual response once, wherever the player is now.

## What to try to break

| Rehearsal | Expectation |
|---|---|
| Skip twice just before the reply | One exit, no duplicate request, legitimate reply still reconciled |
| Switch subjects during the camera return | New subject wins. No late snap to an obsolete rig |
| Start another scene before the old fade ends | Previous fade, input and sound callbacks cannot override the new scene |
| Spectator watches during the reveal | Public motion stays coherent. Local framing follows the viewer contract |
| Phone, subtitles, low frame rate and minimal motion | Both catches remain identifiable. Final prompt is clear and usable |

For an attack with an input cue at 2.00 s and a required 0.25 s of orientation beforehand, the last acceptable return is 1.75 s. If camera settles at 1.72, HUD at 1.79 and input at 1.67, the effective return is 1.79. It misses by 0.04 s. Tighten the HUD return or trim earlier coverage. These figures illustrate the calculation. Take actual requirements from the game.

## What to compare

Compare the final image before the cut to the first after it. Test the defender’s cue, each viewer’s camera and the first real input after a skip. See [shot continuity](https://github.com/SKEETLOAF/ai-video-prompting-kling/tree/main/skills/mastercraft-video-prompts/references/continuity.md).
