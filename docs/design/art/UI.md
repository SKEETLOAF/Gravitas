> Working snapshot from 15 December 2026. The [current direction](../ART-DIRECTION.md) records later corrections. Some original file names refer to private working documents.


# UI/UX owner log

**Newest first.**
- **Owner answers** are quoted. The UI session updates the system and the screens at once.
- **CLAUDE.md:** standing rules go there through the Lead.

## Asked 2026-12-15 (selectable question tool), all answered
| # | Question | UI-session pick | Why |
|---|---|---|---|
| Q1 | MENU behaviour. Canon (668d828) asks for a one-time first-use chooser between the Quick Menu arc and the Expedition screen. | The arc is always the MENU, with Expedition as its centre tile, plus a Settings switch "MENU opens: Arc / Expedition". No first-use pop-up. | One less decision for a new kid. Both styles stay one tap away. |
| Q2 | Passives on the HUD (owner: "you dont need to show passives on screen, unless…"). | A small row of 4 icons under the EN bar, hidden while empty; tap for the name. | Players see what is equipped without text. It sits in the vitals block's negative space. |
| Q3 | Typeface. | Builder Sans (Roblox's own; close to the Meridian mockups' Inter). | Readable at 14 px, with every Roblox language covered. No licence step. |
| Q4 | An icon sheet upload (uploads need the owner each time). | Allow one 1024 px icon sheet (the line icons in the system page) to replace the Unicode stand-ins. | The interim ▣ ◈ § glyphs render inconsistently (S1 #8). |

## Answers and corrections
- **2026-12-15, the system:** "Approve it for now".
  - The UI/UX system, screen specs and the system page are the approved interim standard.
  - "For now" means the final UI still comes from Figma.
- **2026-12-15 Q1, MENU:** "Arc, no pop-up".
  - MENU always opens the 7-tile arc with Expedition at its centre.
  - Settings → Interface has "MENU opens: Arc / Expedition".
  - **Canon change for GPT/Codex:** this drops 668d828's first-use chooser.
- **2026-12-15 Q2, Passives:** "Small icon row under EN".
  - Four 20 px icons under the energy bar, hidden while empty.
  - Tap or hover shows the name.
- **2026-12-15 Q3, Font:** "Montserrat". **This overrides the UI session's pick of Builder Sans.**
  - Taste note: the owner prefers the more geometric, stylish face with a real italic.
  - Consequence: Montserrat is wider, so the arc words drop to 14 px, or tiles widen to 92 px. Text budgets are rechecked at Phone-S.
- **2026-12-15 Q4, Icon sheet upload:** "Not yet".
  - Keep the Unicode stand-ins until the Figma UI exists.
  - Every stand-in glyph must still be tested in Studio's font (S1 #8 showed missing glyphs).
