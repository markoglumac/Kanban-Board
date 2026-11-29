---
name: Kanban Board
description: A quiet, dark board where the user's own labels are the only color in the room.
colors:
  canvas: "#0b0b0c"
  surface: "#141416"
  raised: "#1c1c1f"
  raised-hover: "#232327"
  text-primary: "#ededef"
  text-secondary: "#a1a1aa"
  text-muted: "#7f7f88"
  hairline: "rgba(255, 255, 255, 0.08)"
  hairline-strong: "rgba(255, 255, 255, 0.14)"
  error-coral: "#f87171"
  label-green: "#34d399"
  label-blue: "#60a5fa"
  label-violet: "#a78bfa"
  label-pink: "#f472b6"
  label-amber: "#fbbf24"
  label-grey: "#a1a1aa"
typography:
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "40px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'ss01', 'cv11'"
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1
  caption:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "'tnum'"
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  full: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.text-primary}"
    textColor: "{colors.canvas}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "#ffffff"
  button-secondary:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.raised-hover}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  button-ghost-hover:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text-primary}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.text-muted}"
    rounded: "{rounded.sm}"
    size: "32px"
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "9px 12px"
    height: "40px"
  field-focus:
    backgroundColor: "{colors.raised}"
  list-column:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "8px"
    width: "288px"
  card:
    backgroundColor: "{colors.raised}"
    rounded: "{rounded.md}"
  card-hover:
    backgroundColor: "{colors.raised-hover}"
  count-badge:
    backgroundColor: "{colors.raised-hover}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.full}"
    height: "20px"
    padding: "0 6px"
  label-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.full}"
    height: "22px"
    padding: "0 8px"
  dialog:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    width: "560px"
---

# Design System: Kanban Board

## Overview

**Creative North Star: "The Quiet Board"**

The room is near-black, neutral and quiet, and the only saturated thing in view is what the user put there: the colored dots on their labels. Everything the interface draws itself (surfaces, borders, text, controls) is a shade of grey, so whatever color the user sees means something they chose. The UI is the desk, not the work.

This is the same system as Movie Search (its "Dark Auditorium"), carried over to a task tool: the same palette values, the same single family (Geist), the same buttons, radii, motion and rules. Where Movie Search lets posters carry the color, this board lets labels carry it. The two projects should read as one author's work.

The interface is refined and restrained. Corners are soft, surfaces are separated by small steps in tone and hairline borders rather than shadows, and state changes are quick and slight. Hierarchy comes from type weight and size, not from color or ornament. Copy is plain and functional, set in sentence case.

This system replaced an earlier look with a marketing hero ("Plan it. Do it."), a pulsing status dot, a green accent on every hover and "01 / 02" list numbering, and explicitly rejects it.

**Key Characteristics:**
- Near-black neutral canvas; user-picked label colors provide all the saturated color.
- One sans-serif family; hierarchy through weight, size and tight tracking on headings.
- Flat surfaces in tonal steps with hairline borders; one shadow, on the card dialog.
- Soft 6–12px corners; fully round only for badges, label chips and swatches.
- No UI accent color. Focus, selection and primary actions use Text Primary.
- Quick, small motion (120–200ms) that respects reduced-motion settings.

## Colors

A neutral greyscale with a faint cool cast. The interface itself has no hue.

### Neutral
- **Canvas** (`canvas`): the page background, the sticky top bar (at 80% opacity) and dark text on light buttons.
- **Surface** (`surface`): the first step. List columns, the card dialog, text fields at rest, label chips on cards.
- **Raised** (`raised`): the second step. Cards, secondary buttons, focused fields, hovered ghost buttons, label chips in the dialog.
- **Raised Hover** (`raised-hover`): the third step, for hovered cards, icon-button hover and the count badge.
- **Text Primary** (`text-primary`): primary text, the primary button fill and every focus ring. Pure `#fff` appears only on primary-button hover.
- **Text Secondary** (`text-secondary`): ghost-button labels, label-chip text, empty-state explanations.
- **Text Muted** (`text-muted`): tertiary text only (counts, the "Saved in this browser" note, placeholders, the drag handle, idle icons). It sits near the 4.5:1 floor on Canvas, so never go any darker for text.
- **Hairline** (`hairline`) / **Hairline Strong** (`hairline-strong`): borders and dividers, as white at 8% and 14% opacity, so they read correctly on any surface step.

