# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters, hiring managers and engineers reviewing Marko Glumac's frontend work. They usually open the public demo from a CV, portfolio or GitHub link, spend a few minutes adding, editing and dragging cards, and may then read the source. Their job is to judge whether the author can build a polished, well-structured, accessible frontend.

Secondary: anyone who uses the board as a real tool to keep a short personal task list. The app must work properly for them too, because a reviewer will try it the same way.

## Product Purpose

A client-side Kanban board: organize cards into lists, drag cards between lists, rename and delete cards and lists, and open a card to add labels and notes. It exists as a portfolio piece built with Vue 3 + TypeScript.

Success means a reviewer finishes a session believing the work is production quality: fast, bug-free, consistent and accessible, with code that holds up when they read it.

## Positioning

It does not compete with Jira, Trello or Linear on collaboration, integrations or features. What sets it apart is the quality of execution: clean component and store architecture, strict typing, careful states (empty lists, editing, dragging) and accessibility. New features are worth adding only if they show that craft, not to catch up with those tools.

## Operating Context

- Usually seen as a short demo session on desktop, sometimes on a phone from a shared link.
- Reviewers often read the GitHub repository and README alongside the live app.
- Deployed from the `main` branch through pull requests.

## Capabilities and Constraints

- One route: the board (`/`).
- Lists (columns) can be added and deleted. Cards can be added, renamed, deleted and dragged within and between lists by a drag handle (`vue-draggable-plus`).
- A card opens a details dialog with an editable title, color labels and free-text notes.
- The board is stored in `localStorage`. There are no accounts and no sync.
- **Client-only:** no backend and no user accounts.
- **Fixed stack:** Vue 3 (Composition API, `<script setup>`), TypeScript strict mode, SCSS, Pinia, Vue Router and Vite. No UI component framework and no Tailwind.
- **Dark theme only.** No light theme is planned.

## Brand Commitments

- The name is "Kanban Board", and the author credit is "Marko Glumac".
- The copy is plain and functional: no puns or themed wordplay.

## Evidence on Hand

- The live demo, the public GitHub repository and the README.
- The project has no imagery of its own beyond `public/favicon.ico`. All content on the board is what the user types.
- There are no testimonials, usage numbers or press. Never make any up.

## Product Principles

1. **Craft is the feature.** Every state, edge case and interaction should hold up when a reviewer pokes at it.
2. **Read the code too.** UI quality and code quality are judged together, so any change must stay idiomatic, typed and easy to follow.
3. **Focused scope.** Do a small set of things very well rather than adding features that dilute the work.
4. **Honest and plain.** Clear language and real data only, with nothing that pretends to be more than it is.

## Accessibility & Inclusion

WCAG 2.2 AA is a requirement: 4.5:1 text contrast, full keyboard operation with visible focus, correct semantics and labels for screen readers, and support for reduced-motion preferences. Drag and drop must never be the only way to move a card.
