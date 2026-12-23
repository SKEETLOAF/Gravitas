# Screen tests and repairs

## A card runs off the phone

First reproduce the failing content and safe rectangle. Compare the panel's final bounds with that rectangle after all scale and text rules. Look for a fixed child, a second scale, a clipped parent, or insets applied twice. A wider card may just move the failure.

For a contextual detail, measure wrapped content at a width that fits. Try the open side of the anchor, flip when necessary, then clamp. If neither side leaves the subject readable, use a sheet with a fixed close action and a scrolling body. Resize or rotate with it open. Close on outside tap or Back, consume that event, let inside actions work, and return focus to the source if it still exists. Check the row's size and scroll position before and after. A persistent comparison panel can justify a different layout.

## Worked example · The signal rope

Original exercise. A deckhand can signal a lift below a pier. Someone answers with two tugs. Keep the rope visible throughout.

| State | Player sees and does | What would fail |
|---|---|---|
| In reach | “Signal below” beside the cleat, bound to the current input | Prompt sits on the rope or follows an old binding |
| Request sent | Handle depresses immediately. “Listening…” replaces the verb | A second press sends a second request |
| Answer confirmed | Two knots tighten in sequence. “Haul” is available once the player has control | Sound alone conveys the answer, or a skip leaves focus behind |
| No answer | “No answer. Try again” after the actual timeout | A late reply belongs to a previous visit |
| Leave | Restore movement and previous HUD context | Closing the overlay fires the action beneath it |

Try a narrow screen, longest translation, gamepad to touch switch while waiting, and a refusal followed by retry. For a quick contrast, hide decorative art. Restore it and check whether the first glance still finds the verb. An expressive frame that helps the eye find it earns its space.

## What to compare

Match the approved layout's reading order. Try the longest detail on the smallest supported view. Keep the row stable and confirm that dismissal returns input to the right place.