### Semantic
- **Error Coral** (`error-coral`): destructive intent only. Delete icons turn coral on hover, and the delete-list confirmation sits in a callout with a 25% coral border and a 6% coral fill. Its text stays Text Primary.

### Label palette
- **Green, Blue, Violet, Pink, Amber, Grey** (`label-*`): the six tones a user can give a label. They appear only as an 8px dot beside the label's text and as the swatches that pick them. Never use them for UI chrome.

### Named Rules
**The Labels Are the Only Color Rule.** All saturated color on the board comes from labels the user created. If a new element needs color to be understood, rethink its hierarchy before reaching for a hue.

**The Dot, Not the Fill Rule.** A label's color shows as a small dot on a neutral chip, never as a colored chip background or colored text, so any tone stays readable and contrast never depends on the user's choice.

## Typography

**Font:** Geist, self-hosted as a variable font (`public/fonts`), with ui-sans-serif, system-ui, -apple-system, Segoe UI fallback. Stylistic sets `ss01` and `cv11` are enabled globally.

**Character:** a single neutral grotesk, technical without being cold. Headings are semibold with negative tracking; body text is regular weight.

### Hierarchy
- **Headline** (600, 40px, 1.1, -0.03em; 32px under 480px): the page title, "Board".
- **Title** (600, 20px, -0.015em): the card title in the details dialog.
- **Body** (400, 16px, 1.5): default text.
- **Label** (500/600, 14px): list titles (600), card titles (500), buttons, field text and dialog section headings (600). Sentence case, no extra tracking.
- **Caption** (400, 13px, tabular figures): the list/card summary, the saved note, the footer credit. Card metadata and chips step down to 12px.

### Named Rules
**The No Costume Type Rule.** No serif display faces, monospace labels, uppercase tracking, eyebrows above headings or italics for mood. One family, with hierarchy from weight and size.

**The Tabular Numbers Rule.** Counts and anything that changes (list counts, the board summary) use tabular figures.

## Layout

The content container is 1280px max with 32px side padding (20px under 768px, 16px under 480px). The page is one column: a page intro (64px top padding, 40px under 768px) with the title on the left and the summary ("3 lists · 3 cards") aligned right on the baseline, then the board.

The board scrolls horizontally. Its first list lines up with the page title, and the lists run past the container on the right. Lists are 288px wide with 16px gaps (12px under 768px, where lists are `min(82vw, 288px)` and snap into place). Inside a list, cards stack with 8px gaps.

Spacing follows a 4px base. Breakpoints are 480 / 768 / 1024px, written max-width first.

## Elevation & Depth

Flat by default. Depth comes from stepping up through Canvas → Surface → Raised → Raised Hover, plus hairline borders. The sticky top bar separates from content with an 80% Canvas fill, a 12px backdrop blur and a bottom hairline, not a shadow.

### Shadow Vocabulary
- **Dialog** (`box-shadow: 0 24px 48px -16px rgba(0, 0, 0, 0.7)`): only on the card details dialog, which sits over the board. The backdrop is plain black at 60%, with no blur.

### Named Rules
**The Flat by Default Rule.** Surfaces carry no shadow at rest. A new shadow needs a reason as strong as the dialog's: an object sitting over the content.

## Shapes

Small blocks (icon buttons, the skip link) use 6px. Buttons, fields, cards and the empty-list drop zone use 8px. Lists, the add-list tile, the empty board state and the dialog use 12px; on phones the dialog becomes a bottom sheet with only its top corners rounded. Fully round shapes are reserved for count badges, label chips and color swatches. Borders are always 1px hairlines; dashed borders mean "a place to drop or add something" (the empty-list zone, the drag placeholder and the empty board).

## Components

### Buttons
All share a 40px height, 8px radius, 14px/500 label, 8px icon gap and 120ms color transitions. Disabled buttons drop to 40% opacity; submit buttons stay disabled until their field has text.
- **Primary:** Text Primary fill with Canvas text, turning pure white on hover. One per form or view (Add card, Add list, Save, Done).
- **Secondary:** Raised fill with a Hairline border, moving to Raised Hover and Hairline Strong on hover (Add label, Delete in the list confirmation).
- **Ghost:** transparent with Text Secondary text, gaining a Raised fill and Text Primary on hover (Cancel, Add a card, Add a list, Delete card).
- **Icon button:** 32px square (28px on cards, 36px for the dialog close), 6px radius, Text Muted, gaining a Raised Hover fill on hover. Destructive ones turn Error Coral on hover. Every one has an `aria-label` naming its target ("Delete Set up project").

