---
name: craft-ui-ux
description: Design, implement or review game UI and UX. Use for HUDs, inventories, menus, onboarding, overlays, touch and gamepad flows, visual hierarchy, layout scaling or a player who cannot find, complete or undo an action.
---

# UI and UX

Use only the passes the job needs. Review-only means no edits. For builds, keep project safety and approval rules. If available, use `live-learning` to retrieve earlier cases and update the shared source instead of a mirror. Keep taste local unless the owner makes it general.

Start where the player hesitates. What were they doing, what do they need to see, what can they do next, and how do they get back? Deliver the requested screen, implementation or review. Keep a small fix small.

## Find the design already in the game

Open the current handoff, screen owner, taste notes, relevant mistakes and approved capture. Trace how the screen opens and who owns state, camera, input and focus. Inspect the live predecessor, including the transition. Separate an approved component from an exploratory board. If the brief is vague, compare real screens that solve the same task. Name the feature worth borrowing and how it fits this world.

For a new design, show one concept sheet with the key reference crops, intended reading order, real content and smallest supported layout. Explore different ways of grouping the information before styling. For an extension, match the existing type roles, component edges, density, spacing rhythm, icon logic and relationship to the world. A palette match alone can still feel like a different game.

## Make one complete interaction work

- Follow one real item from entry through action, response, recovery and exit. Decide what the player should notice first at rest and what takes over on input. Keep the subject, danger and thumb area clear. Use the game's material, motion or drawing language to make the action inviting.
- Map the relevant states. Give immediate press feedback. Show what is pending, what actually succeeded and what remains after a refusal, empty result, disconnect or retry. Guard repeat taps. Keep the last useful selection, scroll position and a way out.
- Derive layout from usable bounds after insets, reserved controls and text settings. Reserve exits and primary actions, then reflow secondary content before shrinking type. Use project floors for final rendered text and hit areas. Measure the interactive bounds separately from the artwork. Check long strings, large values and content at the edges.
- Bind actions across supported inputs. Give hover information a touch and focus path. Define initial focus, navigation, dismissal, return and behavior when the source disappears. Avoid taps falling through an overlay. Pair color, sound and motion with a second cue where information matters.

## Judge the flow

Open every touched screen at phone size and desktop, then cover the other supported sizes and input changes. Try the least forgiving state with live content. Can the player identify the action, predict its cost, use it once and return? Compare captures from the same state. Distinguish a mockup, emulator and physical device. A screenshot can show clipping. Exercise inputs to establish behavior.

For review only, keep the files untouched and lead with the consequence and evidence. Otherwise fix in-scope misses and repeat the same route. If it works, let it stand. Show the result and meaningful gaps without a critique quota.

Log explicit feedback promptly with its wording, date and scope where permitted. Save a reproduced fault with screen, viewport, input, failed state, fix and recheck in the project. Update the owning component guidance when the lesson transfers. Read back the change. On the next related screen, replay that case.

Use [field notes](references/field-notes.md) for popup placement, a sample state flow and source trails. For Roblox, use the project's safe-edit process and the library's `roblox-workflows` and `game-accessibility` for implementation when available.
