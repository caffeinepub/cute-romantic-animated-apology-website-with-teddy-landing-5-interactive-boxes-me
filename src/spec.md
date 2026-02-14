# Specification

## Summary
**Goal:** Replace the current apology experience with a completely new, cute Valentine’s Day wishes single-page website featuring multiple wishes and floating romantic animations.

**Planned changes:**
- Remove/stop rendering the existing apology landing/flow (including apology boxes and outcome/end screens) from the primary user journey and replace it with a Valentine’s Day hero/landing experience.
- Implement a cohesive Valentine visual theme across the page (colors, typography, buttons, cards, backgrounds) with all user-facing text in English.
- Add an interactive multi-wish presentation (multiple distinct messages as separate cards/sections with mobile-friendly navigation between them).
- Add floating romantic particle animations (e.g., hearts) that do not block interactions and preserve text readability.
- Add and reference required generated Valentine image assets under `frontend/public/assets/generated` and use them in the Valentine UI.
- Ensure the overall experience is mobile-responsive with smooth transitions between major sections (if transitions are used).

**User-visible outcome:** Visiting the app shows a cute Valentine’s Day wishes page (in English) with multiple interactive wishes, a consistent Valentine theme, and floating heart-style animations that don’t interfere with tapping or reading.