### Fields
40px tall, 8px radius, Surface fill, Hairline Strong border, 14px text. Hover lightens the border to white at 22%; focus takes it to white at 40% and steps the fill up to Raised. Every field has a label, visible or visually hidden. Enter submits single-line add and rename forms and Escape cancels them, returning focus to the button that opened them.

### Navigation
- **Top bar:** 60px tall and sticky, with the wordmark (15px/600 plus an 18px three-column glyph) on the left and "Saved in this browser" in Caption on the right.

### List (column)
- **Structure:** a 288px Surface panel with a Hairline border, 12px radius and 8px padding. A 40px header holds the title (14px/600), a count badge and a delete icon button that appears on hover or focus (always visible on touch).
- **Count badge:** a 20px round badge in Raised Hover with 12px/600 tabular figures.
- **Delete:** an empty list deletes at once. A list with cards first shows an inline coral callout ("Delete this list and its 2 cards?") with Delete and Cancel, and focus moves to Delete.
- **Empty list:** a 64px dashed drop zone reading "No cards", drawn as a pseudo-element so the drag library never treats it as a card.

### Card (signature component)
- **Structure:** a Raised block with a Hairline border and 8px radius. A drag handle (grip icon, Text Muted) on the left; then optional label chips, the title (14px/500) and a "Notes" meta line with a notes icon when the card has notes.
- **Open:** the title is a button whose hit area stretches over the whole card, so clicking anywhere opens the details dialog. Rename and delete are sibling icon buttons layered above it, never nested inside it. They appear on hover or focus and are always visible on touch.
- **Hover and focus:** the fill steps to Raised Hover and the border to Hairline Strong.
- **Dragging:** by the handle only. The placeholder where the card will land is a dashed Hairline Strong outline with its content hidden.
- **Label chip:** a 22px round Surface chip with an 8px color dot and 12px/500 Text Secondary text.

### Card details dialog
- A native `<dialog>` opened with `showModal()`, so focus is trapped and Escape closes it. 560px wide, Surface fill, Hairline Strong border, 12px radius and the Dialog shadow. On phones it is a bottom sheet.
- **Title:** an inline-editable Title-size field that shows a hairline on hover and a field treatment on focus.
- **Sections** (14px/600 headings, 24px apart): List (a select that moves the card, the keyboard and single-pointer alternative to dragging), Labels (chips with remove buttons, a name field, six swatches as a radio group, Add label) and Notes (a resizable field).
- **Footer:** a hairline divider, Delete card (ghost, coral on hover) on the left and Done (primary) on the right. Closing returns focus to the card's open button, even if the card moved lists.

### Empty board
When every list is deleted: a centered 12px-radius dashed panel with "No lists yet", one line of explanation in Text Secondary and a primary Add a list button.

## Do's and Don'ts

### Do:
- **Do** let label dots carry the color. Keep every UI surface on the Canvas → Raised Hover scale.
- **Do** keep one primary button per form or view, with Secondary or Ghost for everything else.
- **Do** keep a visible 2px Text Primary focus outline on every interactive element.
- **Do** offer a non-drag way to do anything dragging does (the dialog's List select).
- **Do** return focus to where the user was after closing a form or the dialog.
- **Do** keep transitions between 120 and 200ms on color, opacity and transform only, and honor `prefers-reduced-motion`.
- **Do** use tabular figures for counts.
- **Do** write sentence-case, plain copy ("Add a card", "No lists yet", "What needs doing?").

### Don't:
- **Don't** bring back the old look: no marketing hero, eyebrow labels, pulsing status dots, "01 / 02" list numbers or green accent hovers.
- **Don't** add a UI accent color. If Movie Search's Marquee Gold is ever borrowed, it needs a meaning as narrow as "rated or saved" there.
- **Don't** color label chips, card backgrounds or text with the label palette; use the dot.
- **Don't** use glassmorphism or gradient styling. Backdrop blur is allowed only on the sticky top bar.
- **Don't** add shadows to lists, cards, buttons or fields at rest.
- **Don't** use text darker than Text Muted on Canvas.
- **Don't** nest interactive elements (a button inside a clickable card).
- **Don't** use emoji or Unicode symbols (✕ + →) as icons. Use the inline stroke icon set in `AppIcon.vue` (24px grid, 2px stroke, round caps).
