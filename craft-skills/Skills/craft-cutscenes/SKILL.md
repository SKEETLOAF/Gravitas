---
name: craft-cutscenes
description: Plan, storyboard, edit, implement or troubleshoot game cutscenes, cinematics, summons, camera transitions and shot continuity. Use for blocking across cuts, timed reveals, camera ownership, multiplayer viewpoints, skip, interruption or handing control back to the player.
---

# Cutscenes

Use only the passes the job needs. Review-only means no edits. For builds, keep project safety and approval rules. If available, use `live-learning` to retrieve earlier cases and update the shared source instead of a mirror. Keep taste local unless the owner makes it general.

Start on the last playable frame and finish on the first frame the player can act on. What changes between them? Check the project's handoff, current camera and input owners, taste notes, prior failures, gameplay contract and approved footage. Keep a requested shot list, prompt or critique at that scope.

## Cut for a reason

- Find the decisive image and the first information the player needs afterward. Identify protected timings, available space, audience and aspect ratios. Compare a continuous take, a cut on action and a reaction-led reveal when the direction is open. A good uninterrupted shot can carry the whole event.
- For a new sequence, show a compact sheet of reference frames and original boards with the initial geography, turn and exit. Draw subject paths and camera side. Use the actual display crop and reserve space for captions, Skip and relevant HUD.
- Lay out the cut or animatic on a named timebase. Give each shot a purpose, duration or event boundary, start and end framing, change of attention, performance, audio lead or tail and continuity into the next shot. A close-up should disclose something the wide cannot. Plan holds for uncertain waits.
- At each join, compare outgoing and incoming frames. Track faces, eyelines, screen direction, prop hand, momentum, damage, light and sound. Motivate a reversal with a visible crossing, neutral angle or fresh establishing shot. Carry irreversible changes forward. Play through the cut at speed.

## In a game, choreograph control too

Identify the authoritative outcome separately from local playback. Confirm who sees the scene, who can act, and whether action continues elsewhere. Give each viewer one camera writer at a time. Capture only the state the scene temporarily owns. Avoid stealing another player's view or dropping an incoming danger cue.

Design one repeat-safe way out for completion, skip, cancellation, respawn, lost target and replacement. Stop old tracks, tweens, delayed callbacks, effects and audio. Release only the active scene's locks. Return camera subject, framing, input, focus, HUD and sound to the correct current owner. After respawn resolve the new subject. Protect a newer scene from stale cleanup. Skipping presentation cannot roll, grant or deny gameplay outcomes.

Test entry, the last safe frame before a protected cue, and exit on the real camera. Try skip at the reveal, repeated skip, replay, late results, another viewer and a small screen. Check reduced motion. Verify a real next input works in time. Where gameplay needs a response, reserve the full cue and response window even on a slow client.

## Review and learn

Watch at speed before frame stepping. Compare the same join after a repair. Keep successful shots locked. Surface an observed consequence when useful, or give focused findings for a review request. A plan, stills, rendered footage and a live input test prove different things.

Save explicit direction immediately with quote, date and scope when allowed. Record a proven seam or handoff fix with timecode, viewer, exit path and regression check. Update the owning scene guidance, then confirm it saved and reuse the test.

Use [field notes](references/field-notes.md) for a cue sheet and exit tests. Use `craft-animation` for the actor, `craft-directing` for scene intent and `mastercraft-video-prompts` for a requested generative video handoff when available.
